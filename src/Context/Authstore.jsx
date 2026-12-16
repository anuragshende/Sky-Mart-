import { createContext, useState } from "react";

export const Mystore = createContext();

 export const  ContectProvider = ({children}) =>{

     const [registerpage,setregisterpage] = useState(JSON.parse(localStorage.getItem("Register User")) || []);
     const [loginpage,setloginpage]  = useState(JSON.parse(localStorage.getItem("logginuser")) || null)
    const [search, setsearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sortBy, setSortBy] = useState("featured");
      const [cart, setCart] = useState([]);
        const [cartOpen, setCartOpen] = useState(false)
         const [products, setproducts] = useState([]);

       // Add Product
  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));

    } else {

      setCart([...cart, { ...product, quantity: 1 }]);

    }
  };




  // Increase Quantity
  const increaseQty = (id) => {
    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

   // Decrease Quantity
  const decreaseQty = (id) => {
    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    ));
  };

    // Remove Product
  const removeProduct = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

    // Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

    // Total Quantity
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

    
        return <Mystore.Provider value={{
                registerpage,
                setregisterpage,
                loginpage,
                setloginpage,
                search,
                addToCart,
                setsearch,
                category,
                setCategory,
                sortBy,
                setSortBy,
                cart,
                setCart,
                  increaseQty,
                     decreaseQty,
                        removeProduct,
                          totalPrice,
                             totalItems,
                             cartOpen,
                             setCartOpen,
                             products,
                             setproducts,
        }}>{children}</Mystore.Provider>
 }