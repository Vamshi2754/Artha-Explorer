import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Clock, User, Hash } from "lucide-react";
import { Link } from "react-router-dom";

interface Block {
  height: number;
  timestamp: string;
  transactions: number;
  proposer: string;
  gasUsed: number;
  gasPrice: number;
}

interface Transaction {
  version: number;
  hash: string;
  type: string;
  sender: string;
  status: "success" | "failed";
  timestamp: string;
  gasUsed: number;
  gasPrice: number;
  value: number;
}

const LiveFeed = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const blocksScrollRef = useRef<HTMLDivElement>(null);
  const transactionsScrollRef = useRef<HTMLDivElement>(null);

  // Mock real-time data updates
  useEffect(() => {
    let blockCounter = 8440000;
    let transactionCounter = 15000000;

    const generateMockBlock = (): Block => {
      blockCounter += Math.floor(Math.random() * 10) + 1;
      // Generate random seconds from 1 to 172800 (2 days)
      const randomSeconds = Math.floor(Math.random() * 172800) + 1;
      return {
        height: blockCounter,
        timestamp: `${randomSeconds} secs ago`,
        transactions: Math.floor(Math.random() * 50) + 10,
        proposer: `0x${Math.random().toString(16).substring(2, 10)}...`,
        gasUsed: Math.floor(Math.random() * 100000) + 10000,
        gasPrice: Math.random() * 0.1 + 0.01
      };
    };

    const generateMockTransaction = (): Transaction => {
      transactionCounter += Math.floor(Math.random() * 10) + 1;
      // Generate random seconds from 1 to 172800 (2 days)
      const randomSeconds = Math.floor(Math.random() * 172800) + 1;
      return {
        version: transactionCounter,
        hash: `0x${Math.random().toString(16).substring(2, 18)}...`,
        type: Math.random() > 0.5 ? "UserTransaction" : "StateCheckpoint",
        sender: `0x${Math.random().toString(16).substring(2, 10)}...`,
        status: Math.random() > 0.1 ? "success" : "failed",
        timestamp: `${randomSeconds} secs ago`,
        gasUsed: Math.floor(Math.random() * 50000) + 5000,
        gasPrice: Math.random() * 0.05 + 0.005,
        value: Math.random() * 1000 + 10
      };
    };

    // Initialize with 10 items each
    setBlocks(Array(10).fill(0).map(() => generateMockBlock()));
    setTransactions(Array(10).fill(0).map(() => generateMockTransaction()));

    // Simulate real-time updates more frequently
    const interval = setInterval(() => {
      // Add new blocks more frequently
      if (Math.random() > 0.5) {
        setBlocks(current => [generateMockBlock(), ...current.slice(0, 9)]);
      }
      // Add new transactions even more frequently
      if (Math.random() > 0.2) {
        setTransactions(current => [generateMockTransaction(), ...current.slice(0, 9)]);
      }
    }, 1500); // Faster updates

    return () => clearInterval(interval);
  }, []);

  // Auto-scroll animation
  useEffect(() => {
    const scrollBlocks = () => {
      if (blocksScrollRef.current) {
        const scrollContainer = blocksScrollRef.current;
        const scrollWidth = scrollContainer.scrollWidth;
        const clientWidth = scrollContainer.clientWidth;

        if (scrollWidth > clientWidth) {
          const currentScroll = scrollContainer.scrollLeft;
          const maxScroll = scrollWidth - clientWidth;

          if (currentScroll >= maxScroll) {
            // Reset to start with smooth transition
            scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            // Scroll by one card width
            scrollContainer.scrollTo({
              left: currentScroll + 280,
              behavior: 'smooth'
            });
          }
        }
      }
    };

    const scrollTransactions = () => {
      if (transactionsScrollRef.current) {
        const scrollContainer = transactionsScrollRef.current;
        const scrollWidth = scrollContainer.scrollWidth;
        const clientWidth = scrollContainer.clientWidth;

        if (scrollWidth > clientWidth) {
          const currentScroll = scrollContainer.scrollLeft;
          const maxScroll = scrollWidth - clientWidth;

          if (currentScroll >= maxScroll) {
            // Reset to start with smooth transition
            scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            // Scroll by one card width
            scrollContainer.scrollTo({
              left: currentScroll + 280,
              behavior: 'smooth'
            });
          }
        }
      }
    };

    // Start auto-scrolling after 3 seconds
    const blocksScrollInterval = setInterval(scrollBlocks, 4000);
    const transactionsScrollInterval = setInterval(scrollTransactions, 3500);

    return () => {
      clearInterval(blocksScrollInterval);
      clearInterval(transactionsScrollInterval);
    };
  }, []);

  const formatTimeAgo = (timestamp: string) => {
    // Extract the number from "X secs ago"
    const seconds = parseInt(timestamp.split(' ')[0]);

    if (seconds < 60) {
      return `${seconds} secs ago`;
    } else if (seconds < 3600) {
      const minutes = Math.floor(seconds / 60);
      return `${minutes} min${minutes > 1 ? 's' : ''} ago`;
    } else if (seconds < 86400) {
      const hours = Math.floor(seconds / 3600);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      const days = Math.floor(seconds / 86400);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    }
  };

  const formatArtha = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(2)}M Artha`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(2)}K Artha`;
    } else {
      return `${value.toFixed(2)} Artha`;
    }
  };

  const formatGasFee = (gasUsed: number, gasPrice: number) => {
    const totalFee = gasUsed * gasPrice;
    return formatArtha(totalFee);
  };

  return (
    <div className="space-y-6">
      {/* Network Analytics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-card border rounded-lg p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Network Uptime</p>
              <p className="text-2xl font-bold text-primary">99.9%</p>
            </div>
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-card border rounded-lg p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Blocks</p>
              <p className="text-2xl font-bold text-primary">8,440,000</p>
            </div>
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Hash className="w-4 h-4 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-card border rounded-lg p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Transactions</p>
              <p className="text-2xl font-bold text-accent">15,000,000</p>
            </div>
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-accent" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-card border rounded-lg p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Gas Price</p>
              <p className="text-2xl font-bold text-success">0.05 Artha</p>
            </div>
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-success" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="space-y-6">
        {/* Blocks & Transactions */}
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

          {/* Mobile Layout - Simple Cards */}
          <div className="block lg:hidden space-y-4">
            {/* Mobile Blocks */}
            <div className="space-y-3">
              {blocks.slice(0, 6).map((block, index) => (
                <Link
                  key={`mobile-block-${block.height}-${index}`}
                  to={`/block/${block.height}`}
                  className="block bg-gradient-card border rounded-lg p-4 shadow-card hover:shadow-hover transition-smooth group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Hash className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">#{block.height.toLocaleString()}</h3>
                        <p className="text-xs text-muted-foreground">{formatTimeAgo(block.timestamp)}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground opacity-0 group-hover:opacity-100 transition-fast" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Transactions:</span>
                      <span className="font-medium ml-1">{block.transactions}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Gas Fee:</span>
                      <span className="font-medium ml-1 text-xs">{formatGasFee(block.gasUsed, block.gasPrice)}</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono truncate mt-2">
                    {block.proposer}
                  </div>
                </Link>
              ))}
            </div>

            {/* Mobile Transactions */}
            <div className="space-y-3">
              {transactions.slice(0, 6).map((txn, index) => (
                <Link
                  key={`mobile-txn-${txn.version}-${index}`}
                  to={`/txn/${txn.version}`}
                  className="block bg-gradient-card border rounded-lg p-4 shadow-card hover:shadow-hover transition-smooth group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-accent/10 rounded-lg">
                        <User className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">#{txn.version.toLocaleString()}</h3>
                        <p className="text-xs text-muted-foreground font-mono truncate">{txn.hash}</p>
                      </div>
                    </div>
                    <Badge
                      variant={txn.status === "success" ? "default" : "destructive"}
                      className={`${txn.status === "success" ? "status-success" : "status-error"} text-xs`}
                    >
                      {txn.status === "success" ? "✓" : "✗"}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <span className="font-medium ml-1 text-xs">{txn.type}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Value:</span>
                      <span className="font-medium ml-1 text-xs">{formatArtha(txn.value)}</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    Gas: {formatGasFee(txn.gasUsed, txn.gasPrice)}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Layout - Horizontal Scrollable */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6">
            {/* Latest Blocks - Horizontal Cards with Auto-scroll */}
            <div className="space-y-3">
              <div
                ref={blocksScrollRef}
                className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide scroll-smooth"
                style={{ scrollBehavior: 'smooth' }}
              >
                {blocks.slice(0, 4).map((block, index) => (
                  <Link
                    key={`${block.height}-${index}`}
                    to={`/block/${block.height}`}
                    className="min-w-[240px] sm:min-w-[280px] bg-gradient-card border rounded-xl p-4 shadow-card hover:shadow-hover transition-smooth group flex-shrink-0"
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
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Gas Fee</span>
                        <span className="font-medium text-xs">{formatGasFee(block.gasUsed, block.gasPrice)}</span>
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
                {blocks.slice(4, 11).map((block, index) => (
                  <Link
                    key={`${block.height}-${index + 4}`}
                    to={`/block/${block.height}`}
                    className="flex items-center justify-between p-3 bg-gradient-card rounded-lg hover:bg-muted/50 transition-fast group border w-full"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                        <Hash className="w-3 h-3 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm">#{block.height.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{block.transactions} txns</p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-muted-foreground">{formatTimeAgo(block.timestamp)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Latest Transactions - Horizontal Cards with Auto-scroll */}
            <div className="space-y-3">
              <div
                ref={transactionsScrollRef}
                className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide scroll-smooth"
                style={{ scrollBehavior: 'smooth' }}
              >
                {transactions.slice(0, 4).map((txn, index) => (
                  <Link
                    key={`${txn.version}-${index}`}
                    to={`/txn/${txn.version}`}
                    className="min-w-[240px] sm:min-w-[280px] bg-gradient-card border rounded-xl p-4 shadow-card hover:shadow-hover transition-smooth group flex-shrink-0"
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
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Value</span>
                        <span className="font-medium text-xs">{formatArtha(txn.value)}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Gas: {formatGasFee(txn.gasUsed, txn.gasPrice)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Additional transactions list */}
              <div className="space-y-2">
                {transactions.slice(4, 11).map((txn, index) => (
                  <Link
                    key={`${txn.version}-${index + 4}`}
                    to={`/txn/${txn.version}`}
                    className="flex items-center justify-between p-3 bg-gradient-card rounded-lg hover:bg-muted/50 transition-fast group border w-full"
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
                    <div className="flex items-center gap-2 flex-shrink-0">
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
      </div>
    </div>
  );
};

export default LiveFeed;