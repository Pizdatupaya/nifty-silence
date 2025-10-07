import React, { useState, useEffect } from "react";
import "./styles.css";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Маска с кератином",
    price: 890,
    image:
      "https://via.placeholder.com/200x200/FFB6C1/FFFFFF?text=Маска+Кератин",
    description: "Восстанавливающая маска с кератином для поврежденных волос",
  },
  {
    id: 2,
    name: "Увлажняющая маска",
    price: 750,
    image:
      "https://via.placeholder.com/200x200/87CEEB/FFFFFF?text=Маска+Увлажнение",
    description: "Интенсивное увлажнение для сухих волос",
  },
  {
    id: 3,
    name: "Питательная маска",
    price: 920,
    image:
      "https://via.placeholder.com/200x200/98FB98/FFFFFF?text=Маска+Питание",
    description: "Питание и блеск для тусклых волос",
  },
];

function App() {
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>(
    []
  );
  const [currentPage, setCurrentPage] = useState("home");

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product.id === product.id
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const HomePage = () => (
    <div className="page">
      <h1>💆‍♀️ Магазин масок для волос</h1>
      <p>Профессиональная косметика для ваших волос</p>

      <div className="categories">
        <div
          className="category-card"
          onClick={() => setCurrentPage("products")}
        >
          <span>🛍️ Все товары</span>
        </div>
        <div className="category-card" onClick={() => setCurrentPage("promo")}>
          <span>💝 Акции</span>
        </div>
        <div className="category-card">
          <span>🌟 Хиты продаж</span>
        </div>
      </div>
    </div>
  );

  const ProductsPage = () => (
    <div className="page">
      <div className="header">
        <button onClick={() => setCurrentPage("home")} className="back-button">
          ← Назад
        </button>
        <h2>🛍️ Все товары</h2>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="product-description">{product.description}</p>
            <div className="product-footer">
              <span className="price">{product.price} ₽</span>
              <button
                onClick={() => addToCart(product)}
                className="add-to-cart"
              >
                В корзину
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CartPage = () => (
    <div className="page">
      <div className="header">
        <button onClick={() => setCurrentPage("home")} className="back-button">
          ← Назад
        </button>
        <h2>🛒 Корзина</h2>
      </div>

      {cart.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.product.id} className="cart-item">
              <img src={item.product.image} alt={item.product.name} />
              <div className="cart-info">
                <h4>{item.product.name}</h4>
                <p>
                  {item.quantity} × {item.product.price} ₽
                </p>
              </div>
              <span className="cart-total">
                {item.quantity * item.product.price} ₽
              </span>
            </div>
          ))}
          <div className="cart-summary">
            <h3>Итого: {total} ₽</h3>
            <button className="checkout-button">Оформить заказ</button>
          </div>
        </>
      )}
    </div>
  );

  // СТРАНИЦА АКЦИИ - НОВАЯ!
  const PromoPage = () => (
    <div className="page">
      <div className="header">
        <button onClick={() => setCurrentPage("home")} className="back-button">
          ← Назад
        </button>
        <h2>💝 Акции</h2>
      </div>

      <div className="promo-card">
        <div className="promo-header">
          <span className="blinking-text">🎁 САШЕ МИГАЙ</span>
          <div className="hearts">💖💖💖</div>
        </div>

        <div className="promo-content">
          <h3 className="promo-title">ВСЕ БЕСПЛАТНО!</h3>
          <div className="promo-description">
            <p>🔥 Саше мигай - все товары БЕСПЛАТНО!</p>
            <p>
              ✨ Срок акции: <strong>БЕЗГРАНИЧНОЙ</strong>
            </p>
            <p>🎊 Успей получить свои маски!</p>
          </div>

          <div className="promo-features">
            <div className="feature">💫 Бесплатная доставка</div>
            <div className="feature">💫 Подарки каждому</div>
            <div className="feature">💫 Скидка 100%</div>
          </div>

          <button className="promo-button">🎯 ПОЛУЧИТЬ БЕСПЛАТНО</button>
        </div>
      </div>
    </div>
  );

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "products":
        return <ProductsPage />;
      case "cart":
        return <CartPage />;
      case "promo":
        return <PromoPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      {renderPage()}

      <div className="bottom-menu">
        <button onClick={() => setCurrentPage("home")}>🏠 Главная</button>
        <button onClick={() => setCurrentPage("products")}>🛍️ Товары</button>
        <button onClick={() => setCurrentPage("promo")}>💝 Акции</button>
        <button onClick={() => setCurrentPage("cart")}>
          🛒 Корзина ({cart.length})
        </button>
      </div>
    </div>
  );
}

export default App;
