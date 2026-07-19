import { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalOrders: 0, totalSales: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const { data } = await axios.get('http://localhost:5000/api/orders/stats', {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });
      setStats(data);
    };
    fetchStats();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow">
          <h2 className="text-xl">Total Orders</h2>
          <p className="text-4xl font-bold">{stats.totalOrders}</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded-lg shadow">
          <h2 className="text-xl">Total Sales</h2>
          <p className="text-4xl font-bold">₹{stats.totalSales.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;