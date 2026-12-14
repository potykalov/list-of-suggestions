import formatCurrency from "../../utils/formatCurrency";
import formatTitle from "../../utils/formatTitle";
import "./ProductCard.css";

interface ProductCardProps {
  mainImage: { url_570xN: string };
  title: string;
  quantity: number;
  price: string;
  currencyCode: string;
  url: string;
}

export default function ProductCard({
  mainImage,
  title,
  quantity,
  price,
  currencyCode,
  url,
}: ProductCardProps) {
  const currencySymbol = formatCurrency(currencyCode);
  const serilizedTitle = formatTitle(title);
  const stockStatus = quantity > 20 ? "high" : quantity > 10 ? "medium" : "low";
  console.log(mainImage);
  return (
    <a href={url} className="product-card">
      <img src={mainImage?.url_570xN} alt={title} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">{serilizedTitle}</h3>
        <div className="price-container">
          <div className="product-price">
            {currencySymbol}
            {price}
          </div>
          <span className={`stock-badge stock-${stockStatus}`}>
            {quantity} left
          </span>
        </div>
      </div>
    </a>
  );
}
