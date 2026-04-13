import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);
  

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5">

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search products..."
        className="border p-2 w-full mb-5 text-black"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🛍️ Products */}
      <div className="grid grid-cols-4 gap-5">
        {filtered.map((p) => (
          <div key={p.id} className="border rounded-lg p-3 shadow hover:shadow-lg transition">

            <img src={p.thumbnail} className="h-40 mx-auto" />

            <h2 className="font-semibold mt-2">{p.title}</h2>
            <p className="text-green-600 font-bold">₹ {p.price}</p>
            <p className="text-yellow-500">
  ⭐          {p.rating}
                </p>

            <div className="flex gap-2 mt-2">
              <Link to={`/product/${p.id}`}>
                <button className="bg-blue-500 text-white px-3 py-1 rounded">
                  View
                </button>
              </Link>

              <button
                onClick={() => addToCart(p)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Add
              </button>
              <button
  onClick={() => addToWishlist(p)}
  className="bg-pink-500 text-white px-3 py-1 rounded"
>
  ❤️
</button>
            </div>
            <Link to="/payment">
  <button className="bg-green-500 text-white px-4 py-2 mt-3">
    Checkout 💳
  </button>
</Link>

          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;