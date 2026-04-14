import uuid
import logging
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import get_db
from app.models.produto import Produto
from app.models.item_pedido import ItemPedido
from app.models.avaliacao_pedido import AvaliacaoPedido
from app.schemas.produto import ProdutoCreate, ProdutoUpdate

router = APIRouter(prefix="/products", tags=["Products"])

MSG_NOT_FOUND = "Produto não encontrado"

@router.get("/")
def get_products(db: Annotated[Session, Depends(get_db)], limit: int = 100, offset: int = 0):
    return db.query(Produto).offset(offset).limit(limit).all()

@router.get("/{id}/reviews")
def get_product_reviews(id: str, db: Annotated[Session, Depends(get_db)]):
    reviews = db.query(AvaliacaoPedido)\
        .join(ItemPedido, AvaliacaoPedido.id_pedido == ItemPedido.id_pedido)\
        .filter(ItemPedido.id_produto == id)\
        .all()
    
    return reviews

@router.get("/{id}", responses={404: {"description": MSG_NOT_FOUND}})
def get_product(id: str, db: Annotated[Session, Depends(get_db)]):
    produto = db.query(Produto).filter(Produto.id_produto == id).first()

    if not produto:
        raise HTTPException(status_code=404, detail=MSG_NOT_FOUND)

    total_vendas = db.query(func.count(ItemPedido.id_pedido))\
        .filter(ItemPedido.id_produto == id)\
        .scalar() or 0

    media_avaliacoes = db.query(func.avg(AvaliacaoPedido.avaliacao))\
        .join(ItemPedido, AvaliacaoPedido.id_pedido == ItemPedido.id_pedido)\
        .filter(ItemPedido.id_produto == id)\
        .scalar() or 0.0

    produto_dict = {c.name: getattr(produto, c.name) for c in produto.__table__.columns}

    return {
        **produto_dict,
        "total_vendas": total_vendas,
        "media_avaliacoes": round(float(media_avaliacoes), 2)
    }


@router.get("/search/")
def search_products(q: str, db: Annotated[Session, Depends(get_db)]):
    return db.query(Produto).filter(Produto.nome_produto.ilike(f"%{q}%")).all()


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_product(produto: ProdutoCreate, db: Annotated[Session, Depends(get_db)]):
    try:
        novo_id = str(uuid.uuid4()).replace("-", "")[:32]
        
        novo = Produto(id_produto=novo_id, **produto.model_dump())
        
        db.add(novo)
        db.commit()
        db.refresh(novo)
        return novo
    except Exception as e:
        db.rollback()
        logging.error(f"Erro ao criar produto: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, 
            detail="Erro ao processar a criação do produto."
        )


@router.put("/{id}", responses={404: {"description": MSG_NOT_FOUND}})
def update_product(id: str, data: ProdutoUpdate, db: Annotated[Session, Depends(get_db)]):
    produto = db.query(Produto).filter(Produto.id_produto == id).first()

    if not produto:
        raise HTTPException(status_code=404, detail=MSG_NOT_FOUND)

    update_data = data.model_dump(exclude_unset=True)
    
    for key, value in update_data.items():
        setattr(produto, key, value)

    try:
        db.commit()
        db.refresh(produto)
        return produto
    except Exception as e:
        db.rollback()
        logging.error(f"Erro ao atualizar produto {id}: {e}")
        raise HTTPException(status_code=400, detail="Erro ao atualizar dados.")


@router.delete("/{id}", responses={404: {"description": MSG_NOT_FOUND}})
def delete_product(id: str, db: Annotated[Session, Depends(get_db)]):
    produto = db.query(Produto).filter(Produto.id_produto == id).first()

    if not produto:
        raise HTTPException(status_code=404, detail=MSG_NOT_FOUND)

    try:
        db.delete(produto)
        db.commit()
        return {"message": "Produto deletado com sucesso"}
    except Exception as e:
        db.rollback()
        logging.error(f"Erro ao deletar produto {id}: {e}")
        raise HTTPException(status_code=500, detail="Erro interno ao deletar.")