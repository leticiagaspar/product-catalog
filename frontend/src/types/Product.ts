export interface Product {
  id_produto: string;
  nome_produto: string;
  categoria_produto: string;
  peso_produto_gramas?: number;
  comprimento_centimetros?: number;
  altura_centimetros?: number;
  largura_centimetros?: number;
  total_vendas?: number;
  media_avaliacoes?: number;
}

export interface Review {
  id_avaliacao: string;
  id_pedido: string;
  avaliacao: number;
  titulo_comentario?: string;
  comentario?: string;
  data_comentario?: string;
  data_resposta?: string;
}

export interface ProductDetail extends Product {
  reviews: Review[];
}
