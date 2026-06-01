import { useEffect, useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail?: string;
  image?: string;
  category: string;
}

const Products = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();
  const ITEMS_PER_PAGE = 12;

  // Fetch all products from DummyJSON API (has more products than FakeStore)
  useEffect(() => {
    const fetchAllProducts = async () => {
      setIsLoading(true);
      try {
        // DummyJSON has 100+ products, fetch with high limit
        const response = await fetch("https://dummyjson.com/products?limit=100");
        const data = await response.json();
        setAllProducts(data.products);
        // Display first page
        setDisplayedProducts(data.products.slice(0, ITEMS_PER_PAGE));
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  // Handle pagination when page changes
  useEffect(() => {
    const startIndex = 0;
    const endIndex = page * ITEMS_PER_PAGE;
    const newProducts = allProducts.slice(startIndex, endIndex);
    
    setDisplayedProducts(newProducts);
    setHasMore(endIndex < allProducts.length);
  }, [page, allProducts]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading && hasMore) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.1 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [isLoading, hasMore]);

  return (
    <div className="w-full bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-8">Products</h1>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8">
          {displayedProducts.map((product) => (
            <Card
              key={product.id}
              className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300 py-0 pb-5"
            >
              {/* Product Image */}
              <div className="h-48 bg-muted flex items-center justify-center overflow-hidden">
                <img
                  src={product.thumbnail || product.image}
                  alt={product.title}
                  className="h-full w-full object-contain p-4"
                />
              </div>

              {/* Product Info */}
              <CardHeader className="grow">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <Badge
                      variant="secondary"
                      className="mb-2 uppercase text-xs"
                    >
                      {product.category}
                    </Badge>
                    <CardTitle className="line-clamp-2 text-lg">
                      {product.title}
                    </CardTitle>
                  </div>
                </div>
                <CardDescription className="line-clamp-2">
                  {product.description}
                </CardDescription>
              </CardHeader>

              {/* Price and Action */}
              <CardContent className="flex items-center justify-between gap-4 border-t pt-4">
                <span className="text-2xl font-bold text-foreground">
                  ${product.price.toFixed(2)}
                </span>
                <Button className="ml-auto" onClick={() => addToCart(product)}>
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-center mt-8">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        )}

        {/* Scroll Observer Target */}
        <div ref={observerTarget} className="mt-8 h-4" />

        {/* End of Products Message */}
        {!hasMore && displayedProducts.length > 0 && (
          <div className="text-center mt-8">
            <p className="text-muted-foreground text-lg">
              No more products to load
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
