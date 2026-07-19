import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/products/getAllProducts');
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const addProductHandler = async (e) => {
    e.preventDefault();
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      await axios.post(
        'http://localhost:5000/api/products/',
        { name, price },
        {
          headers: {
            Authorization: `Bearer ${userInfo?.token}`,
          },
        }
      );

      alert('Product Added Successfully!');
      setName('');
      setPrice('');
      fetchProducts(); // List refresh karo
    } catch (error) {
      console.error(error);
      alert('Error adding product - check console');
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));

        await axios.delete(
          `http://localhost:5000/api/products/deleteProduct/${id}`,
          {
            headers: {
              Authorization: `Bearer ${userInfo?.token}`,
            },
          }
        );

        alert('Product Deleted Successfully!');
        fetchProducts(); // List refresh karne ke liye
      } catch (error) {
        console.error(error);
        alert('Error deleting product');
      }
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Manage Products</h1>

      {/* Add Product Form */}
      <form
        onSubmit={addProductHandler}
        className="mb-10 p-6 bg-gray-100 rounded-lg shadow"
      >
        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 border rounded w-full"
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="p-2 border rounded w-full"
            required
          />

          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded font-bold"
          >
            Add Product
          </button>
        </div>
      </form>

      {/* Table */}
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product._id} className="border-b">
              <td className="p-3">{product.name}</td>
              <td className="p-3">₹{product.price}</td>
              <td className="p-3">
                <button className="bg-blue-500 text-white px-3 py-1 rounded mr-2">
                  Edit
                </button>

                <button
                  onClick={() => deleteHandler(product._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProducts;