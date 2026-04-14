import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.pool import StaticPool
from sqlalchemy.orm import sessionmaker

from app.main import app 
from app.database import Base, get_db

from app.models.produto import Produto

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False},
    poolclass=StaticPool 
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# sobrescrevendo a injeção de dependência do fastAPI
def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_and_teardown_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

def test_criar_produto():
    payload = {
        "id_produto": "prod-123",
        "nome_produto": "Relógio Dark Luxury",
        "categoria_produto": "relogios_presentes",
        "preco": 1500.00
    }
    
    response = client.post("/products/", json=payload)
    
    assert response.status_code == 201
    assert response.json()["nome_produto"] == "Relógio Dark Luxury"
    assert "id_produto" in response.json()

def test_buscar_produtos_lista_vazia():
    response = client.get("/products/")
    assert response.status_code == 200
    assert response.json() == [] 

def test_buscar_produto_por_id():
    db = TestingSessionLocal()
    novo_produto = Produto(
        id_produto="prod-456", 
        nome_produto="Bolsa Couro", 
        categoria_produto="fashion_bolsas_e_acessorios"
    )
    db.add(novo_produto)
    db.commit()
    db.close()

    response = client.get("/products/prod-456")
    
    assert response.status_code == 200
    assert response.json()["nome_produto"] == "Bolsa Couro"
    # Testa se a rota está trazendo corretamente as chaves calculadas do JOIN
    assert "total_vendas" in response.json()
    assert "media_avaliacoes" in response.json()

def test_buscar_produto_inexistente_retorna_404():
    response = client.get("/products/id-falso-123")
    assert response.status_code == 404
    assert response.json()["detail"] == "Produto não encontrado"

def test_deletar_produto():
    db = TestingSessionLocal()
    db.add(Produto(
        id_produto="prod-789", 
        nome_produto="Teste Delete",
        categoria_produto="categoria_teste" 
    ))
    db.commit()
    db.close()

    response = client.delete("/products/prod-789")
    assert response.status_code == 200
    assert response.json()["message"] == "Produto deletado com sucesso"

    response_verificacao = client.get("/products/prod-789")
    assert response_verificacao.status_code == 404