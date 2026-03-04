import DefaultLayout from "@/layouts/DefaultLayout";
import NoLayout from "@/layouts/NoLayout";

import paths from "./configs/paths";
import NotFound from "./pages/NotFound";
import Counter from "./pages/Counter";
import CountDown from "./pages/CountDown";
import ShoppingCart from "./pages/ShoppingCart";

const routes = [
  {
    layout: DefaultLayout,
    children: [
      { path: paths.home, component: Counter },
      { path: paths.counter, component: Counter },
      { path: paths.countdown, component: CountDown },
      { path: paths.shoppingCart, component: ShoppingCart },
    ],
  },
  {
    layout: NoLayout,
    children: [{ path: paths.notFound, component: NotFound }],
  },
];

export default routes;
