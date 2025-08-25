import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  TrendingUp,
  TrendingDown,
  Shield,
  Zap,
  Users,
  Award,
  Clock,
  Activity,
  Star,
  CheckCircle,
  AlertTriangle,
  Copy,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

interface Validator {
  id: string;
  name: string;
  address: string;
  status: "active" | "inactive" | "jailed";
  votingPower: number;
  totalStake: number;
  selfStake: number;
  commission: number;
  uptime: number;
  blocksProduced: number;
  lastBlock: number;
  performance: number;
  rank: number;
  joinedAt: number;
  description?: string;
  website?: string;
  socialLinks?: {
    twitter?: string;
    telegram?: string;
    discord?: string;
  };
}

const Validators = () => {
  const [validators, setValidators] = useState<Validator[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"rank" | "votingPower" | "uptime" | "performance">("rank");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive" | "jailed">("all");

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockValidators: Validator[] = Array.from({ length: 50 }, (_, i) => ({
        id: `validator-${i + 1}`,
        name: `Validator ${i + 1}`,
        address: `0x${Math.random().toString(16).substring(2, 42)}`,
        status: Math.random() > 0.1 ? "active" : Math.random() > 0.5 ? "inactive" : "jailed" as "active" | "inactive" | "jailed",
        votingPower: Math.floor(Math.random() * 1000000) + 100000,
        totalStake: Math.floor(Math.random() * 5000000) + 500000,
        selfStake: Math.floor(Math.random() * 1000000) + 50000,
        commission: Math.random() * 20 + 5, // 5-25%
        uptime: Math.random() * 20 + 80, // 80-100%
        blocksProduced: Math.floor(Math.random() * 10000) + 1000,
        lastBlock: Math.floor(Math.random() * 1000) + 8440000,
        performance: Math.random() * 30 + 70, // 70-100%
        rank: i + 1,
        joinedAt: Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000, // Random date within last year
        description: Math.random() > 0.5 ? `Professional validator with ${Math.floor(Math.random() * 10) + 5} years of experience in blockchain infrastructure.` : undefined,
        website: Math.random() > 0.7 ? `https://validator${i + 1}.com` : undefined,
        socialLinks: Math.random() > 0.6 ? {
          twitter: Math.random() > 0.5 ? `@validator${i + 1}` : undefined,
          telegram: Math.random() > 0.5 ? `@validator${i + 1}` : undefined,
          discord: Math.random() > 0.5 ? `validator${i + 1}#1234` : undefined
        } : undefined
      }));

      // Sort by rank initially
      mockValidators.sort((a, b) => a.rank - b.rank);
      setValidators(mockValidators);
      setLoading(false);
    }, 1000);
  }, []);

  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;
  const formatNumber = (num: number) => num.toLocaleString();
  const formatPercentage = (num: number) => `${num.toFixed(1)}%`;
  const formatTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-success";
      case "inactive": return "text-warning";
      case "jailed": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <CheckCircle className="w-4 h-4" />;
      case "inactive": return <Clock className="w-4 h-4" />;
      case "jailed": return <AlertTriangle className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const filteredValidators = validators
    .filter(validator =>
      (filterStatus === "all" || validator.status === filterStatus) &&
      (validator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        validator.address.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "votingPower": return b.votingPower - a.votingPower;
        case "uptime": return b.uptime - a.uptime;
        case "performance": return b.performance - a.performance;
        default: return a.rank - b.rank;
      }
    });

  const stats = {
    total: validators.length,
    active: validators.filter(v => v.status === "active").length,
    totalStake: validators.reduce((sum, v) => sum + v.totalStake, 0),
    avgUptime: validators.reduce((sum, v) => sum + v.uptime, 0) / validators.length
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">Validators</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="bg-gradient-card border shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Validators</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active</p>
                  <p className="text-2xl font-bold text-success">{stats.active}</p>
                </div>
                <Shield className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Stake</p>
                  <p className="text-2xl font-bold">{formatNumber(stats.totalStake)} ARTHA</p>
                </div>
                <Award className="w-8 h-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border shadow-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Uptime</p>
                  <p className="text-2xl font-bold">{formatPercentage(stats.avgUptime)}</p>
                </div>
                <Zap className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search validators by name or address..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select
              className="px-3 py-2 border rounded-md bg-background"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="jailed">Jailed</option>
            </select>
            <select
              className="px-3 py-2 border rounded-md bg-background"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="rank">Sort by Rank</option>
              <option value="votingPower">Sort by Voting Power</option>
              <option value="uptime">Sort by Uptime</option>
              <option value="performance">Sort by Performance</option>
            </select>
          </div>
        </div>
      </div>

             {/* Validators List */}
       <div className="space-y-2">
         {filteredValidators.map((validator) => (
           <Card key={validator.id} className="bg-gradient-card border shadow-card hover:shadow-hover transition-smooth">
             <CardContent className="p-3">
               <div className="flex items-center justify-between">
                 {/* Left Section - Validator Info */}
                 <div className="flex items-center gap-3">
                   <div className="relative">
                     <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                       <Shield className="w-4 h-4 text-primary" />
                     </div>
                     {validator.rank <= 10 && (
                       <div className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full flex items-center justify-center">
                         <Star className="w-1.5 h-1.5 text-warning-foreground" />
                       </div>
                     )}
                   </div>
                   <div>
                     <div className="flex items-center gap-2">
                       <h3 className="font-semibold text-sm">{validator.name}</h3>
                       <Badge
                         variant={validator.status === "active" ? "default" : validator.status === "inactive" ? "secondary" : "destructive"}
                         className="text-xs px-1 py-0.5"
                       >
                         {getStatusIcon(validator.status)}
                       </Badge>
                     </div>
                     <p className="text-xs text-muted-foreground font-mono">
                       {formatAddress(validator.address)}
                     </p>
                   </div>
                 </div>

                 {/* Center Section - Key Metrics */}
                 <div className="flex items-center gap-6">
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">Rank</p>
                     <p className="font-bold text-sm">#{validator.rank}</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">Voting Power</p>
                     <p className="font-semibold text-sm">{formatNumber(validator.votingPower)}</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">Stake</p>
                     <p className="font-semibold text-sm">{formatNumber(validator.totalStake)}</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">Commission</p>
                     <p className="font-semibold text-sm">{formatPercentage(validator.commission)}</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">Uptime</p>
                     <p className="font-semibold text-sm">{formatPercentage(validator.uptime)}</p>
                   </div>
                   <div className="text-center">
                     <p className="text-xs text-muted-foreground">Performance</p>
                     <p className="font-semibold text-sm">{formatPercentage(validator.performance)}</p>
                   </div>
                 </div>

                 {/* Right Section - Actions */}
                 <div className="flex items-center gap-2">
                   <Button 
                     variant="ghost" 
                     size="sm" 
                     className="h-7 px-2"
                     onClick={() => navigator.clipboard.writeText(validator.address)}
                   >
                     <Copy className="w-3 h-3" />
                   </Button>
                   {validator.website && (
                     <Button 
                       variant="ghost" 
                       size="sm" 
                       className="h-7 px-2"
                       onClick={() => window.open(validator.website, '_blank')}
                     >
                       <ExternalLink className="w-3 h-3" />
                     </Button>
                   )}
                   <Button variant="outline" size="sm" className="h-7 px-3 text-xs">
                     Details
                   </Button>
                 </div>
               </div>
             </CardContent>
           </Card>
         ))}
       </div>

      {filteredValidators.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No validators found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Validators;
