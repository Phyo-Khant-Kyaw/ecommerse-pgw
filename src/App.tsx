import "./App.css";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "./components/ui/sheet";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar onCartClick={() => setIsCartOpen(!isCartOpen)} />
        <Products />

        {/* Cart Drawer */}
        <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
          <SheetContent side="right" className="w-full sm:w-96 p-0">
            <SheetHeader className="border-b px-6 py-4">
              <SheetTitle>Shopping Cart</SheetTitle>
            </SheetHeader>
            <div className="h-[calc(100vh-80px)]">
              <Cart />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </CartProvider>
  );
}

export default App;
