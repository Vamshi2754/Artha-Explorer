import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

interface Transaction {
  version: number;
  hash: string;
  status: "success" | "failed";
  block: number;
  timestamp: string;
  sender: string;
  function: string;
  gasUsed: number;
}

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API call
    const fetchTransactions = () => {
      setLoading(true);
      
      // Generate mock transaction data
      const mockTransactions: Transaction[] = Array(20).fill(0).map((_, index) => ({
        version: 15200000 + (currentPage - 1) * 20 + index,
        hash: `0x${Math.random().toString(16).substring(2, 18)}abcdef${Math.random().toString(16).substring(2, 10)}`,
        status: Math.random() > 0.05 ? "success" : "failed",
        block: 8442000 + Math.floor(Math.random() * 1000),
        timestamp: `${Math.floor(Math.random() * 120)} seconds ago`,
        sender: `0x${Math.random().toString(16).substring(2, 42)}`,
        function: Math.random() > 0.5 ? "0x1::arthachain_account::transfer" : "0x1::coin::register",
        gasUsed: Math.floor(Math.random() * 2000) + 500
      }));

      setTimeout(() => {
        setTransactions(mockTransactions);
        setLoading(false);
      }, 500);
    };

    fetchTransactions();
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
        <h1 className="text-3xl font-bold mb-2">Transactions</h1>
        <p className="text-muted-foreground">
          Latest transactions on the Arthachain network
        </p>
      </div>

      <Card className="bg-gradient-card border-0 shadow-card">
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
              <p className="text-muted-foreground mt-4">Loading transactions...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Version</th>
                    <th>Txn Hash</th>
                    <th>Status</th>
                    <th>Block</th>
                    <th>Timestamp</th>
                    <th>Sender</th>
                    <th>Function</th>
                    <th>Gas Used</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((txn) => (
                    <tr key={txn.version}>
                      <td>
                        <Link 
                          to={`/txn/${txn.version}`}
                          className="text-primary hover:text-primary/80 font-medium"
                        >
                          {txn.version.toLocaleString()}
                        </Link>
                      </td>
                      <td>
                        <Link 
                          to={`/txn/${txn.hash}`}
                          className="hash-short text-primary hover:text-primary/80"
                        >
                          {formatHash(txn.hash)}
                        </Link>
                      </td>
                      <td>
                        <Badge 
                          variant={txn.status === "success" ? "default" : "destructive"}
                          className={txn.status === "success" ? "status-success" : "status-error"}
                        >
                          {txn.status === "success" ? "✓ Success" : "✗ Failed"}
                        </Badge>
                      </td>
                      <td>
                        <Link 
                          to={`/block/${txn.block}`}
                          className="text-primary hover:text-primary/80"
                        >
                          {txn.block.toLocaleString()}
                        </Link>
                      </td>
                      <td className="text-muted-foreground">{txn.timestamp}</td>
                      <td>
                        <Link 
                          to={`/account/${txn.sender}`}
                          className="hash-short text-primary hover:text-primary/80"
                        >
                          {formatAddress(txn.sender)}
                        </Link>
                      </td>
                      <td className="font-mono text-xs max-w-48 truncate">
                        {txn.function}
                      </td>
                      <td>{txn.gasUsed.toLocaleString()}</td>
                      <td>
                        <Link to={`/txn/${txn.version}`}>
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
          Showing {(currentPage - 1) * 20 + 1} to {currentPage * 20} of many transactions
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

export default Transactions;