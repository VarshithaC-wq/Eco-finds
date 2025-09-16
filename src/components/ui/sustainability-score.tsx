import { Leaf, Recycle, TreePine } from "lucide-react";
import { Badge } from "./badge";

interface SustainabilityScoreProps {
  score: number; // 1-5 scale
  className?: string;
  showDetails?: boolean;
}

export const SustainabilityScore = ({ 
  score, 
  className = "", 
  showDetails = false 
}: SustainabilityScoreProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 4.5) return "text-success";
    if (score >= 3.5) return "text-warning";
    return "text-muted-foreground";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 4.5) return "Excellent";
    if (score >= 3.5) return "Good";
    if (score >= 2.5) return "Fair";
    return "Needs Improvement";
  };

  const getImpactMessage = (score: number) => {
    if (score >= 4.5) return "High environmental benefit";
    if (score >= 3.5) return "Good for the planet";
    if (score >= 2.5) return "Moderate impact";
    return "Consider alternatives";
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Leaf
            key={i}
            className={`h-3 w-3 ${
              i <= score ? "text-success fill-current" : "text-muted"
            }`}
          />
        ))}
      </div>
      
      {showDetails && (
        <div className="flex flex-col">
          <span className={`text-xs font-medium ${getScoreColor(score)}`}>
            {getScoreLabel(score)}
          </span>
          <span className="text-xs text-muted-foreground">
            {getImpactMessage(score)}
          </span>
        </div>
      )}
      
      {!showDetails && (
        <Badge variant="outline" className="text-xs eco-badge">
          <TreePine className="h-3 w-3 mr-1" />
          {score}/5
        </Badge>
      )}
    </div>
  );
};