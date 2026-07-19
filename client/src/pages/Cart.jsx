import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../store/slices/cartSlice';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      {items.length === 0 ? (
        <p>Cart is empty. <Link to="/products" className="text-purpleAccent">Shop now</Link></p>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-4 border-b pb-4">
                <img src={item.image} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p>₹{item.price} x {item.quantity}</p>
                </div>
                <button onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500">Remove</button>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl h-fit">
            <h2 className="text-xl font-bold mb-4">Summary</h2>
            <p className="text-2xl font-bold mb-6">Total: ₹{total}</p>
            <Link to="/checkout" className="block w-full bg-black text-white text-center py-3 rounded-xl hover:bg-purpleAccent transition">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;