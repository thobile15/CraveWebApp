import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API_BASE = "https://www.themealdb.com/api/json/v1/1";

const prices = [
  69, 79, 89, 99, 109, 119, 129, 139,
];

function App() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("crave-cart")) || [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    address: "",
    phone: "",
  });

  

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE}/search.php?s=`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch meals");
        }

        const data = await response.json();

        setMeals(data.meals || []);
      } catch (err) {
        setError(
          "We couldn't load the menu. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, []);



  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          `${API_BASE}/categories.php`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }

        const data = await response.json();

        setCategories(data.categories || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCategories();
  }, []);

  

  useEffect(() => {
    localStorage.setItem(
      "crave-cart",
      JSON.stringify(cart)
    );
  }, [cart]);



  const getPrice = (meal) => {
    const number =
      parseInt(meal.idMeal, 10) || 0;

    return prices[number % prices.length];
  };

  

  const addToCart = (meal) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.idMeal === meal.idMeal
      );

      if (existing) {
        return currentCart.map((item) =>
          item.idMeal === meal.idMeal
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          idMeal: meal.idMeal,
          strMeal: meal.strMeal,
          strMealThumb: meal.strMealThumb,
          price: getPrice(meal),
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  };

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.idMeal === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.idMeal === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.idMeal !== id
      )
    );
  };

  

  const filteredMeals = useMemo(() => {
    return meals.filter((meal) => {
      const matchesSearch =
        meal.strMeal
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        meal.strCategory === selectedCategory;

      return (
        matchesSearch && matchesCategory
      );
    });
  }, [
    meals,
    search,
    selectedCategory,
  ]);

  

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );

  const deliveryFee =
    subtotal > 0 ? 25 : 0;

  const total =
    subtotal + deliveryFee;



  const handleCustomerChange = (event) => {
    const { name, value } =
      event.target;

    setCustomer((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const placeOrder = (event) => {
    event.preventDefault();

    if (
      !customer.name ||
      !customer.address ||
      !customer.phone
    ) {
      return;
    }

    setOrderPlaced(true);
  };

  const closeCheckout = () => {
    setCheckoutOpen(false);
    setOrderPlaced(false);
  };

  const finishOrder = () => {
    setCart([]);
    setCustomer({
      name: "",
      address: "",
      phone: "",
    });

    setCheckoutOpen(false);
    setOrderPlaced(false);
  };

  

  return (
    <div className="app">

      

      <header className="navbar">
        <a
          href="#home"
          className="logo"
        >
          Crave<span>.</span>
        </a>

        <nav>
          <a href="#home">
            Home
          </a>

          <a href="#menu">
            Menu
          </a>

          <a href="#about">
            About
          </a>
        </nav>

        <button
          className="cart-button"
          onClick={() =>
            setCartOpen(true)
          }
        >
          <span className="cart-icon">
            🛒
          </span>

          Cart

          <span className="cart-count">
            {cartCount}
          </span>
        </button>
      </header>


      <section
        className="hero"
        id="home"
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">
            GOOD FOOD · GOOD MOOD
          </p>

          <h1>
            Your cravings,
            <br />
            delivered.
          </h1>

          <p className="hero-text">
            Discover delicious meals,
            choose your favourites and
            get them delivered straight
            to your door.
          </p>

          <a
            href="#menu"
            className="hero-button"
          >
            Order now
            <span>→</span>
          </a>
        </div>
      </section>

      

      <main
        className="menu-section"
        id="menu"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              EXPLORE THE MENU
            </p>

            <h2>
              What are you craving?
            </h2>
          </div>

          <div className="search-wrapper">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search meals..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />
          </div>
        </div>

        

        <div className="categories">
          <button
            className={
              selectedCategory === "All"
                ? "category active"
                : "category"
            }
            onClick={() =>
              setSelectedCategory("All")
            }
          >
            All
          </button>

          {categories
            .slice(0, 8)
            .map((category) => (
              <button
                key={
                  category.idCategory
                }
                className={
                  selectedCategory ===
                  category.strCategory
                    ? "category active"
                    : "category"
                }
                onClick={() =>
                  setSelectedCategory(
                    category.strCategory
                  )
                }
              >
                {category.strCategory}
              </button>
            ))}
        </div>

        

        {loading && (
          <div className="status">
            <div className="spinner"></div>
            <p>
              Finding something delicious...
            </p>
          </div>
        )}

        {error && (
          <div className="status">
            <p>{error}</p>

            <button
              onClick={() =>
                window.location.reload()
              }
            >
              Try again
            </button>
          </div>
        )}

        {!loading &&
          !error &&
          filteredMeals.length === 0 && (
            <div className="status">
              <div className="empty-symbol">
                🔎
              </div>

              <h3>
                No meals found
              </h3>

              <p>
                Try a different search
                or category.
              </p>
            </div>
          )}

        

        {!loading &&
          !error &&
          filteredMeals.length > 0 && (
            <div className="meal-grid">

              {filteredMeals.map(
                (meal) => (
                  <article
                    className="meal-card"
                    key={meal.idMeal}
                  >
                    <div className="meal-image">
                      <img
                        src={
                          meal.strMealThumb
                        }
                        alt={
                          meal.strMeal
                        }
                      />

                      <button
                        className="quick-add"
                        onClick={() =>
                          addToCart(
                            meal
                          )
                        }
                        aria-label={`Add ${meal.strMeal} to cart`}
                      >
                        +
                      </button>
                    </div>

                    <div className="meal-info">
                      <p className="meal-category">
                        {meal.strCategory}
                      </p>

                      <h3>
                        {meal.strMeal}
                      </h3>

                      <div className="meal-footer">
                        <span className="meal-price">
                          R
                          {getPrice(
                            meal
                          )}
                        </span>

                        <button
                          className="add-button"
                          onClick={() =>
                            addToCart(
                              meal
                            )
                          }
                        >
                          Add to order
                        </button>
                      </div>
                    </div>
                  </article>
                )
              )}

            </div>
          )}
      </main>

    

      <section
        className="about"
        id="about"
      >
        <div className="about-content">
          <p className="eyebrow">
            WHY CRAVE?
          </p>

          <h2>
            Great food doesn't
            have to be complicated.
          </h2>

          <p>
            Crave makes discovering
            your next favourite meal
            simple. Browse, order and
            enjoy.
          </p>
        </div>
      </section>

      
      <footer>
        <a
          href="#home"
          className="logo"
        >
          Crave<span>.</span>
        </a>

        <p>
          © 2026 Crave. Built with
          React & JavaScript.
        </p>

        <p>
          Food data powered by
          TheMealDB.
        </p>
      </footer>

      

      {cartOpen && (
        <div
          className="overlay"
          onClick={() =>
            setCartOpen(false)
          }
        >
          <aside
            className="cart-panel"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="cart-header">
              <div>
                <p className="eyebrow">
                  YOUR ORDER
                </p>

                <h2>
                  Your cart
                </h2>
              </div>

              <button
                className="close-button"
                onClick={() =>
                  setCartOpen(false)
                }
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>
                  🛒
                </div>

                <h3>
                  Your cart is empty
                </h3>

                <p>
                  Add something
                  delicious from
                  the menu.
                </p>

                <button
                  onClick={() =>
                    setCartOpen(
                      false
                    )
                  }
                >
                  Browse menu
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(
                    (item) => (
                      <div
                        className="cart-item"
                        key={
                          item.idMeal
                        }
                      >
                        <img
                          src={
                            item.strMealThumb
                          }
                          alt={
                            item.strMeal
                          }
                        />

                        <div className="cart-item-details">
                          <h3>
                            {
                              item.strMeal
                            }
                          </h3>

                          <p>
                            R
                            {
                              item.price
                            }
                          </p>

                          <div className="quantity">
                            <button
                              onClick={() =>
                                decreaseQuantity(
                                  item.idMeal
                                )
                              }
                            >
                              −
                            </button>

                            <span>
                              {
                                item.quantity
                              }
                            </span>

                            <button
                              onClick={() =>
                                increaseQuantity(
                                  item.idMeal
                                )
                              }
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <button
                          className="remove-button"
                          onClick={() =>
                            removeFromCart(
                              item.idMeal
                            )
                          }
                        >
                          ×
                        </button>
                      </div>
                    )
                  )}
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>
                      Subtotal
                    </span>

                    <span>
                      R{subtotal}
                    </span>
                  </div>

                  <div className="summary-row">
                    <span>
                      Delivery
                    </span>

                    <span>
                      R{deliveryFee}
                    </span>
                  </div>

                  <div className="summary-total">
                    <span>
                      Total
                    </span>

                    <strong>
                      R{total}
                    </strong>
                  </div>

                  <p className="delivery-note">
                    🚴 Estimated delivery:
                    30–45 minutes
                  </p>

                  <button
                    className="checkout-button"
                    onClick={() => {
                      setCartOpen(
                        false
                      );
                      setCheckoutOpen(
                        true
                      );
                    }}
                  >
                    Proceed to checkout
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      

      {checkoutOpen && (
        <div className="checkout-overlay">
          <div className="checkout-modal">

            {!orderPlaced ? (
              <>
                <div className="checkout-header">
                  <div>
                    <p className="eyebrow">
                      CHECKOUT
                    </p>

                    <h2>
                      Complete your order
                    </h2>
                  </div>

                  <button
                    className="close-button"
                    onClick={
                      closeCheckout
                    }
                  >
                    ×
                  </button>
                </div>

                <form
                  className="checkout-form"
                  onSubmit={placeOrder}
                >
                  <h3>
                    Delivery details
                  </h3>

                  <label>
                    Full name

                    <input
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={
                        customer.name
                      }
                      onChange={
                        handleCustomerChange
                      }
                      required
                    />
                  </label>

                  <label>
                    Delivery address

                    <input
                      name="address"
                      type="text"
                      placeholder="Enter your address"
                      value={
                        customer.address
                      }
                      onChange={
                        handleCustomerChange
                      }
                      required
                    />
                  </label>

                  <label>
                    Phone number

                    <input
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={
                        customer.phone
                      }
                      onChange={
                        handleCustomerChange
                      }
                      required
                    />
                  </label>

                  <div className="checkout-summary">
                    <h3>
                      Order summary
                    </h3>

                    <div className="summary-row">
                      <span>
                        Subtotal
                      </span>

                      <span>
                        R{subtotal}
                      </span>
                    </div>

                    <div className="summary-row">
                      <span>
                        Delivery
                      </span>

                      <span>
                        R{deliveryFee}
                      </span>
                    </div>

                    <div className="summary-total">
                      <span>
                        Total
                      </span>

                      <strong>
                        R{total}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="place-order-button"
                  >
                    Place order · R
                    {total}
                  </button>
                </form>
              </>
            ) : (
              <div className="success-screen">
                <div className="success-icon">
                  ✓
                </div>

                <p className="eyebrow">
                  ORDER CONFIRMED
                </p>

                <h2>
                  Your food is
                  on the way!
                </h2>

                <p className="order-number">
                  Order #
                  {Math.floor(
                    Math.random() *
                      9000
                  ) + 1000}
                </p>

                <div className="success-details">
                  <p>
                    Thanks,{" "}
                    <strong>
                      {customer.name}
                    </strong>
                    .
                  </p>

                  <p>
                    Your order will be
                    delivered to:
                  </p>

                  <strong>
                    {customer.address}
                  </strong>

                  <p>
                    Estimated delivery:
                    <br />
                    <strong>
                      30–45 minutes
                    </strong>
                  </p>

                  <p>
                    Total paid:
                    <br />
                    <strong>
                      R{total}
                    </strong>
                  </p>
                </div>

                <button
                  className="place-order-button"
                  onClick={
                    finishOrder
                  }
                >
                  Back to menu
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default App;