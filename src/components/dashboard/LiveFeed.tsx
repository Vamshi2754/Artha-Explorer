import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Clock, User, Hash } from "lucide-react";
import { Link } from "react-router-dom";

interface Block {
  height: number;
  timestamp: string;
  transactions: number;
  proposer: string;
}

interface Transaction {
  version: number;
  hash: string;
  type: string;
  sender: string;
  status: "success" | "failed";
}

const LiveFeed = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Mock real-time data updates
  useEffect(() => {
    const generateMockBlock = (): Block => ({
      height: Math.floor(Math.random() * 1000000) + 8440000,
      timestamp: `${Math.floor(Math.random() * 60)} secs ago`,
      transactions: Math.floor(Math.random() * 50) + 10,
      proposer: `0x${Math.random().toString(16).substring(2, 10)}...`
    });

    const generateMockTransaction = (): Transaction => ({
      version: Math.floor(Math.random() * 1000000) + 15000000,
      hash: `0x${Math.random().toString(16).substring(2, 18)}...`,
      type: Math.random() > 0.5 ? "UserTransaction" : "StateCheckpoint",
      sender: `0x${Math.random().toString(16).substring(2, 10)}...`,
      status: Math.random() > 0.1 ? "success" : "failed"
    });

    // Initialize with mock data
    setBlocks(Array(8).fill(0).map(() => generateMockBlock()));
    setTransactions(Array(8).fill(0).map(() => generateMockTransaction()));

    // Simulate real-time updates
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setBlocks(current => [generateMockBlock(), ...current.slice(0, 7)]);
      }
      if (Math.random() > 0.3) {
        setTransactions(current => [generateMockTransaction(), ...current.slice(0, 7)]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const formatTimeAgo = (timestamp: string) => {
    return timestamp;
  };

  return (
    <div className="space-y-6">
      {/* Section Headers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          Recent Blocks
        </h2>
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          Recent Transactions
        </h2>
      </div>

      {/* Horizontal Scrollable Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Latest Blocks - Horizontal Cards */}
        <div className="space-y-3">
          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
            {blocks.slice(0, 4).map((block, index) => (
              <Link
                key={`${block.height}-${index}`}
                to={`/block/${block.height}`}
                className="min-w-[240px] sm:min-w-[280px] bg-gradient-card border rounded-xl p-4 shadow-card hover:shadow-hover transition-smooth group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Hash className="w-4 h-4 text-primary" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-fast" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg">#{block.height.toLocaleString()}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {formatTimeAgo(block.timestamp)}
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Transactions</span>
                    <span className="font-medium">{block.transactions}</span>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono truncate">
                    {block.proposer}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {/* Additional blocks list */}
          <div className="space-y-2">
            {blocks.slice(4).map((block, index) => (
              <Link
                key={`${block.height}-${index + 4}`}
                to={`/block/${block.height}`}
                className="flex items-center justify-between p-3 bg-gradient-card rounded-lg hover:bg-muted/50 transition-fast group border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                    <Hash className="w-3 h-3 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">#{block.height.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{block.transactions} txns</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{formatTimeAgo(block.timestamp)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Latest Transactions - Horizontal Cards */}
        <div className="space-y-3">
          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
            {transactions.slice(0, 4).map((txn, index) => (
              <Link
                key={`${txn.version}-${index}`}
                to={`/txn/${txn.version}`}
                className="min-w-[240px] sm:min-w-[280px] bg-gradient-card border rounded-xl p-4 shadow-card hover:shadow-hover transition-smooth group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <User className="w-4 h-4 text-accent" />
                  </div>
                  <Badge 
                    variant={txn.status === "success" ? "default" : "destructive"}
                    className={`${txn.status === "success" ? "status-success" : "status-error"} text-xs`}
                  >
                    {txn.status === "success" ? "✓" : "✗"}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-lg">#{txn.version.toLocaleString()}</h3>
                  <div className="text-xs text-muted-foreground font-mono truncate">
                    {txn.hash}
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium text-xs">{txn.type}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {/* Additional transactions list */}
          <div className="space-y-2">
            {transactions.slice(4).map((txn, index) => (
              <Link
                key={`${txn.version}-${index + 4}`}
                to={`/txn/${txn.version}`}
                className="flex items-center justify-between p-3 bg-gradient-card rounded-lg hover:bg-muted/50 transition-fast group border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded flex items-center justify-center">
                    <User className="w-3 h-3 text-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm">#{txn.version.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground font-mono truncate">{txn.hash}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={txn.status === "success" ? "default" : "destructive"}
                    className={`${txn.status === "success" ? "status-success" : "status-error"} text-xs`}
                  >
                    {txn.status === "success" ? "✓" : "✗"}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveFeed;