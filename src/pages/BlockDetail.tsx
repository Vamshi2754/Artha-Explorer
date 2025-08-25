import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Hash,
  Clock,
  User,
  TrendingUp,
  FileText,
  Shield,
  Activity,
  ExternalLink,
  Copy,
  CheckCircle,
  XCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Notification } from "@/components/ui/notification";
import { copyToClipboard } from "@/lib/utils";

interface Transaction {
  hash: string;
  version: number;
  sender: string;
  receiver: string;
  amount: number;
  gas: number;
  gasPrice: number;
  status: "success" | "failed";
  timestamp: number;
  type: "UserTransaction" | "StateCheckpoint" | "ContractCall";
  contractAddress?: string;
  method?: string;
  events?: Event[];
}

interface Event {
  type: string;
  data: Record<string, any>;
  timestamp: number;
}

interface Block {
  height: number;
  hash: string;
  timestamp: number;
  transactions: Transaction[];
  validator: string;
  gasUsed: number;
  gasLimit: number;
  size: number;
  parentHash: string;
  stateRoot: string;
  transactionsRoot: string;
}

const BlockDetail = () => {
  const { blockHeight } = useParams();
  const [block, setBlock] = useState<Block | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockBlock: Block = {
        height: parseInt(blockHeight || "0"),
        hash: "0x3f321ede8b4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0",
        timestamp: Date.now() - 24000,
        validator: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
        gasUsed: 2100000,
        gasLimit: 30000000,
        size: 2048,
        parentHash: "0x2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b",
        stateRoot: "0x4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c",
        transactionsRoot: "0x5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e",
        transactions: Array.from({ length: 25 }, (_, i) => ({
          hash: `0x${Math.random().toString(16).substring(2, 66)}`,
          version: 15029449 + i,
          sender: `0x${Math.random().toString(16).substring(2, 42)}`,
          receiver: `0x${Math.random().toString(16).substring(2, 42)}`,
          amount: Math.random() * 1000,
          gas: Math.floor(Math.random() * 100000) + 21000,
          gasPrice: Math.floor(Math.random() * 100) + 1,
          status: Math.random() > 0.1 ? "success" : "failed" as "success" | "failed",
          timestamp: Date.now() - Math.random() * 60000,
          type: Math.random() > 0.7 ? "ContractCall" : "UserTransaction" as "UserTransaction" | "ContractCall",
          contractAddress: Math.random() > 0.7 ? `0x${Math.random().toString(16).substring(2, 42)}` : undefined,
          method: Math.random() > 0.7 ? "transfer" : undefined,
          events: Math.random() > 0.8 ? [
            {
              type: "Transfer",
              data: { from: "0x123...", to: "0x456...", amount: "1000" },
              timestamp: Date.now()
            }
          ] : []
        }))
      };
      setBlock(mockBlock);
      setLoading(false);
    }, 1000);
  }, [blockHeight]);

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

  const formatHash = (hash: string) => `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;
  const formatTime = (timestamp: number) => new Date(timestamp).toLocaleString();

  const formatArtha = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(2)}M Artha`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(2)}K Artha`;
    } else {
      return `${value.toFixed(2)} Artha`;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!block) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Block Not Found</h1>
          <p className="text-muted-foreground">The requested block could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 max-w-7xl">
      {showNotification && (
        <Notification
          message={notificationMessage}
          isVisible={showNotification}
          onClose={() => setShowNotification(false)}
          type="success"
        />
      )}
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Link to="/blocks">
          <Button variant="ghost" size="sm" className="w-fit">
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Back to Blocks</span>
            <span className="sm:hidden">Back</span>
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-xl sm:text-2xl font-bold break-words">Block #{block.height.toLocaleString()}</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Block Details</p>
        </div>
      </div>

      {/* Block Overview */}
      <Card className="mb-4 sm:mb-6">
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Hash className="w-4 h-4 sm:w-5 sm:h-5" />
            Block Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 sm:p-6">
          <div className="space-y-4">
            {/* Basic Information */}
            <div>
              <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 text-primary">Basic Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                <Card className="p-2 sm:p-3 bg-muted/30 border-l-4 border-l-primary">
                  <div className="space-y-1 sm:space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Block Hash</label>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <code className="text-xs font-mono bg-background/50 px-1.5 sm:px-2 py-1 sm:py-1.5 rounded flex-1 break-all">
                        {formatHash(block.hash)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(block.hash, "Block Hash")}
                        className="hover:bg-background/50 h-5 w-5 sm:h-6 sm:w-6 p-0 flex-shrink-0"
                      >
                        {copied === block.hash ? (
                          <CheckCircle className="w-3 h-3 text-green-500" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-3 bg-muted/30 border-l-4 border-l-blue-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      Timestamp
                    </label>
                    <div className="text-sm font-medium text-blue-600">
                      {formatTime(block.timestamp)}
                    </div>
                  </div>
                </Card>

                <Card className="p-3 bg-muted/30 border-l-4 border-l-purple-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                      <User className="w-3 h-3" />
                      Validator
                    </label>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono bg-background/50 px-2 py-1.5 rounded flex-1">
                        {formatAddress(block.validator)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(block.validator, "Validator Address")}
                        className="hover:bg-background/50 h-6 w-6 p-0"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Block Statistics */}
            <div>
              <h3 className="text-base font-semibold mb-3 text-primary">Block Statistics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <Card className="p-3 bg-muted/30 border-l-4 border-l-green-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                      <TrendingUp className="w-3 h-3" />
                      Transactions
                    </label>
                    <div className="text-lg font-bold text-green-600">
                      {block.transactions.length} transactions
                    </div>
                  </div>
                </Card>

                <Card className="p-3 bg-muted/30 border-l-4 border-l-yellow-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Gas Usage</label>
                    <div className="text-sm font-semibold text-yellow-600">
                      {formatArtha(block.gasUsed)} / {formatArtha(block.gasLimit)}
                    </div>
                  </div>
                </Card>

                <Card className="p-3 bg-muted/30 border-l-4 border-l-orange-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Block Size</label>
                    <div className="text-sm font-semibold text-orange-600">
                      {block.size} bytes
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Block Hashes */}
            <div>
              <h3 className="text-base font-semibold mb-3 text-primary">Block Hashes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Card className="p-3 bg-muted/30 border-l-4 border-l-indigo-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Parent Hash</label>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono bg-background/50 px-2 py-1.5 rounded flex-1">
                        {formatHash(block.parentHash)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(block.parentHash, "Parent Hash")}
                        className="hover:bg-background/50 h-6 w-6 p-0"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-3 bg-muted/30 border-l-4 border-l-teal-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">State Root</label>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono bg-background/50 px-2 py-1.5 rounded flex-1">
                        {formatHash(block.stateRoot)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(block.stateRoot, "State Root")}
                        className="hover:bg-background/50 h-6 w-6 p-0"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2">
          <TabsTrigger value="transactions" className="text-xs sm:text-sm">Transactions ({block.transactions.length})</TabsTrigger>
          <TabsTrigger value="contracts" className="text-xs sm:text-sm">Contracts</TabsTrigger>
          <TabsTrigger value="audit" className="text-xs sm:text-sm">Audit</TabsTrigger>
          <TabsTrigger value="events" className="text-xs sm:text-sm">Events</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Block Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {block.transactions.map((txn, index) => (
                  <div key={txn.hash} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                          <FileText className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <Link
                            to={`/txn/${txn.version}`}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            #{txn.version.toLocaleString()}
                          </Link>
                          <p className="text-sm text-muted-foreground font-mono">
                            {formatHash(txn.hash)}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={txn.status === "success" ? "default" : "destructive"}
                        className={txn.status === "success" ? "status-success" : "status-error"}
                      >
                        {txn.status === "success" ? "✓ Success" : "✗ Failed"}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">From:</span>
                        <p className="font-mono">{formatAddress(txn.sender)}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">To:</span>
                        <p className="font-mono">{formatAddress(txn.receiver)}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Amount:</span>
                        <p>{txn.amount.toFixed(4)} ARTHA</p>
                      </div>
                    </div>

                    {txn.type === "ContractCall" && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="flex items-center gap-2 text-sm">
                          <Activity className="w-4 h-4" />
                          <span className="text-muted-foreground">Contract Call:</span>
                          <code className="bg-muted px-2 py-1 rounded">
                            {txn.method || "unknown"}
                          </code>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Contract Interactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {block.transactions
                  .filter(txn => txn.type === "ContractCall")
                  .map((txn, index) => (
                    <div key={txn.hash} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-accent/10 rounded flex items-center justify-center">
                            <Activity className="w-4 h-4 text-accent" />
                          </div>
                          <div>
                            <Link
                              to={`/txn/${txn.version}`}
                              className="font-medium hover:text-primary transition-colors"
                            >
                              Contract Call #{txn.version}
                            </Link>
                            <p className="text-sm text-muted-foreground">
                              Method: {txn.method || "unknown"}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline">{txn.status}</Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Contract:</span>
                          <p className="font-mono">{formatAddress(txn.contractAddress || "")}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Gas Used:</span>
                          <p>{txn.gas.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security Audit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-success mb-2">✓</div>
                    <div className="text-sm font-medium">Block Valid</div>
                    <div className="text-xs text-muted-foreground">No security issues detected</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-success mb-2">✓</div>
                    <div className="text-sm font-medium">Transactions Verified</div>
                    <div className="text-xs text-muted-foreground">All signatures valid</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-success mb-2">✓</div>
                    <div className="text-sm font-medium">State Consistent</div>
                    <div className="text-xs text-muted-foreground">State root verified</div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Block Verification Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Parent Hash:</span>
                      <code className="font-mono">{formatHash(block.parentHash)}</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">State Root:</span>
                      <code className="font-mono">{formatHash(block.stateRoot)}</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Transactions Root:</span>
                      <code className="font-mono">{formatHash(block.transactionsRoot)}</code>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Block Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {block.transactions
                  .filter(txn => txn.events && txn.events.length > 0)
                  .flatMap(txn => txn.events || [])
                  .map((event, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-warning/10 rounded flex items-center justify-center">
                            <Activity className="w-4 h-4 text-warning" />
                          </div>
                          <div>
                            <div className="font-medium">{event.type}</div>
                            <div className="text-sm text-muted-foreground">
                              {formatTime(event.timestamp)}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="text-sm">
                        <span className="text-muted-foreground">Event Data:</span>
                        <pre className="mt-2 bg-muted p-3 rounded text-xs overflow-x-auto">
                          {JSON.stringify(event.data, null, 2)}
                        </pre>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      {showNotification && (
        <Notification
          variant="success"
          title="Copied!"
          description={notificationMessage}
        />
      )}
    </div>
  );
};

export default BlockDetail;
