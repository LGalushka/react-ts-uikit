type Product = {
  title: string;
  price: number;
  description: string;
}

type ProductCardProps = {
  product: Product;
  onAddToCart: () => void;
}

const ProductCard = ({ product, onAddToCart}: ProductCardProps) => {
  return (
    <div>
      <p>Название: {product.title} - Цена: {product.price} - ({product.description})</p>
      <button onClick={onAddToCart}>В корзину</button>
    </div>
  )
}

export default ProductCard;