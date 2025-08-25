import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight, Search, ExternalLink, Copy, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Notification } from "@/components/ui/notification";
import { copyToClipboard } from "@/lib/utils";

interface Block {
  height: number;
  hash: string;
  timestamp: string;
  transactions: number;
  proposer: string;
  gasUsed: string;
}

const Blocks = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [copied, setCopied] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  const handleCopy = async (text: string, label: string) => {
    try {
      await copyToClipboard(text);
      setCopied(text);
      setNotificationMessage(`${label} copied to clipboard!`);
      setShowNotification(true);
      setTimeout(() => {
        setShowNotification(false);
        setCopied(null);
      }, 3000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      setNotificationMessage('Failed to copy to clipboard');
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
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

  const formatTime = (seconds: number) => {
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

  // Mock data generation
  useEffect(() => {
    const generateMockBlocks = (): Block[] => {
      return Array(20).fill(0).map((_, index) => ({
        height: Math.floor(Math.random() * 1000000) + 8440000 - index,
        hash: `0x${Math.random().toString(16).substring(2, 66)}`,
        timestamp: formatTime(Math.floor(Math.random() * 86400)), // Random time up to 24 hours
        transactions: Math.floor(Math.random() * 100) + 10,
        proposer: `0x${Math.random().toString(16).substring(2, 66)}`,
        gasUsed: `${Math.floor(Math.random() * 50000) + 10000}`
      }));
    };

    setBlocks(generateMockBlocks());
  }, [currentPage]);

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      {showNotification && (
        <Notification
          message={notificationMessage}
          isVisible={showNotification}
          onClose={() => setShowNotification(false)}
          type="success"
        />
      )}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">Blocks</h1>

        {/* Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search by block height or hash..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="sm:w-auto">Filter</Button>
        </div>
      </div>

      {/* Mobile Cards View */}
      <div className="block md:hidden space-y-4 mb-8">
        {blocks.map((block, index) => (
          <Card key={index} className="bg-gradient-card border shadow-card">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <Link
                  to={`/block/${block.height}`}
                  className="text-primary hover:underline font-mono font-bold text-lg"
                >
                  #{block.height.toLocaleString()}
                </Link>
                <span className="text-sm text-muted-foreground">{block.timestamp}</span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hash:</span>
                  <div className="flex items-center gap-1">
                    <Link
                      to={`/block/${block.height}`}
                      className="hash-short text-primary hover:underline font-mono"
                    >
                      {block.hash.substring(0, 10)}...{block.hash.substring(block.hash.length - 8)}
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(block.hash, "Block Hash")}
                      className="hover:bg-background/50 h-4 w-4 p-0 flex-shrink-0"
                    >
                      {copied === block.hash ? (
                        <CheckCircle className="w-3 h-3 text-green-500" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Transactions:</span>
                  <span className="font-medium">{block.transactions.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gas Used:</span>
                  <span>{formatArtha(parseInt(block.gasUsed))}</span>
                </div>

                <div className="pt-2 border-t">
                  <div className="text-xs text-muted-foreground mb-1">Proposer:</div>
                  <Link
                    to={`/account/${block.proposer}`}
                    className="hash-short text-primary hover:underline font-mono text-xs"
                  >
                    {block.proposer.substring(0, 20)}...{block.proposer.substring(block.proposer.length - 10)}
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop Table View */}
      <Card className="hidden md:block bg-gradient-card border-0 shadow-card">
        <CardHeader>
          <CardTitle>All Blocks</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="min-w-[120px]">Height</th>
                  <th className="min-w-[140px]">Block Hash</th>
                  <th className="min-w-[120px]">Timestamp</th>
                  <th className="min-w-[100px]">Transactions</th>
                  <th className="min-w-[140px]">Proposer</th>
                  <th className="min-w-[100px]">Gas Used</th>
                </tr>
              </thead>
              <tbody>
                {blocks.map((block, index) => (
                  <tr key={index}>
                    <td>
                      <Link
                        to={`/block/${block.height}`}
                        className="text-primary hover:underline font-mono font-medium"
                      >
                        {block.height.toLocaleString()}
                      </Link>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <Link
                          to={`/block/${block.height}`}
                          className="hash-short text-primary hover:underline"
                        >
                          {block.hash.substring(0, 10)}...{block.hash.substring(block.hash.length - 8)}
                        </Link>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(block.hash, "Block Hash")}
                          className="hover:bg-background/50 h-4 w-4 p-0 flex-shrink-0"
                        >
                          {copied === block.hash ? (
                            <CheckCircle className="w-3 h-3 text-green-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
                    </td>
                    <td className="text-muted-foreground">{block.timestamp}</td>
                    <td className="text-center">{block.transactions.toLocaleString()}</td>
                    <td>
                      <Link
                        to={`/account/${block.proposer}`}
                        className="hash-short text-primary hover:underline"
                      >
                        {block.proposer.substring(0, 8)}...{block.proposer.substring(block.proposer.length - 6)}
                      </Link>
                    </td>
                    <td className="text-center">{formatArtha(parseInt(block.gasUsed))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6 md:mt-8">
        <Button
          variant="outline"
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          disabled={currentPage === 1}
          className="w-full sm:w-auto"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>

        <span className="text-muted-foreground text-sm">
          Page {currentPage}
        </span>

        <Button
          variant="outline"
          onClick={() => setCurrentPage(prev => prev + 1)}
          className="w-full sm:w-auto"
        >
          Next
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {showNotification && (
        <Notification
          message={notificationMessage}
          isVisible={showNotification}
          onClose={() => setShowNotification(false)}
          type="success"
        />
      )}
    </div>
  );
};

export default Blocks;