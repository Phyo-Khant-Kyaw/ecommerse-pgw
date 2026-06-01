import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

interface NavbarProps {
  onCartClick: () => void;
}

const Navbar = ({ onCartClick }: NavbarProps) => {
  const { items } = useCart();

  return (
    <nav className="bg-background border-b sticky top-0 z-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Image on the left */}
          <div className="shrink-0">
            <img 
              src="/favicon.svg" 
              alt="Logo" 
              className="h-10 w-10"
            />
          </div>
          
          {/* Cart Icon */}
          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <ShoppingCart className="h-6 w-6 text-foreground" />
            {items.length > 0 && (
              <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar