import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight, Search, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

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

  // Mock data generation
  useEffect(() => {
    const generateMockBlocks = (): Block[] => {
      return Array(20).fill(0).map((_, index) => ({
        height: Math.floor(Math.random() * 1000000) + 8440000 - index,
        hash: `0x${Math.random().toString(16).substring(2, 66)}`,
        timestamp: `${Math.floor(Math.random() * 300)} secs ago`,
        transactions: Math.floor(Math.random() * 100) + 10,
        proposer: `0x${Math.random().toString(16).substring(2, 66)}`,
        gasUsed: `${Math.floor(Math.random() * 50000) + 10000}`
      }));
    };

    setBlocks(generateMockBlocks());
  }, [currentPage]);

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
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
                  <Link 
                    to={`/block/${block.height}`}
                    className="hash-short text-primary hover:underline font-mono"
                  >
                    {block.hash.substring(0, 10)}...{block.hash.substring(block.hash.length - 8)}
                  </Link>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Transactions:</span>
                  <span className="font-medium">{block.transactions.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gas Used:</span>
                  <span>{block.gasUsed}</span>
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
                      <Link 
                        to={`/block/${block.height}`}
                        className="hash-short text-primary hover:underline"
                      >
                        {block.hash.substring(0, 10)}...{block.hash.substring(block.hash.length - 8)}
                      </Link>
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
                    <td className="text-right">{block.gasUsed}</td>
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
    </div>
  );
};

export default Blocks;