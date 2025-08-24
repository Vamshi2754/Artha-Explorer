import { Search, TrendingUp, Activity, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import NetworkStats from "@/components/dashboard/NetworkStats";
import LiveFeed from "@/components/dashboard/LiveFeed";
import heroImage from "@/assets/blockchain-hero.jpg";

const Dashboard = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section 
        className="relative py-16 md:py-24 px-4 bg-gradient-hero"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(24, 102, 58, 0.2) 0%, rgba(151, 183, 151, 0.1) 100%), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px]"></div>
        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Arthachain Explorer
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            Explore blocks, transactions, and accounts on the Arthachain blockchain in real-time
          </p>
          
          {/* Hero Search */}
          <div className="max-w-2xl mx-auto relative px-4">
            <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search by transaction hash, block height, or account address..."
              className="search-bar pl-12 pr-20 md:pr-24 h-12 md:h-14 text-base md:text-lg shadow-hover backdrop-blur-md bg-background/80"
            />
            <Button className="absolute right-6 top-2 h-8 md:h-10 bg-gradient-primary hover:opacity-90 text-xs md:text-sm px-3 md:px-4">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Network Statistics */}
      <section className="py-8 md:py-12 px-4 bg-background">
        <div className="container mx-auto">
          <NetworkStats />
        </div>
      </section>

      {/* Unique Live Data Feeds Layout */}
      <section className="py-8 md:py-12 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8">
            {/* Network Activity Panel */}
            <div className="xl:col-span-1">
              <div className="bg-gradient-card rounded-xl p-6 border shadow-card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Activity className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Network Pulse</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg">
                    <span className="text-sm text-muted-foreground">Current TPS</span>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="font-bold text-success">1,247</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg">
                    <span className="text-sm text-muted-foreground">Gas Price</span>
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-warning" />
                      <span className="font-bold text-warning">100 gwei</span>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary mb-1">99.9%</div>
                      <div className="text-xs text-muted-foreground">Network Uptime</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Live Data Feeds */}
            <div className="xl:col-span-2">
              <LiveFeed />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;