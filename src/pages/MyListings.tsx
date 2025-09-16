import { useState, useEffect } from "react";
import { Plus, Package, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { ProductCard, Product } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { db, auth } from "@/lib/firebase";
import { collection, query, where, getDocs, doc, deleteDoc } from "firebase/firestore";

export default function MyListings() {
  const [listings, setListings] = useState<Product[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchListings = async () => {
      const user = auth.currentUser;
      if (user) {
        const q = query(collection(db, "products"), where("ownerId", "==", user.uid));
        const querySnapshot = await getDocs(q);
        const userListings = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setListings(userListings);
      }
    };

    fetchListings();
  }, []);

  const handleEdit = (product: Product) => {
    toast({
      title: "Edit Product",
      description: `Edit functionality for "${product.title}" would be implemented here.`,
    });
  };

  const handleDelete = async (productId: string) => {
    try {
      await deleteDoc(doc(db, "products", productId));
      setListings(prev => prev.filter(product => product.id !== productId));
      toast({
        title: "Product removed",
        description: "Your listing has been successfully deleted.",
      });
    } catch (error: any) {
      toast({
        title: "Error removing product",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  // Calculate stats
  const totalListings = listings.length;
  const totalValue = listings.reduce((sum, product) => sum + product.price, 0);
  const activeListings = listings.length; // In a real app, this would filter by status

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Listings</h1>
            <p className="text-muted-foreground">
              Manage your products and track their performance
            </p>
          </div>
          
          <Link to="/add-product">
            <Button className="btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add New Product
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Listings</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalListings}</div>
              <p className="text-xs text-muted-foreground">
                {activeListings} active
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalValue.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                Across all listings
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Price</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${totalListings > 0 ? (totalValue / totalListings).toFixed(2) : '0.00'}
              </div>
              <p className="text-xs text-muted-foreground">
                Per item
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Listings */}
        {listings.length > 0 ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Your Products</h2>
              <Badge variant="secondary">
                {listings.length} {listings.length === 1 ? 'item' : 'items'}
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {listings.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        ) : (
          <Card className="text-center py-12">
            <CardHeader>
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <CardTitle>No listings yet</CardTitle>
              <CardDescription>
                Start selling your pre-loved items and contribute to a sustainable marketplace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/add-product">
                <Button className="btn-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Listing
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
