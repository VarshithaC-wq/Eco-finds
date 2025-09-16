import { Product } from "@/components/ProductCard";
import { EnhancedProduct } from "@/components/enhanced-product-card";
import product1 from "@/assets/product1.jpg";
import product2 from "@/assets/product2.jpg";
import product3 from "@/assets/product3.jpg";
import product4 from "@/assets/product4.jpg";

export const categories = [
  "All",
  "Clothing",
  "Books",
  "Electronics",
  "Home & Garden",
  "Sports",
  "Accessories",
];

export const mockProducts: Product[] = [
  {
    id: "1",
    title: "Vintage Leather Jacket",
    price: 89.99,
    category: "Clothing",
    image: product1,
    description: "Classic brown leather jacket in excellent condition. Perfect for fall weather.",
  },
  {
    id: "2",
    title: "Classic Literature Collection",
    price: 24.99,
    category: "Books",
    image: product2,
    description: "Set of 5 classic novels including Pride and Prejudice, 1984, and more.",
  },
  {
    id: "3",
    title: "Retro Ceramic Mug Set",
    price: 15.99,
    category: "Home & Garden",
    image: product3,
    description: "Beautiful set of 4 vintage ceramic mugs with unique patterns.",
  },
  {
    id: "4",
    title: "Vintage City Bike",
    price: 159.99,
    category: "Sports",
    image: product4,
    description: "Well-maintained city bike with basket. Perfect for commuting or leisure rides.",
  },
  {
    id: "5",
    title: "Designer Sunglasses",
    price: 45.00,
    category: "Accessories",
    image: product1,
    description: "Stylish designer sunglasses with UV protection. Minor scratches on frame.",
  },
  {
    id: "6",
    title: "Programming Books Bundle",
    price: 39.99,
    category: "Books",
    image: product2,
    description: "Collection of programming books covering JavaScript, Python, and React.",
  },
];

export const mockUser = {
  id: "user1",
  username: "ecobuyer123",
  email: "user@example.com",
  avatar: "/placeholder.svg",
  joinDate: "2023-06-15",
};

export const mockCartItems = [
  {
    ...mockProducts[0],
    quantity: 1,
  },
  {
    ...mockProducts[2],
    quantity: 2,
  },
];

export const mockPurchases = [
  {
    id: "purchase1",
    product: mockProducts[1],
    purchaseDate: "2024-01-15",
    price: 24.99,
  },
  {
    id: "purchase2",
    product: mockProducts[3],
    purchaseDate: "2024-01-10",
    price: 159.99,
  },
];

export const mockUserListings = mockProducts.slice(0, 3).map(product => ({
  ...product,
  isOwner: true,
}));

export const mockEnhancedProducts: EnhancedProduct[] = [
  {
    id: "1",
    title: "Vintage Leather Jacket - Premium Quality",
    price: 89.99,
    originalPrice: 159.99,
    category: "Clothing",
    image: product1,
    description: "Classic brown leather jacket in excellent condition. Perfect for fall weather. Handcrafted details with authentic vintage character.",
    sustainabilityScore: 4.5,
    condition: "Like New",
    views: 245,
    likedBy: 18,
    co2Saved: 12.5,
    waterSaved: 2800,
    seller: {
      name: "VintageStyler",
      rating: 4.8,
      verified: true,
    },
  },
  {
    id: "2", 
    title: "Classic Literature Collection - Rare Editions",
    price: 24.99,
    originalPrice: 45.00,
    category: "Books",
    image: product2,
    description: "Set of 5 classic novels including Pride and Prejudice, 1984, and more. First edition copies in excellent condition.",
    sustainabilityScore: 5.0,
    condition: "Good",
    views: 156,
    likedBy: 12,
    co2Saved: 3.2,
    waterSaved: 890,
    seller: {
      name: "BookLover22",
      rating: 4.9,
      verified: true,
    },
  },
  {
    id: "3",
    title: "Retro Ceramic Mug Set - Artisan Made",
    price: 15.99,
    originalPrice: 28.99,
    category: "Home & Garden", 
    image: product3,
    description: "Beautiful set of 4 vintage ceramic mugs with unique hand-painted patterns. Perfect for coffee lovers.",
    sustainabilityScore: 4.2,
    condition: "Good",
    views: 89,
    likedBy: 7,
    co2Saved: 2.1,
    waterSaved: 145,
    seller: {
      name: "CeramicCrafter",
      rating: 4.7,
      verified: false,
    },
  },
  {
    id: "4",
    title: "Vintage City Bike - Restored Beauty",
    price: 159.99,
    originalPrice: 299.99,
    category: "Sports",
    image: product4,
    description: "Well-maintained city bike with basket. Recently serviced and ready for daily commuting or leisure rides.",
    sustainabilityScore: 4.8,
    condition: "Like New",
    views: 312,
    likedBy: 24,
    co2Saved: 45.7,
    waterSaved: 8950,
    seller: {
      name: "CyclePro",
      rating: 4.9,
      verified: true,
    },
  },
  {
    id: "5",
    title: "Designer Sunglasses - Sustainable Choice",
    price: 45.00,
    originalPrice: 89.99,
    category: "Accessories",
    image: product1,
    description: "Stylish designer sunglasses with UV protection. Minor wear on frame but excellent functionality.",
    sustainabilityScore: 3.8,
    condition: "Fair",
    views: 78,
    likedBy: 5,
    co2Saved: 1.8,
    waterSaved: 234,
    seller: {
      name: "FashionForward",
      rating: 4.5,
      verified: false,
    },
  },
  {
    id: "6",
    title: "Programming Books Bundle - Tech Stack Essentials",
    price: 39.99,
    originalPrice: 79.99,
    category: "Books",
    image: product2,
    description: "Collection of programming books covering JavaScript, Python, and React. Essential reading for developers.",
    sustainabilityScore: 4.7,
    condition: "Good",
    views: 198,
    likedBy: 15,
    co2Saved: 5.4,
    waterSaved: 1670,
    seller: {
      name: "TechGuru",
      rating: 4.8,
      verified: true,
    },
  },
];