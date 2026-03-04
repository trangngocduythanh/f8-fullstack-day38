import useCart from "@/hooks/useCart";

function CartDropdown() {
  const { items, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();

  return (
    <div className="w-80 rounded bg-white p-4 shadow-lg">
      {items.length === 0 && (
        <p className="text-gray-500">Your cart is empty.</p>
      )}

      {items.map((item) => (
        <div key={item.id} className="mb-3 flex justify-between">
          <span className="w-40 truncate">{item.title}</span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="border px-2"
            >
              -
            </button>

            {item.quantity}

            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="border px-2"
            >
              +
            </button>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500"
            >
              x
            </button>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <>
          <p className="mt-3 font-bold">Total: ${totalPrice}</p>

          <button
            onClick={clearCart}
            className="mt-2 rounded bg-red-500 px-3 py-1 text-white"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

export default CartDropdown;
