import { Heart, Edit, Trash2, Eye, Share2, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SustainabilityScore } from "@/components/ui/sustainability-score";
import { Link } from "react-router-dom";
import { useState } from "react";

export interface EnhancedProduct {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description?: string;
  isOwner?: boolean;
  isFavorite?: boolean;
  isWishlisted?: boolean;
  sustainabilityScore: number;
  condition: "Like New" | "Good" | "Fair" | "Poor";
  views: number;
  likedBy: number;
  co2Saved: number; // kg
  waterSaved: number; // liters
  seller: {
    name: string;
    rating: number;
    verified: boolean;
  };
}

interface EnhancedProductCardProps {
  product: EnhancedProduct;
  onEdit?: (product: EnhancedProduct) => void;
  onDelete?: (productId: string) => void;
  onToggleFavorite?: (productId: string) => void;
  onToggleWishlist?: (productId: string) => void;
  onAddToCart?: (product: EnhancedProduct) => void;
  onShare?: (product: EnhancedProduct) => void;
}

export const EnhancedProductCard = ({
  product,
  onEdit,
  onDelete,
  onToggleFavorite,
  onToggleWishlist,
  onAddToCart,
  onShare,
}: EnhancedProductCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <div className="product-card group animate-in stagger-animation">
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <div className="relative h-48 bg-muted">
            {!imageLoaded && (
              <div className="absolute inset-0 shimmer rounded-t-xl" />
            )}
            <img
              src={product.image}
              alt={product.title}
              className={`h-48 w-full object-cover transition-all duration-500 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={handleImageLoad}
            />
          </div>
        </Link>
        
        {/* Overlay buttons */}
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {onToggleFavorite && (
            <Button
              variant="ghost"
              size="sm"
              className="bg-background/80 backdrop-blur-sm hover:bg-background/90 h-8 w-8 p-0"
              onClick={() => onToggleFavorite(product.id)}
            >
              <Heart
                className={`h-4 w-4 ${
                  product.isFavorite
                    ? "fill-red-500 text-red-500"
                    : "text-muted-foreground"
                }`}
              />
            </Button>
          )}
          
          {onToggleWishlist && (
            <Button
              variant="ghost"
              size="sm"
              className="bg-background/80 backdrop-blur-sm hover:bg-background/90 h-8 w-8 p-0"
              onClick={() => onToggleWishlist(product.id)}
            >
              <Bookmark
                className={`h-4 w-4 ${
                  product.isWishlisted
                    ? "fill-primary text-primary"
                    : "text-muted-foreground"
                }`}
              />
            </Button>
          )}

          {onShare && (
            <Button
              variant="ghost"
              size="sm"
              className="bg-background/80 backdrop-blur-sm hover:bg-background/90 h-8 w-8 p-0"
              onClick={() => onShare(product)}
            >
              <Share2 className="h-4 w-4 text-muted-foreground" />
            </Button>
          )}
        </div>
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <Badge className="bg-primary/90 text-primary-foreground text-xs">
            {product.category}
          </Badge>
          
          {discount > 0 && (
            <Badge className="bg-destructive/90 text-white text-xs animate-pulse-ring">
              -{discount}%
            </Badge>
          )}
          
          {product.condition === "Like New" && (
            <Badge className="bg-success/90 text-white text-xs">
              Like New
            </Badge>
          )}
        </div>

        {/* Views counter */}
        <div className="absolute bottom-2 left-2 bg-background/80 backdrop-blur-sm rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-1">
            <Eye className="h-3 w-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{product.views}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        {/* Title and Price */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {product.title}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <p className="text-xl font-bold text-primary">
                ${product.price.toFixed(2)}
              </p>
              {product.originalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </p>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {product.likedBy} people interested
            </p>
          </div>
        </div>

        {/* Sustainability Score */}
        <SustainabilityScore 
          score={product.sustainabilityScore}
          showDetails={false}
          className="justify-start"
        />

        {/* Environmental Impact */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-muted-foreground">CO₂: -{product.co2Saved}kg</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-muted-foreground">H₂O: -{product.waterSaved}L</span>
          </div>
        </div>

        {/* Seller Info */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">by</span>
            <span className="font-medium">{product.seller.name}</span>
            {product.seller.verified && (
              <Badge variant="outline" className="text-xs px-1 py-0">
                ✓
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < Math.floor(product.seller.rating)
                    ? "bg-warning"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          {product.isOwner ? (
            <>
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => onEdit?.(product)}
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete?.(product.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button
              className="flex-1 btn-primary"
              size="sm"
              onClick={() => onAddToCart?.(product)}
            >
              Add to Cart
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};