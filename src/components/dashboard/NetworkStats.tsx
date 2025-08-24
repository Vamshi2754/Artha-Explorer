import { Activity, Database, Users, Coins } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const NetworkStats = () => {
  const stats = [
    {
      icon: Activity,
      label: "TPS",
      value: "1,247",
      subtext: "Peak: 2,891",
      trend: "+12.5%"
    },
    {
      icon: Database,
      label: "Total Transactions",
      value: "15.2M",
      subtext: "All time",
      trend: "+2.1%"
    },
    {
      icon: Database,
      label: "Block Height",
      value: "8,442,157",
      subtext: "Latest block",
      trend: "Live"
    },
    {
      icon: Users,
      label: "Active Validators",
      value: "142",
      subtext: "of 150 total",
      trend: "95%"
    },
    {
      icon: Coins,
      label: "ARTHA Supply",
      value: "1.24B",
      subtext: "Total supply",
      trend: "Fixed"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="stat-card border-0">
          <CardContent className="p-4 md:p-6">
            <div className="flex items-start justify-between mb-3 md:mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <stat.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <span className="text-xs text-accent font-medium px-2 py-1 bg-accent/10 rounded-full">
                {stat.trend}
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="text-xl md:text-2xl font-bold">{stat.value}</h3>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.subtext}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default NetworkStats;