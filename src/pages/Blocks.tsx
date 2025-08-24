import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

interface Block {
  height: number;
  hash: string;
  timestamp: string;
  transactions: number;
  proposer: string;
  gasUsed: number;
}

const Blocks = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API call
    const fetchBlocks = () => {
      setLoading(true);
      
      // Generate mock block data
      const mockBlocks: Block[] = Array(20).fill(0).map((_, index) => ({
        height: 8442000 - (currentPage - 1) * 20 - index,
        hash: `0x${Math.random().toString(16).substring(2, 18)}abcdef${Math.random().toString(16).substring(2, 10)}`,
        timestamp: `${Math.floor(Math.random() * 300)} seconds ago`,
        transactions: Math.floor(Math.random() * 100) + 20,
        proposer: `0x${Math.random().toString(16).substring(2, 42)}`,
        gasUsed: Math.floor(Math.random() * 50000) + 10000
      }));

      setTimeout(() => {
        setBlocks(mockBlocks);
        setLoading(false);
      }, 500);
    };

    fetchBlocks();
  }, [currentPage]);

  const formatHash = (hash: string) => {
    return `${hash.substring(0, 10)}...${hash.substring(hash.length - 8)}`;
  };

  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Blocks</h1>
        <p className="text-muted-foreground">
          Latest blocks on the Arthachain network
        </p>
      </div>

      <Card className="bg-gradient-card border-0 shadow-card">
        <CardHeader>
          <CardTitle>Block History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
              <p className="text-muted-foreground mt-4">Loading blocks...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Height</th>
                    <th>Block Hash</th>
                    <th>Timestamp</th>
                    <th>Transactions</th>
                    <th>Proposer</th>
                    <th>Gas Used</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {blocks.map((block) => (
                    <tr key={block.height}>
                      <td>
                        <Link 
                          to={`/block/${block.height}`}
                          className="text-primary hover:text-primary/80 font-medium"
                        >
                          {block.height.toLocaleString()}
                        </Link>
                      </td>
                      <td>
                        <Link 
                          to={`/block/${block.hash}`}
                          className="hash-short text-primary hover:text-primary/80"
                        >
                          {formatHash(block.hash)}
                        </Link>
                      </td>
                      <td className="text-muted-foreground">{block.timestamp}</td>
                      <td className="font-medium">{block.transactions}</td>
                      <td>
                        <Link 
                          to={`/account/${block.proposer}`}
                          className="hash-short text-primary hover:text-primary/80"
                        >
                          {formatAddress(block.proposer)}
                        </Link>
                      </td>
                      <td>{block.gasUsed.toLocaleString()}</td>
                      <td>
                        <Link to={`/block/${block.height}`}>
                          <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-sm text-muted-foreground">
          Showing {(currentPage - 1) * 20 + 1} to {currentPage * 20} of many blocks
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          <span className="text-sm px-3 py-1 bg-muted rounded">
            Page {currentPage}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Blocks;