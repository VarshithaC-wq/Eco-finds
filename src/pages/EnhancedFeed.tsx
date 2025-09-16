import { useState, useEffect } from "react";
import { Plus, Filter, TrendingUp, Leaf, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { EnhancedProductCard, EnhancedProduct } from "@/components/enhanced-product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, getDocs } from "firebase/firestore";

const categories = ["All", "Clothing", "Books", "Electronics", "Home and Garden", "Sports", "Accessories"];

export default function EnhancedFeed() {
  const [products, setProducts] = useState<EnhancedProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<EnhancedProduct[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [cartCount, setCartCount] = useState(0);
  const [totalCO2Saved, setTotalCO2Saved] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const fetchProducts = async () => {
      const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const allProducts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EnhancedProduct));
      setProducts(allProducts);
      setFilteredProducts(allProducts);
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
    calculateTotalImpact();
  }, [selectedCategory, searchQuery, products, sortBy]);

  const calculateTotalImpact = () => {
    const totalCO2 = products.reduce((sum, product) => sum + (product.co2Saved || 0), 0);
    setTotalCO2Saved(totalCO2);
  };

  const filterAndSortProducts = () => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "sustainability":
        filtered.sort((a, b) => (b.sustainabilityScore || 0) - (a.sustainabilityScore || 0));
        break;
      case "popular":
        filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      default:
        // newest - default order is already by createdAt desc
        break;
    }

    setFilteredProducts(filtered);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddToCart = (product: EnhancedProduct) => {
    setCartCount(prev => prev + 1);
    toast({
      title: "Added to cart!",
      description: `${product.title} has been added to your cart. You're saving ${product.co2Saved || 0}kg of CO₂!`,
    });
  };

  const handleToggleFavorite = (productId: string) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === productId
          ? { ...product, isFavorite: !product.isFavorite }
          : product
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === productId
          ? { ...product, isWishlisted: !product.isWishlisted }
          : product
      )
    );
    
    const product = products.find(p => p.id === productId);
    if (product) {
      toast({
        title: product.isWishlisted ? "Removed from wishlist" : "Added to wishlist!",
        description: product.isWishlisted 
          ? "Item removed from your wishlist"
          : "Item saved to your wishlist for later",
      });
    }
  };

  const handleShare = (product: EnhancedProduct) => {
    navigator.clipboard.writeText(`Check out this sustainable find: ${product.title} - $${product.price}`);
    toast({
      title: "Link copied!",
      description: "Product link has been copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />
      
      <Header onSearch={handleSearch} cartCount={cartCount} />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Enhanced Welcome Section */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 animate-slide-up">
              Discover Sustainable
              <span className="block bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
                Treasures
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6 animate-slide-up">
              Browse our curated collection of pre-loved items and give them a new life while reducing waste.
              Every purchase supports a more sustainable future.
            </p>
            
            {/* Impact Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto animate-fade-in-scale">
              <div className="bg-card rounded-xl p-4 border border-border/50 card-gradient">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Leaf className="h-5 w-5 text-success" />
                  <span className="font-semibold text-success">{totalCO2Saved.toFixed(1)}kg</span>
                </div>
                <p className="text-sm text-muted-foreground">CO₂ Saved Today</p>
              </div>
              
              <div className="bg-card rounded-xl p-4 border border-border/50 card-gradient">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-primary">{products.length}</span>
                </div>
                <p className="text-sm text-muted-foreground">Items Available</p>
              </div>
              
              <div className="bg-card rounded-xl p-4 border border-border/50 card-gradient">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Search className="h-5 w-5 text-accent-foreground" />
                  <span className="font-semibold text-accent-foreground">85%</span>
                </div>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Filters */}
        <div className="space-y-6 mb-8">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center animate-fade-in">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "secondary"}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground animate-bounce-gentle"
                    : "hover:bg-secondary-hover"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>

          {/* Sort and Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-lg border border-border bg-card text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="sustainability">Most Sustainable</option>
                <option value="popular">Most Popular</option>
              </select>
              
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>

            <p className="text-muted-foreground text-sm">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} found
              {searchQuery && ` for "${searchQuery}"`}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
            </p>
          </div>
        </div>

        {/* Enhanced Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {filteredProducts.map((product) => (
              <EnhancedProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                onToggleWishlist={handleToggleWishlist}
                onShare={handleShare}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 animate-fade-in">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No items found</h3>
              <p className="text-muted-foreground mb-4">
                We couldn't find any items matching your criteria.
              </p>
              <Button variant="outline" onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}>
                Clear Filters
              </Button>
            </div>
          </div>
        )}

        {/* Enhanced Floating Add Button */}
        <Link to="/add-product">
          <Button
            size="lg"
            className="floating-button rounded-full h-16 w-16 shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce-gentle group"
          >
            <Plus className="h-7 w-7 group-hover:rotate-90 transition-transform duration-300" />
          </Button>
        </Link>
      </main>
    </div>
  );
}
