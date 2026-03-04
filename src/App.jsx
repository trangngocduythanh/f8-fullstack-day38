import { Route, BrowserRouter as Router, Routes } from "react-router";
import routes from "./routes";
import { CartProvider } from "@/contexts/CartContext";

function App() {
  return (
    <CartProvider>
      <Router basename="/f8-fullstack-day38">
        <Routes>
          {routes.map((route, index) => {
            const Layout = route.layout;

            return (
              <Route key={index} element={<Layout />}>
                {route.children.map((child, index) => {
                  const Component = child.component;

                  return (
                    <Route
                      key={index}
                      path={child.path}
                      element={<Component />}
                    />
                  );
                })}
              </Route>
            );
          })}
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
