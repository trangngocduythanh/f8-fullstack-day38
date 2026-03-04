import paths from "@/configs/paths";
import { NavLink } from "react-router";
import useCart from "@/hooks/useCart";
import CartDropdown from "../CartDropdown";

const items = [
  {
    path: paths.counter,
    title: "2. Sử dụng useState(callback) #1",
  },
  {
    path: paths.countdown,
    title: "3. Sử dụng useState(callback) #2",
  },
  {
    path: paths.shoppingCart,
    title: "4. Sử dụng Context API",
  },
];

function Navigation() {
  const { totalQuantity } = useCart();

  return (
    <nav className="border-b bg-white py-6">
      <div className="flex items-center justify-center gap-6">
        <ul className="flex gap-4">
          {items.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `rounded-xl border px-5 py-2 ${
                    isActive
                      ? "bg-violet-600 text-white"
                      : "bg-white text-gray-700"
                  }`
                }
              >
                {item.title}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="group relative ml-6 cursor-pointer">
          🛒
          {totalQuantity > 0 && (
            <span className="absolute -top-2 -right-2 rounded-full bg-red-500 px-2 text-xs text-white">
              {totalQuantity}
            </span>
          )}
          {/* dropdown wrapper */}
          <div className="absolute top-full right-0 hidden pt-2 group-hover:block">
            <CartDropdown />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
