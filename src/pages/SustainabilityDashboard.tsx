import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { ImpactTracker } from "@/components/ui/impact-tracker";
import { SustainabilityScore } from "@/components/ui/sustainability-score";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  Award, 
  Target, 
  Users, 
  Zap,
  Calendar,
  Trophy,
  Gift
} from "lucide-react";
import { AnimatedBackground } from "@/components/ui/animated-background";

export default function SustainabilityDashboard() {
  const [userImpact] = useState({
    totalCO2Saved: 67.8,
    totalWaterSaved: 15420,
    itemsRescued: 12,
    treesEquivalent: 3
  });

  const [achievements] = useState([
    {
      id: 1,
      title: "Eco Warrior",
      description: "Saved 50kg+ of CO₂",
      icon: "🌱",
      unlocked: true,
      progress: 100
    },
    {
      id: 2,
      title: "Water Guardian", 
      description: "Saved 10,000L+ of water",
      icon: "💧",
      unlocked: true,
      progress: 100
    },
    {
      id: 3,
      title: "Sustainability Master",
      description: "Complete 50 sustainable purchases",
      icon: "🏆",
      unlocked: false,
      progress: 24
    },
    {
      id: 4,
      title: "Community Builder",
      description: "Help 100 items find new homes",
      icon: "🤝",
      unlocked: false,
      progress: 12
    }
  ]);

  const [monthlyChallenge] = useState({
    title: "Zero Waste November",
    description: "Only shop second-hand this month",
    progress: 18,
    goal: 30,
    reward: "Exclusive Eco Champion Badge + 20% off next purchase"
  });

  const [leaderboard] = useState([
    { rank: 1, name: "EcoHero99", co2Saved: 234.5, badge: "🏆" },
    { rank: 2, name: "GreenGuru", co2Saved: 189.2, badge: "🥈" },
    { rank: 3, name: "YourselfUser", co2Saved: 67.8, badge: "🥉" },
    { rank: 4, name: "SustainableSteve", co2Saved: 45.3, badge: "" },
    { rank: 5, name: "ClimateChamp", co2Saved: 38.9, badge: "" }
  ]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />
      
      <Header onSearch={() => {}} cartCount={0} />
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Sustainability Dashboard
          </h1>
          <p className="text-muted-foreground mb-8">
            Track your environmental impact and join the community of eco-conscious shoppers
          </p>
        </div>

        <Tabs defaultValue="impact" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="impact" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Impact
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Achievements
            </TabsTrigger>
            <TabsTrigger value="challenges" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Challenges
            </TabsTrigger>
            <TabsTrigger value="community" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Community
            </TabsTrigger>
          </TabsList>

          <TabsContent value="impact" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ImpactTracker
                totalCO2Saved={userImpact.totalCO2Saved}
                totalWaterSaved={userImpact.totalWaterSaved}
                itemsRescued={userImpact.itemsRescued}
                treesEquivalent={userImpact.treesEquivalent}
              />
              
              <Card className="card-gradient animate-fade-in-scale">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-warning" />
                    Monthly Goals
                  </CardTitle>
                  <CardDescription>Your sustainability targets for this month</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>CO₂ Reduction Goal</span>
                      <span className="font-medium">24.5kg / 30kg</span>
                    </div>
                    <div className="impact-meter">
                      <div 
                        className="impact-fill" 
                        style={{ width: `${(24.5 / 30) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Items Rescued</span>
                      <span className="font-medium">3 / 5</span>
                    </div>
                    <div className="impact-meter">
                      <div 
                        className="impact-fill" 
                        style={{ width: `${(3 / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <Button className="w-full btn-primary mt-4">
                    View Detailed Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement) => (
                <Card 
                  key={achievement.id} 
                  className={`card-gradient stagger-animation ${
                    achievement.unlocked ? 'ring-2 ring-success/20' : 'opacity-75'
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">{achievement.icon}</div>
                        <div>
                          <h3 className="font-semibold">{achievement.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                      {achievement.unlocked && (
                        <Badge className="eco-badge">
                          <Trophy className="h-3 w-3 mr-1" />
                          Unlocked
                        </Badge>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-medium">{achievement.progress}%</span>
                      </div>
                      <div className="impact-meter">
                        <div 
                          className="impact-fill" 
                          style={{ width: `${achievement.progress}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="challenges" className="space-y-6">
            <Card className="card-gradient animate-fade-in-scale">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  {monthlyChallenge.title}
                </CardTitle>
                <CardDescription>{monthlyChallenge.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Challenge Progress</span>
                    <span className="font-medium">
                      {monthlyChallenge.progress} / {monthlyChallenge.goal} days
                    </span>
                  </div>
                  <div className="impact-meter">
                    <div 
                      className="impact-fill" 
                      style={{ 
                        width: `${(monthlyChallenge.progress / monthlyChallenge.goal) * 100}%` 
                      }}
                    />
                  </div>
                </div>
                
                <div className="bg-primary/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift className="h-4 w-4 text-primary" />
                    <span className="font-medium text-primary">Reward</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {monthlyChallenge.reward}
                  </p>
                </div>
                
                <Button className="w-full btn-primary">
                  Join Challenge
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="community" className="space-y-6">
            <Card className="card-gradient animate-fade-in-scale">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-warning" />
                  CO₂ Savings Leaderboard
                </CardTitle>
                <CardDescription>
                  Top eco-warriors in our community this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((user, index) => (
                    <div 
                      key={user.rank}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        user.name === "YourselfUser" 
                          ? "bg-primary/10 border-primary/20" 
                          : "bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium">
                          {user.badge || user.rank}
                        </div>
                        <div>
                          <p className="font-medium flex items-center gap-2">
                            {user.name}
                            {user.name === "YourselfUser" && (
                              <Badge variant="outline" className="text-xs">You</Badge>
                            )}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {user.co2Saved}kg CO₂ saved
                          </p>
                        </div>
                      </div>
                      
                      <SustainabilityScore 
                        score={Math.min(5, Math.floor(user.co2Saved / 50) + 3)} 
                        showDetails={false}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}