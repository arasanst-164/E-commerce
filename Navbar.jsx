import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";


function Navbar() {
    const { cart } = useContext(CartContext);
    const { wishlist } = useContext(WishlistContext);

  return (
    <div className="bg-black text-white p-4 flex justify-between items-center">

      <Link to="/" className="text-xl font-bold">🛒 Store</Link>

      <div className="flex gap-5">
        <Link to="/cart">Cart ({cart.length})</Link>
        <Link to="/login">Login</Link>
        <Link to="/wishlist">❤️ Wishlist</Link>
        <Link to="/wishlist">❤️ ({wishlist.length})</Link>
      </div>

    </div>
  );
}

export default Navbar;