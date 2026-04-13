import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h1>Loading...</h1>;

  return (
    <div className="p-5">
      <img src={product.thumbnail} className="w-60" />
      <h1 className="text-xl font-bold">{product.title}</h1>
      <p>₹ {product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetails;