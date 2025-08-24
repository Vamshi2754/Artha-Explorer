import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight, Search, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

interface Transaction {
  version: number;
  hash: string;
  status: "success" | "failed";
  block: number;
  timestamp: string;
  sender: string;
  function: string;
  gasUsed: string;
}

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data generation
  useEffect(() => {
    const generateMockTransactions = (): Transaction[] => {
      return Array(20).fill(0).map((_, index) => ({
        version: Math.floor(Math.random() * 10000000) + 15000000 - index * 100,
        hash: `0x${Math.random().toString(16).substring(2, 66)}`,
        status: Math.random() > 0.1 ? "success" : "failed" as "success" | "failed",
        block: Math.floor(Math.random() * 1000000) + 8440000,
        timestamp: `${Math.floor(Math.random() * 300)} secs ago`,
        sender: `0x${Math.random().toString(16).substring(2, 66)}`,
        function: [
          "0x1::arthachain_account::transfer",
          "0x1::coin::transfer",
          "0x1::managed_coin::mint",
          "0x1::arthachain_coin::transfer"
        ][Math.floor(Math.random() * 4)],
        gasUsed: `${Math.floor(Math.random() * 5000) + 500}`
      }));
    };

    setTransactions(generateMockTransactions());
  }, [currentPage]);

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">Transactions</h1>
        
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search by transaction hash or address..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="sm:w-auto">Filter</Button>
        </div>
      </div>

      {/* Mobile Cards View */}
      <div className="block md:hidden space-y-4 mb-8">
        {transactions.map((txn, index) => (
          <Card key={index} className="bg-gradient-card border shadow-card">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <Link 
                  to={`/txn/${txn.version}`}
                  className="text-primary hover:underline font-mono font-bold"
                >
                  #{txn.version.toLocaleString()}
                </Link>
                <Badge 
                  variant={txn.status === "success" ? "default" : "destructive"}
                  className={txn.status === "success" ? "status-success" : "status-error"}
                >
                  {txn.status === "success" ? "✓" : "✗"}
                </Badge>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hash:</span>
                  <Link 
                    to={`/txn/${txn.version}`}
                    className="hash-short text-primary hover:underline font-mono"
                  >
                    {txn.hash.substring(0, 10)}...{txn.hash.substring(txn.hash.length - 8)}
                  </Link>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Block:</span>
                  <Link 
                    to={`/block/${txn.block}`}
                    className="text-primary hover:underline"
                  >
                    {txn.block.toLocaleString()}
                  </Link>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time:</span>
                  <span>{txn.timestamp}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gas:</span>
                  <span>{txn.gasUsed}</span>
                </div>
                
                <div className="pt-2 border-t">
                  <div className="text-xs text-muted-foreground mb-1">From:</div>
                  <Link 
                    to={`/account/${txn.sender}`}
                    className="hash-short text-primary hover:underline font-mono text-xs"
                  >
                    {txn.sender.substring(0, 20)}...{txn.sender.substring(txn.sender.length - 10)}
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
          <CardTitle>All Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="min-w-[120px]">Version</th>
                  <th className="min-w-[140px]">Txn Hash</th>
                  <th className="min-w-[100px]">Status</th>
                  <th className="min-w-[100px]">Block</th>
                  <th className="min-w-[120px]">Timestamp</th>
                  <th className="min-w-[140px]">Sender</th>
                  <th className="min-w-[200px]">Function</th>
                  <th className="min-w-[100px]">Gas Used</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn, index) => (
                  <tr key={index}>
                    <td>
                      <Link 
                        to={`/txn/${txn.version}`}
                        className="text-primary hover:underline font-mono"
                      >
                        {txn.version.toLocaleString()}
                      </Link>
                    </td>
                    <td>
                      <Link 
                        to={`/txn/${txn.version}`}
                        className="hash-short text-primary hover:underline"
                      >
                        {txn.hash.substring(0, 10)}...{txn.hash.substring(txn.hash.length - 8)}
                      </Link>
                    </td>
                    <td>
                      <Badge 
                        variant={txn.status === "success" ? "default" : "destructive"}
                        className={txn.status === "success" ? "status-success" : "status-error"}
                      >
                        {txn.status === "success" ? "Success" : "Failed"}
                      </Badge>
                    </td>
                    <td>
                      <Link 
                        to={`/block/${txn.block}`}
                        className="text-primary hover:underline"
                      >
                        {txn.block.toLocaleString()}
                      </Link>
                    </td>
                    <td className="text-muted-foreground">{txn.timestamp}</td>
                    <td>
                      <Link 
                        to={`/account/${txn.sender}`}
                        className="hash-short text-primary hover:underline"
                      >
                        {txn.sender.substring(0, 8)}...{txn.sender.substring(txn.sender.length - 6)}
                      </Link>
                    </td>
                    <td className="font-mono text-sm">{txn.function}</td>
                    <td className="text-right">{txn.gasUsed}</td>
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

export default Transactions;