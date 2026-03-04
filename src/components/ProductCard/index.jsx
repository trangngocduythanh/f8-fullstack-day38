import PropTypes from "prop-types";
import useCart from "@/hooks/useCart";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="rounded border bg-white p-4 shadow">
      <h3 className="mb-2 font-bold">{product.title}</h3>

      <p className="mb-3 text-gray-600">${product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="rounded bg-violet-600 px-3 py-1 text-white hover:bg-violet-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.object,
};

export default ProductCard;
