import csv
import os
from datetime import datetime
from app.database import SessionLocal
from app.models.produto import Produto
from app.models.item_pedido import ItemPedido
from app.models.avaliacao_pedido import AvaliacaoPedido
from app.models.pedido import Pedido
from app.models.consumidor import Consumidor
from app.models.vendedor import Vendedor

DATA_DIR = os.path.join(os.path.dirname(__file__), "../data")

def parse_datetime(date_str):
    if not date_str:
        return None
    try:
        return datetime.strptime(date_str, "%Y-%m-%d %H:%M:%S")
    except ValueError:
        return None

def parse_date(date_str):
    if not date_str:
        return None
    try:
        return datetime.strptime(date_str.split(" ")[0], "%Y-%m-%d").date()
    except ValueError:
        return None

def importar_produtos(db):
    produtos = {}
    caminho = os.path.join(DATA_DIR, "dim_produtos.csv")
    with open(caminho, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            produtos[row["id_produto"]] = Produto(
                id_produto=row["id_produto"],
                nome_produto=row["nome_produto"],
                categoria_produto=row["categoria_produto"],
                peso_produto_gramas=float(row["peso_produto_gramas"]) if row["peso_produto_gramas"] else None,
                comprimento_centimetros=float(row["comprimento_centimetros"]) if row["comprimento_centimetros"] else None,
                altura_centimetros=float(row["altura_centimetros"]) if row["altura_centimetros"] else None,
                largura_centimetros=float(row["largura_centimetros"]) if row["largura_centimetros"] else None,
            )
    db.bulk_save_objects(list(produtos.values()))
    db.commit()

def importar_consumidores(db):
    consumidores = {}
    caminho = os.path.join(DATA_DIR, "dim_consumidores.csv")
    with open(caminho, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            consumidores[row["id_consumidor"]] = Consumidor(
                id_consumidor=row["id_consumidor"],
                prefixo_cep=row["prefixo_cep"],
                nome_consumidor=row.get("nome_consumidor", "Desconhecido"),
                cidade=row["cidade"],
                estado=row["estado"],
            )
    db.bulk_save_objects(list(consumidores.values()))
    db.commit()

def importar_vendedores(db):
    vendedores = {}
    caminho = os.path.join(DATA_DIR, "dim_vendedores.csv")
    with open(caminho, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            vendedores[row["id_vendedor"]] = Vendedor(
                id_vendedor=row["id_vendedor"],
                nome_vendedor=row.get("nome_vendedor", "Desconhecido"),
                prefixo_cep=row["prefixo_cep"],
                cidade=row["cidade"],
                estado=row["estado"],
            )
    db.bulk_save_objects(list(vendedores.values()))
    db.commit()

def importar_pedidos(db):
    pedidos = {}
    caminho = os.path.join(DATA_DIR, "fat_pedidos.csv")
    with open(caminho, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            pedidos[row["id_pedido"]] = Pedido(
                id_pedido=row["id_pedido"],
                id_consumidor=row["id_consumidor"],
                status=row["status"],
                pedido_compra_timestamp=parse_datetime(row.get("pedido_compra_timestamp")),
                pedido_entregue_timestamp=parse_datetime(row.get("pedido_entregue_timestamp")),
                data_estimada_entrega=parse_date(row.get("data_estimada_entrega")),
                tempo_entrega_dias=float(row["tempo_entrega_dias"]) if row.get("tempo_entrega_dias") else None,
                tempo_entrega_estimado_dias=float(row["tempo_entrega_estimado_dias"]) if row.get("tempo_entrega_estimado_dias") else None,
                diferenca_entrega_dias=float(row["diferenca_entrega_dias"]) if row.get("diferenca_entrega_dias") else None,
                entrega_no_prazo=row.get("entrega_no_prazo"),
            )
    db.bulk_save_objects(list(pedidos.values()))
    db.commit()

def importar_vendas(db):
    itens = []
    caminho = os.path.join(DATA_DIR, "fat_itens_pedidos.csv")
    with open(caminho, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            item = ItemPedido(
                id_pedido=row["id_pedido"],
                id_item=int(row["id_item"]),
                id_produto=row["id_produto"],
                id_vendedor=row["id_vendedor"],
                preco_BRL=float(row["preco_BRL"]) if row.get("preco_BRL") else 0.0,
                preco_frete=float(row["preco_frete"]) if row.get("preco_frete") else 0.0,
            )
            itens.append(item)
    db.bulk_save_objects(itens)
    db.commit()

def importar_avaliacoes(db):
    avaliacoes = {} 
    caminho = os.path.join(DATA_DIR, "fat_avaliacoes_pedidos.csv")
    with open(caminho, newline="", encoding="utf-8") as file:
        reader = csv.DictReader(file)
        for row in reader:
            avaliacoes[row["id_avaliacao"]] = AvaliacaoPedido(
                id_avaliacao=row["id_avaliacao"],
                id_pedido=row["id_pedido"],
                avaliacao=int(row["avaliacao"]) if row.get("avaliacao") else 0,
                titulo_comentario=row.get("titulo_comentario"),
                comentario=row.get("comentario"),
                data_comentario=parse_datetime(row.get("data_comentario")),
                data_resposta=parse_datetime(row.get("data_resposta")),
            )
    db.bulk_save_objects(list(avaliacoes.values()))
    db.commit()

def run_import():
    db = SessionLocal()
    try:
        importar_produtos(db)
        importar_consumidores(db)
        importar_vendedores(db)
        importar_pedidos(db)
        importar_vendas(db)
        importar_avaliacoes(db)
    except Exception as e:
        print(f"Erro: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    run_import()