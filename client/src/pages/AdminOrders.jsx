import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      // Check kar lena ki tera route /api/orders hai ya /api/orders/all
      const { data } = await axios.get('http://localhost:5000/api/orders', {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });
      setOrders(data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  const deliverHandler = async (orderId) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      await axios.put(`http://localhost:5000/api/orders/${orderId}/deliver`, {}, {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });
      alert('Order marked as delivered!');
      fetchOrders(); // Refresh list
    } catch (error) {
      console.error(error);
      alert('Update failed');
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Manage Orders</h1>
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Order ID</th>
            <th className="p-3 text-left">User</th>
            <th className="p-3 text-left">Total</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id} className="border-b">
              <td className="p-3">{order._id}</td>
              <td className="p-3">{order.user?.name || 'Guest'}</td>
              <td className="p-3">₹{order.totalPrice}</td>
              <td className="p-3">
                {order.isDelivered ? 'Delivered' : 'Pending'}
              </td>
              <td className="p-3">
                {!order.isDelivered && (
                  <button 
                    onClick={() => deliverHandler(order._id)} 
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Mark Delivered
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;