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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Latest Blocks */}
      <Card className="bg-gradient-card border-0 shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            Latest Blocks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {blocks.map((block, index) => (
            <Link
              key={`${block.height}-${index}`}
              to={`/block/${block.height}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-fast group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-primary/10 rounded">
                  <Hash className="w-3 h-3 text-primary" />
                </div>
                <div>
                  <p className="font-medium">#{block.height.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatTimeAgo(block.timestamp)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{block.transactions} txns</p>
                <p className="text-xs text-muted-foreground font-mono">{block.proposer}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-fast" />
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* Latest Transactions */}
      <Card className="bg-gradient-card border-0 shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            Latest Transactions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {transactions.map((txn, index) => (
            <Link
              key={`${txn.version}-${index}`}
              to={`/txn/${txn.version}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-fast group"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-accent/10 rounded">
                  <User className="w-3 h-3 text-accent" />
                </div>
                <div>
                  <p className="font-medium">#{txn.version.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground font-mono">{txn.hash}</p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <Badge 
                  variant={txn.status === "success" ? "default" : "destructive"}
                  className={txn.status === "success" ? "status-success" : "status-error"}
                >
                  {txn.status === "success" ? "✓" : "✗"}
                </Badge>
                <p className="text-xs text-muted-foreground">{txn.type}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-fast" />
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default LiveFeed;