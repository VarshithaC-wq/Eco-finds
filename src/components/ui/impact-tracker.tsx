import { Leaf, Droplets, Recycle, TreePine } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card";
import { Progress } from "./progress";

interface ImpactTrackerProps {
  totalCO2Saved: number;
  totalWaterSaved: number;
  itemsRescued: number;
  treesEquivalent?: number;
}

export const ImpactTracker = ({ 
  totalCO2Saved, 
  totalWaterSaved, 
  itemsRescued,
  treesEquivalent = Math.round(totalCO2Saved / 22) // Rough estimate
}: ImpactTrackerProps) => {
  return (
    <Card className="card-gradient animate-fade-in-scale">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-success">
          <Leaf className="h-5 w-5" />
          Your Environmental Impact
        </CardTitle>
        <CardDescription>
          Track how your sustainable shopping helps the planet
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-success" />
              <span className="text-sm font-medium">CO₂ Saved</span>
            </div>
            <div className="text-2xl font-bold text-success">
              {totalCO2Saved.toFixed(1)}kg
            </div>
            <Progress value={Math.min((totalCO2Saved / 100) * 100, 100)} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-medium">Water Saved</span>
            </div>
            <div className="text-2xl font-bold text-blue-500">
              {totalWaterSaved.toLocaleString()}L
            </div>
            <Progress value={Math.min((totalWaterSaved / 10000) * 100, 100)} className="h-2" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Recycle className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Items Rescued</span>
            </div>
            <div className="text-xl font-semibold text-primary">{itemsRescued}</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TreePine className="h-4 w-4 text-success" />
              <span className="text-sm text-muted-foreground">Trees Equivalent</span>
            </div>
            <div className="text-xl font-semibold text-success">{treesEquivalent}</div>
          </div>
        </div>
        
        <div className="bg-primary/10 rounded-lg p-3 text-center">
          <p className="text-sm text-primary font-medium">
            🌱 You're making a difference! Keep up the sustainable shopping.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};