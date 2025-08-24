import { Search } from "lucide-react";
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
        className="relative py-24 px-4 bg-gradient-hero"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(162, 89, 255, 0.2) 0%, rgba(91, 230, 230, 0.1) 100%), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px]"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Arthachain Explorer
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore blocks, transactions, and accounts on the Arthachain blockchain in real-time
          </p>
          
          {/* Hero Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search by transaction hash, block height, or account address..."
              className="search-bar pl-12 pr-4 h-14 text-lg shadow-hover backdrop-blur-md bg-background/80"
            />
            <Button className="absolute right-2 top-2 h-10 bg-gradient-primary hover:opacity-90">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Network Statistics */}
      <section className="py-12 px-4 bg-background">
        <div className="container mx-auto">
          <NetworkStats />
        </div>
      </section>

      {/* Live Data Feeds */}
      <section className="py-12 px-4 bg-background">
        <div className="container mx-auto">
          <LiveFeed />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;