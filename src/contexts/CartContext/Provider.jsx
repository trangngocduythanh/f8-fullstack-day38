import { useEffect, useReducer } from "react";
import PropTypes from "prop-types";
import CartContext from "./Context";
import reducer from "@/pages/ShoppingCart/reducer";

const initialState = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0,
};

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : init;
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state));
  }, [state]);

  const addToCart = (product) => dispatch({ type: "ADD", payload: product });

  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: id });

  const updateQuantity = (id, quantity) =>
    dispatch({ type: "UPDATE", payload: { id, quantity } });

  const clearCart = () => dispatch({ type: "CLEAR" });

  return (
    <CartContext.Provider
      value={{
        ...state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

CartProvider.propTypes = {
  children: PropTypes.node,
};

export default CartProvider;
