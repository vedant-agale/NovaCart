import { useState } from "react";
import { useSelector } from "react-redux";
import API from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { items } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);

  const navigate = useNavigate();

  const [shippingAddress, setShippingAddress] = useState({
    houseNumber: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
  });

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    try {
      if (items.length === 0) {
        return toast.error("Cart is empty");
      }

      const orderData = {
        shippingAddress,
        paymentMethod: "Cash on Delivery",
      };

      console.log("Redux Token:", token);

      await API.post("/orders/placeOrder", orderData);

      toast.success("Order Placed Successfully!");

      localStorage.removeItem("cart");

      navigate("/");
    } catch (error) {
      console.log(error.response?.data);
      toast.error(
        error.response?.data?.message || "Failed to place order"
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-20 px-4">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-10">

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Shipping Details
          </h2>

          <input
            type="text"
            placeholder="House Number"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                houseNumber: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Area"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                area: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="City"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                city: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="State"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                state: e.target.value,
              })
            }
          />

          <input
            type="text"
            placeholder="Pincode"
            className="w-full p-3 border rounded-lg"
            onChange={(e) =>
              setShippingAddress({
                ...shippingAddress,
                pincode: e.target.value,
              })
            }
          />
        </div>

        <div className="bg-gray-50 p-6 rounded-2xl h-fit">
          <h2 className="text-xl font-bold mb-4">
            Total Amount: ₹{total}
          </h2>

          <button
            onClick={placeOrder}
            className="w-full bg-black text-white py-3 rounded-xl hover:bg-purpleAccent transition"
          >
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
};

export default Checkout;