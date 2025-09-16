import { Heart, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  isOwner?: boolean;
  isFavorite?: boolean;
}

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (productId: string) => void;
  onToggleFavorite?: (productId: string) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard = ({
  product,
  onEdit,
  onDelete,
  onToggleFavorite,
  onAddToCart,
}: ProductCardProps) => {
  return (
    <div className="product-card group">
      <div className="relative">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        
        {/* Favorite Button */}
        {onToggleFavorite && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background/90"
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
        
        {/* Category Badge */}
        <Badge className="absolute top-2 left-2 bg-primary/90 text-primary-foreground">
          {product.category}
        </Badge>
      </div>
      
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {product.title}
          </h3>
        </Link>
        
        <p className="text-2xl font-bold text-primary mt-2">
          ${product.price.toFixed(2)}
        </p>
        
        {product.description && (
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {product.description}
          </p>
        )}
        
        <div className="flex gap-2 mt-4">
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