import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

function WishlistPage() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-3">❤️ Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>No items in wishlist 😢</p>
      ) : (
        wishlist.map((item) => (
          <div key={item.id} className="border p-3 mb-2 flex justify-between">
            <h2>{item.title}</h2>

            <button
              onClick={() => removeFromWishlist(item.id)}
              className="bg-red-500 text-white px-2"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default WishlistPage;