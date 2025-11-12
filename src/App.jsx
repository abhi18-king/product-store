import React, { useEffect, useState } from "react";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  var [allData, setAllData] = useState([]);
  var [data, setData] = useState([]);
  var [cart, setCart] = useState([]);
  var [search, setSearch] = useState("");
  var [Category, setCategory] = useState("");

  async function fetchData() {
    var result = await fetch("https://fakestoreapi.com/products");
    var myResult = await result.json();
    setAllData(myResult);
    setData(myResult);
  }

  useEffect(() => {
    fetchData();
  }, []);

  function filterCategory(category) {
    setCategory(category);
    if (category === "all") {
      setData(allData);
    } else {
      var filtered = allData.filter((item) => item.category === category);
      setData(filtered);
    }
  }

  useEffect(() => {
    var filtered = allData.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
    setData(filtered);
  }, [search, allData]);

  function addToCart(product) {
    var alreadyInCart = cart.find((p) => p.id === product.id);
    if (alreadyInCart) {
      toast.warning("⚠️ Item already in cart!", {
        position: "top-center",
        autoClose: 2000,
      });
    } else {
      setCart([...cart, product]);
      toast.success("✅ Added to cart!", {
        position: "top-center",
        autoClose: 2000,
      });
    }
  }

  function deleteCart(item) {
    var updatedCart = cart.filter((p) => p.id !== item.id);
    setCart(updatedCart);
    toast.error("❌ Removed from cart!", {
      position: "top-center",
      autoClose: 2000,
    });
  }

  var categories = [
    "all",
    "men's clothing",
    "jewelery",
    "electronics",
    "women's clothing",
  ];

  return (
    <div className="app-container">
      <h1 className="main-title">🛍️ FakeStore Product Gallery</h1>
      <p className="subtitle">Search, filter, and shop with style!</p>

      <ToastContainer />

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="category-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => filterCategory(cat)}
            className={Category === cat ? "active" : ""}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="products-container">
        {data.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title.slice(0, 40)}...</h3>
            <p className="price">💰 ${item.price}</p>
            <button className="add-btn" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart-container">
        <h2>🛒 Your Cart ({cart.length})</h2>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <p>{item.title.slice(0, 25)}...</p>
              <button className="delete-btn" onClick={() => deleteCart(item)}>
                Remove
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
