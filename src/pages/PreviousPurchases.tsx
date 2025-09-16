import { Calendar, Package, Star, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockPurchases } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

export default function PreviousPurchases() {
  const { toast } = useToast();

  const handleReorder = (productTitle: string) => {
    toast({
      title: "Reorder functionality",
      description: `Reorder for "${productTitle}" would be implemented here.`,
    });
  };

  const handleReview = (productTitle: string) => {
    toast({
      title: "Leave a review",
      description: `Review functionality for "${productTitle}" would be implemented here.`,
    });
  };

  // Calculate stats
  const totalSpent = mockPurchases.reduce((sum, purchase) => sum + purchase.price, 0);
  const totalItems = mockPurchases.length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Purchase History</h1>
          <p className="text-muted-foreground">
            View your past purchases and contribute to sustainability tracking
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Purchases</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalItems}</div>
              <p className="text-xs text-muted-foreground">
                Items saved from waste
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                On sustainable items
              </p>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-primary">Eco Impact</CardTitle>
              <span className="text-2xl">🌱</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {(totalItems * 2.3).toFixed(1)} kg
              </div>
              <p className="text-xs text-muted-foreground">
                CO₂ emissions saved
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Purchases List */}
        {mockPurchases.length > 0 ? (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Your Purchases</h2>
              <Badge variant="secondary">
                {mockPurchases.length} {mockPurchases.length === 1 ? 'order' : 'orders'}
              </Badge>
            </div>

            {mockPurchases.map((purchase) => (
              <Card key={purchase.id} className="product-card">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Link to={`/product/${purchase.product.id}`}>
                      <img
                        src={purchase.product.image}
                        alt={purchase.product.title}
                        className="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition-opacity"
                      />
                    </Link>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link to={`/product/${purchase.product.id}`}>
                            <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                              {purchase.product.title}
                            </h3>
                          </Link>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary">
                              {purchase.product.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              Delivered
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-primary">
                            ${purchase.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Calendar className="h-4 w-4" />
                        Purchased on {new Date(purchase.purchaseDate).toLocaleDateString()}
                      </div>
                      
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {purchase.product.description}
                      </p>
                      
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReorder(purchase.product.title)}
                        >
                          <RotateCcw className="h-4 w-4 mr-1" />
                          Buy Similar
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReview(purchase.product.title)}
                        >
                          <Star className="h-4 w-4 mr-1" />
                          Leave Review
                        </Button>
                        <Link to={`/product/${purchase.product.id}`}>
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">No purchases yet</h2>
              <p className="text-muted-foreground mb-6">
                Start shopping for sustainable finds and help reduce waste.
              </p>
              <Link to="/feed">
                <Button className="btn-primary">
                  Browse Products
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}