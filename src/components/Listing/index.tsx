import ProductCard from "../ProductCard";

interface Product {
  listing_id: number;
  MainImage: { url_570xN: string };
  title: string;
  quantity: number;
  price: string;
  currency_code: string;
  url: string;
}

interface ListingProps {
  items?: Product[];
}

export default function Listing({ items = [] }: ListingProps) {
  return (
    <>
      {items.map(
        ({
          listing_id,
          MainImage,
          title,
          quantity,
          price,
          currency_code,
          url,
        }) => (
          <ProductCard
            key={listing_id}
            mainImage={MainImage}
            title={title}
            quantity={quantity}
            price={price}
            currencyCode={currency_code}
            url={url}
          />
        ),
      )}
    </>
  );
}
