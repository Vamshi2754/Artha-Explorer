import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { formatTimeDetailed, formatAddress, formatHash, formatArtha, copyToClipboard } from "@/lib/utils";
import { Notification } from "@/components/ui/notification";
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
  XCircle,
  Coins,
  Zap,
  Database,
  Code,
  AlertTriangle,
  Info,
  Upload,
  Settings,
  TestTube
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Event {
  type: string;
  data: Record<string, any>;
  timestamp: number;
  contractAddress?: string;
}

interface ContractVerification {
  isVerified: boolean;
  compilerVersion?: string;
  license?: string;
  sourceCode?: string;
  optimization?: boolean;
  runs?: number;
  constructorArguments?: string;
}

interface InnerTransaction {
  hash: string;
  type: "ContractCall" | "Transfer" | "Deploy";
  from: string;
  to: string;
  value: number;
  gas: number;
  method?: string;
  status: "success" | "failed";
  events?: Event[];
}

interface Transaction {
  hash: string;
  version: number;
  sender: string;
  receiver: string;
  amount: number;
  gas: number;
  gasPrice: number;
  gasUsed: number;
  status: "success" | "failed";
  timestamp: number;
  blockHeight: number;
  blockHash: string;
  type: "UserTransaction" | "StateCheckpoint" | "ContractCall";
  contractAddress?: string;
  method?: string;
  inputData?: string;
  events?: Event[];
  innerTransactions?: InnerTransaction[];
  nonce: number;
  signature?: string;
  fee: number;
  contractVerification?: ContractVerification;
  bytecode?: string;
  decompiledCode?: string;
}

const TransactionDetail = () => {
  const { version } = useParams();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [showVerificationDialog, setShowVerificationDialog] = useState(false);
  const [showDecompileDialog, setShowDecompileDialog] = useState(false);
  const [decompiledSourceCode, setDecompiledSourceCode] = useState("");
  const [verificationForm, setVerificationForm] = useState({
    compilerVersion: "0.8.19",
    license: "MIT",
    sourceCode: "",
    optimization: false,
    runs: 200,
    constructorArguments: ""
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockTransaction: Transaction = {
        hash: "0xa624642b83735c8b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0",
        version: parseInt(version || "0"),
        sender: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
        receiver: "0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c",
        amount: 125.5,
        gas: 21000,
        gasPrice: 100,
        gasUsed: 21000,
        status: "success",
        timestamp: Date.now() - 30000,
        blockHeight: 8442157,
        blockHash: "0x3f321ede8b4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0",
        type: "ContractCall",
        contractAddress: "0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
        method: "transfer",
        inputData: "0xa9059cbb0000000000000000000000002b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c0000000000000000000000000000000000000000000000000000000000000007d",
        nonce: 42,
        signature: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
        fee: 2.1,
        contractVerification: {
          isVerified: false // Set to false to show unverified contract features
        },
        bytecode: "0x608060405234801561000f575f80fd5b5060043610610034575f3560e01c80638aaa8f3b14610038578063b5f8558c1461004d575b5f80fd5b61004b610046366004610237565b610067565b005b6100555f5481565b60405190815260200160405180910390f35b6001546001600160a01b0316331461009257604051630bf9dbd160e01b815260040160405180910390fd5b865f5b818110156101e3578989828181106100af576100af6102f256565b90506020020160208101906100c49190610306565b6001600160a01b03166323b872dd8989848181106100e4576100e46102f256565b90506020020160208101906100f99190610306565b888885818110610106576101066102f256565b90506020020160208101906101209190610306565b878786818110610132576101326102f256565b6040517fffffffff0000000000000000000000000000000000000000000000000000000060e088901b1681526001600160a01b039586166004820152949093166024850152506020909102013560448201526064016020604051808303815f875af11580156101a3573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906101c79190610333565b505f805490806101d683610352565b9091555050600101610095565b50505050505050505050565b5f8083601f8401126101ff575f80fd5b50813567ffffffffffffffff811115610216575f80fd5b6020830191508360208260051b8501011115610230575f80fd5b9250929050565b5f805f805f805f806080898b03121561024e575f80fd5b883567ffffffffffffffff80821115610265575f80fd5b6102718c838d016101ef565b909a50985060208b0135915080821115610289575f80fd5b6102958c838d016101ef565b909850965060408b01359150808211156102ad575f80fd5b6102b98c838d016101ef565b909650945060608b01359150808211156102d1575f80fd5b506102de8b828c016101ef565b999c989b5096995094979396929594505050565b634e487b7160e01b5f52603260045260245ffd5b5f60208284031215610316575f80fd5b81356001600160a01b038116811461032c575f80fd5b9392505050565b5f60208284031215610343575f80fd5b8151801515811461032c575f80fd5b5f6001820161036f57634e487b7160e01b5f52601160045260245ffd5b506001019056fea164736f6c6343000817000a",
        decompiledCode: `# Palkeoramix decompiler.

def _fallback(): # not payable, default function
    revert

def transfer(address _to, uint256 _value): # not payable
    require _value <= balance[caller]
    balance[caller] -= _value
    balance[_to] += _value
    log Transfer(
          address from=caller,
          address to=_to,
          uint256 value=_value
        )
    return 1

def balance(address _owner): # view
    return balance[_owner]`,
        events: [
          {
            type: "Transfer",
            data: {
              from: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
              to: "0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c",
              amount: "125500000000000000000"
            },
            timestamp: Date.now() - 30000,
            contractAddress: "0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d"
          }
        ],
        innerTransactions: [
          {
            hash: "0xinner1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
            type: "Transfer",
            from: "0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
            to: "0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c",
            value: 125.5,
            gas: 5000,
            status: "success",
            events: [
              {
                type: "Transfer",
                data: { amount: "125500000000000000000" },
                timestamp: Date.now() - 30000
              }
            ]
          }
        ]
      };
      setTransaction(mockTransaction);
      setLoading(false);
    }, 1000);
  }, [version]);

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

  const formatBytecode = (bytecode: string) => {
    // Remove 0x prefix if present and return as continuous string
    return bytecode.startsWith('0x') ? bytecode.slice(2) : bytecode;
  };

  const handleVerificationSubmit = () => {
    // Simulate verification process
    setTimeout(() => {
      if (transaction) {
        setTransaction({
          ...transaction,
          contractVerification: {
            isVerified: true,
            compilerVersion: verificationForm.compilerVersion,
            license: verificationForm.license,
            sourceCode: verificationForm.sourceCode,
            optimization: verificationForm.optimization,
            runs: verificationForm.runs,
            constructorArguments: verificationForm.constructorArguments
          }
        });
      }
      setShowVerificationDialog(false);
    }, 2000);
  };



  const handleDecompile = () => {
    // Simulate decompilation process
    setTimeout(() => {
      setDecompiledSourceCode(`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TokenContract {
    mapping(address => uint256) private _balances;
    
    function transfer(address to, uint256 amount) public returns (bool) {
        require(_balances[msg.sender] >= amount, "Insufficient balance");
        _balances[msg.sender] -= amount;
        _balances[to] += amount;
        emit Transfer(msg.sender, to, amount);
        return true;
    }
    
    function balance(address owner) public view returns (uint256) {
        return _balances[owner];
    }
    
    event Transfer(address indexed from, address indexed to, uint256 value);
}`);
      setShowDecompileDialog(false);
      // Don't verify immediately, just show decompiled code
    }, 2000);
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

  if (!transaction) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Transaction Not Found</h1>
          <p className="text-muted-foreground">The requested transaction could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 max-w-7xl">
      <Notification
        message={notificationMessage}
        isVisible={showNotification}
        onClose={() => setShowNotification(false)}
        type="success"
      />
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Link to="/transactions">
          <Button variant="ghost" size="sm" className="w-fit">
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Back to Transactions</span>
            <span className="sm:hidden">Back</span>
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-xl sm:text-2xl font-bold break-words">Transaction #{transaction.version.toLocaleString()}</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Transaction Details</p>
        </div>
      </div>

      {/* Transaction Overview */}
      <Card className="mb-3">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="w-4 h-4" />
            Transaction Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-2">
          <div className="space-y-3">
            {/* Basic Information */}
            <div>
              <h3 className="text-sm font-semibold mb-1 text-primary">Basic Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
                <Card className="p-2 bg-muted/30 border-l-4 border-l-primary">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Transaction Hash</label>
                    <div className="flex items-center gap-1">
                      <code className="text-xs font-mono bg-background/50 px-1 py-0.5 rounded flex-1 break-all">
                        {formatHash(transaction.hash)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(transaction.hash, "Transaction Hash")}
                        className="hover:bg-background/50 h-4 w-4 p-0 flex-shrink-0"
                      >
                        {copied === transaction.hash ? (
                          <CheckCircle className="w-3 h-3 text-green-500" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-2 bg-muted/30 border-l-4 border-l-green-500">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</label>
                    <div>
                      <Badge
                        variant={transaction.status === "success" ? "default" : "destructive"}
                        className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium ${transaction.status === "success"
                          ? "bg-green-100 text-green-800 border-green-200"
                          : "bg-red-100 text-red-800 border-red-200"
                          }`}
                      >
                        {transaction.status === "success" ? "✓ Success" : "✗ Failed"}
                      </Badge>
                    </div>
                  </div>
                </Card>

                <Card className="p-2 bg-muted/30 border-l-4 border-l-blue-500">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Block</label>
                    <div>
                      <Link
                        to={`/block/${transaction.blockHeight}`}
                        className="text-blue-600 hover:text-blue-800 font-medium text-xs sm:text-sm break-words"
                      >
                        #{transaction.blockHeight.toLocaleString()}
                      </Link>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Addresses */}
            <div>
              <h3 className="text-sm font-semibold mb-1 text-primary">Addresses</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                <Card className="p-2 bg-muted/30 border-l-4 border-l-purple-500">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1 sm:gap-2">
                      <User className="w-3 h-3" />
                      From Address
                    </label>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <code className="text-xs font-mono bg-background/50 px-1.5 sm:px-2 py-1 sm:py-1.5 rounded flex-1 break-all">
                        {formatAddress(transaction.sender)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(transaction.sender, "From Address")}
                        className="hover:bg-background/50 h-5 w-5 sm:h-6 sm:w-6 p-0 flex-shrink-0"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-2 bg-muted/30 border-l-4 border-l-orange-500">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1 sm:gap-2">
                      <User className="w-3 h-3" />
                      To Address
                    </label>
                    <div className="flex items-center gap-1 sm:gap-2">
                      <code className="text-xs font-mono bg-background/50 px-1.5 sm:px-2 py-1 sm:py-1.5 rounded flex-1 break-all">
                        {formatAddress(transaction.receiver)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(transaction.receiver, "To Address")}
                        className="hover:bg-background/50 h-5 w-5 sm:h-6 sm:w-6 p-0 flex-shrink-0"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Financial Information */}
            <div>
              <h3 className="text-sm font-semibold mb-1 text-primary">Financial Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
                <Card className="p-2 bg-muted/30 border-l-4 border-l-green-600">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1 sm:gap-2">
                      <Coins className="w-3 h-3" />
                      Amount
                    </label>
                    <div className="text-sm sm:text-lg font-bold text-green-600 break-words">
                      {transaction.amount.toFixed(4)} ARTHA
                    </div>
                  </div>
                </Card>

                <Card className="p-2 bg-muted/30 border-l-4 border-l-yellow-500">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1 sm:gap-2">
                      <Zap className="w-3 h-3" />
                      Gas Used
                    </label>
                    <div className="text-xs sm:text-sm font-semibold text-yellow-600 break-words">
                      {formatArtha(transaction.gasUsed)}
                    </div>
                  </div>
                </Card>

                <Card className="p-2 bg-muted/30 border-l-4 border-l-red-500">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Fee</label>
                    <div className="text-xs sm:text-sm font-semibold text-red-600 break-words">
                      {formatArtha(transaction.fee)}
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Transaction Details */}
            <div>
              <h3 className="text-base font-semibold mb-3 text-primary">Transaction Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <Card className="p-3 bg-muted/30 border-l-4 border-l-indigo-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Gas Price</label>
                    <div className="text-sm font-semibold text-indigo-600">
                      {transaction.gasPrice} gwei
                    </div>
                  </div>
                </Card>

                <Card className="p-3 bg-muted/30 border-l-4 border-l-teal-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      Timestamp
                    </label>
                    <div className="text-xs font-medium text-teal-600">
                      {formatTimeDetailed(transaction.timestamp)}
                    </div>
                  </div>
                </Card>

                <Card className="p-3 bg-muted/30 border-l-4 border-l-pink-500">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Nonce</label>
                    <div className="text-sm font-semibold text-pink-600">
                      {transaction.nonce}
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Contract Information */}
            {transaction.contractAddress && (
              <div>
                <h3 className="text-sm font-semibold mb-1 text-primary">Contract Information</h3>
                <Card className="p-2 bg-muted/30 border-l-4 border-l-cyan-500">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                      <Code className="w-3 h-3" />
                      Contract Address
                    </label>
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono bg-background/50 px-2 py-1.5 rounded flex-1">
                        {formatAddress(transaction.contractAddress)}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(transaction.contractAddress!, "Contract Address")}
                        className="hover:bg-background/50 h-6 w-6 p-0"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 gap-1 sm:gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          <TabsTrigger
            value="overview"
            className="text-xs sm:text-sm data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=inactive]:text-slate-600 data-[state=inactive]:hover:bg-slate-200 dark:data-[state=active]:bg-slate-600 dark:data-[state=inactive]:text-slate-300 dark:data-[state=inactive]:hover:bg-slate-700 transition-all duration-200"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="contract"
            className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=inactive]:text-slate-600 data-[state=inactive]:hover:bg-slate-200 dark:data-[state=active]:bg-slate-600 dark:data-[state=inactive]:text-slate-300 dark:data-[state=inactive]:hover:bg-slate-700 transition-all duration-200"
          >
            Contract
            {transaction.contractVerification?.isVerified && (
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
            )}
          </TabsTrigger>
          <TabsTrigger
            value="decompiled"
            className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=inactive]:text-slate-600 data-[state=inactive]:hover:bg-slate-200 dark:data-[state=active]:bg-slate-600 dark:data-[state=inactive]:text-slate-300 dark:data-[state=inactive]:hover:bg-slate-700 transition-all duration-200"
          >
            Decompiled
            {decompiledSourceCode && (
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
            )}
          </TabsTrigger>
          <TabsTrigger
            value="audit"
            className="text-xs sm:text-sm data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=inactive]:text-slate-600 data-[state=inactive]:hover:bg-slate-200 dark:data-[state=active]:bg-slate-600 dark:data-[state=inactive]:text-slate-300 dark:data-[state=inactive]:hover:bg-slate-700 transition-all duration-200"
          >
            Audit
          </TabsTrigger>
          <TabsTrigger
            value="events"
            className="text-xs sm:text-sm data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=inactive]:text-slate-600 data-[state=inactive]:hover:bg-slate-200 dark:data-[state=active]:bg-slate-600 dark:data-[state=inactive]:text-slate-300 dark:data-[state=inactive]:hover:bg-slate-700 transition-all duration-200"
          >
            Events
          </TabsTrigger>
          <TabsTrigger
            value="inner"
            className="text-xs sm:text-sm data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=inactive]:text-slate-600 data-[state=inactive]:hover:bg-slate-200 dark:data-[state=active]:bg-slate-600 dark:data-[state=inactive]:text-slate-300 dark:data-[state=inactive]:hover:bg-slate-700 transition-all duration-200"
          >
            Inner Transactions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Transaction Details</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">Additional transaction information and data</p>
              </div>
            </div>

            <div className="space-y-4">
              {transaction.signature && (
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 block">Signature</label>
                  <div className="flex items-center gap-2">
                    <code className="text-sm bg-white dark:bg-slate-900 px-3 py-2 rounded-md break-all flex-1 border border-slate-200 dark:border-slate-600">
                      {transaction.signature}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(transaction.signature!, "Signature")}
                      className="hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                      {copied === transaction.signature ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-slate-600" />
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {transaction.inputData && (
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 block">Input Data</label>
                  <div className="bg-white dark:bg-slate-900 p-3 rounded-md border border-slate-200 dark:border-slate-600">
                    <pre className="text-sm overflow-x-auto text-slate-900 dark:text-slate-100">
                      {transaction.inputData}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="contract" className="space-y-4 w-full">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Contract Interaction</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">Smart contract details and verification status</p>
              </div>
            </div>

            <div className="w-full">
              {transaction.type === "ContractCall" ? (
                <div className="space-y-4">
                  {/* Contract Details */}
                  <div>
                    <h3 className="text-base font-semibold mb-3 text-primary">Contract Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Card className="p-3 bg-muted/30 border-l-4 border-l-blue-500">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                            <Code className="w-3 h-3" />
                            Contract Address
                          </label>
                          <div className="flex items-center gap-2">
                            <code className="text-xs font-mono bg-background/50 px-2 py-1.5 rounded flex-1">
                              {formatAddress(transaction.contractAddress || "")}
                            </code>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCopy(transaction.contractAddress!, "Contract Address")}
                              className="hover:bg-background/50 h-6 w-6 p-0"
                            >
                              {copied === transaction.contractAddress ? (
                                <CheckCircle className="w-3 h-3 text-green-500" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </Card>

                      <Card className="p-3 bg-muted/30 border-l-4 border-l-purple-500">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Method Called</label>
                          <div>
                            <code className="text-xs font-mono bg-background/50 px-2 py-1.5 rounded">
                              {transaction.method || "unknown"}
                            </code>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>

                  {transaction.contractVerification?.isVerified ? (
                    <div>
                      <h3 className="text-base font-semibold mb-3 text-primary">Contract Source Code</h3>
                      <Card className="p-3 bg-muted/30 border-l-4 border-l-green-500">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Code className="w-4 h-4 text-green-600" />
                              <span className="text-sm font-semibold text-green-600">Contract Source</span>
                            </div>
                            <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200 px-2 py-0.5 text-xs">
                              ✓ Verified
                            </Badge>
                          </div>
                          <div className="bg-background/50 p-3 rounded border border-border/30">
                            <pre className="text-xs overflow-x-auto font-mono leading-relaxed">
                              {`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleToken {
    string public name;
    string public symbol;
    uint8 public decimals;
    uint256 public totalSupply;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);

    constructor(string memory _name, string memory _symbol, uint8 _decimals, uint256 _totalSupply) {
        name = _name;
        symbol = _symbol;
        decimals = _decimals;
        totalSupply = _totalSupply;
        balanceOf[msg.sender] = _totalSupply;
    }

    function transfer(address to, uint256 value) public returns (bool) {
        require(balanceOf[msg.sender] >= value, "Insufficient balance");
        balanceOf[msg.sender] -= value;
        balanceOf[to] += value;
        emit Transfer(msg.sender, to, value);
        return true;
    }

    function approve(address spender, uint256 value) public returns (bool) {
        allowance[msg.sender][spender] = value;
        emit Approval(msg.sender, spender, value);
        return true;
    }

    function transferFrom(address from, address to, uint256 value) public returns (bool) {
        require(balanceOf[from] >= value, "Insufficient balance");
        require(allowance[from][msg.sender] >= value, "Insufficient allowance");
        balanceOf[from] -= value;
        balanceOf[to] += value;
        allowance[from][msg.sender] -= value;
        emit Transfer(from, to, value);
        return true;
    }
}`}
                            </pre>
                          </div>
                        </div>
                      </Card>
                    </div>
                  ) : (
                    <div className="space-y-4">


                      {/* Bytecode Display - Only show when not verified */}
                      {!transaction.contractVerification?.isVerified && (
                        <div>
                          <h3 className="text-base font-semibold mb-3 text-primary">Contract Bytecode</h3>
                          <Card className="p-3 bg-muted/30 border-l-4 border-l-orange-500">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Code className="w-4 h-4 text-orange-600" />
                                  <span className="text-sm font-semibold text-orange-600">Runtime Bytecode</span>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleCopy(transaction.bytecode || "", "Bytecode")}
                                  className="hover:bg-background/50 h-6 w-6 p-0"
                                >
                                  {copied === transaction.bytecode ? <CheckCircle className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                                </Button>
                              </div>
                              <div className="bg-background/50 p-2 rounded border border-border/30 w-full">
                                <pre className="text-xs overflow-x-auto font-mono w-full break-all whitespace-pre-wrap min-w-0">
                                  {formatBytecode(transaction.bytecode || "")}
                                </pre>
                              </div>
                            </div>
                          </Card>
                        </div>
                      )}


                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Database className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 dark:text-slate-400">This is not a contract transaction</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="decompiled" className="space-y-4 w-full">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Decompiled Contract</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">Decompiled source code from contract bytecode</p>
              </div>
            </div>

            <div className="w-full">
              {decompiledSourceCode ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <h3 className="font-medium text-green-900">Successfully Decompiled</h3>
                        <p className="text-sm text-green-700 mt-1">
                          The contract bytecode has been successfully decompiled. Review the source code below.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Decompiled Source Code</label>
                    <div className="mt-1 w-full">
                      <div className="bg-muted p-4 rounded w-full">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Contract Source (Decompiled)</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopy(decompiledSourceCode, "Decompiled Source Code")}
                          >
                            {copied === decompiledSourceCode ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </Button>
                        </div>
                        <pre className="text-xs overflow-x-auto font-mono w-full break-all whitespace-pre-wrap min-w-0">
                          {decompiledSourceCode}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Code className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-4">Contract bytecode has not been decompiled yet</p>
                  <Button onClick={() => setShowDecompileDialog(true)} className="bg-slate-700 hover:bg-slate-800 text-white">
                    <Code className="w-4 h-4 mr-2" />
                    Decompile Bytecode
                  </Button>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Security Audit</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">Security analysis and verification tools</p>
              </div>
            </div>

            <div>
              {transaction.contractAddress ? (
                <div className="space-y-6">
                  {/* Security Checks */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Security Checks</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                          <div>
                            <h4 className="font-medium text-green-900">Transaction Valid</h4>
                            <p className="text-sm text-green-700">Signature verified</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                          <div>
                            <h4 className="font-medium text-green-900">Gas Limit Safe</h4>
                            <p className="text-sm text-green-700">Within acceptable range</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                          <div>
                            <h4 className="font-medium text-green-900">No Reentrancy</h4>
                            <p className="text-sm text-green-700">No security vulnerabilities</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Analysis */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Transaction Analysis</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Gas Efficiency</span>
                          <Badge variant="default" className="bg-green-100 text-green-800">Good (95%)</Badge>
                        </div>
                      </div>

                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Security Score</span>
                          <Badge variant="default" className="bg-green-100 text-green-800">High (9.8/10)</Badge>
                        </div>
                      </div>

                      <div className="bg-muted p-4 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Risk Level</span>
                          <Badge variant="default" className="bg-green-100 text-green-800">Low</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contract Audit Status */}
                  {!transaction.contractVerification?.isVerified && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                        <div>
                          <h3 className="font-medium text-yellow-900">Contract Not Audited</h3>
                          <p className="text-sm text-yellow-700 mt-1">
                            This contract has not been verified or audited. Consider verifying the source code for enhanced security analysis.
                          </p>
                          <div className="mt-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                // If decompiled code exists, pre-fill it
                                if (decompiledSourceCode) {
                                  setVerificationForm({
                                    ...verificationForm,
                                    sourceCode: decompiledSourceCode
                                  });
                                }
                                setShowVerificationDialog(true);
                              }}
                            >
                              <Shield className="w-4 h-4 mr-2" />
                              Verify for Audit
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 dark:text-slate-400">No contract to audit</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Transaction Events</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">Event logs and transaction activities</p>
              </div>
            </div>

            <div className="space-y-4">
              {transaction.events && transaction.events.length > 0 ? (
                transaction.events.map((event, index) => (
                  <div key={index} className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded flex items-center justify-center">
                          <Activity className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                        </div>
                        <div>
                          <div className="font-medium text-slate-900 dark:text-slate-100">{event.type}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">
                            {formatTimeDetailed(event.timestamp)}
                          </div>
                        </div>
                      </div>
                      {event.contractAddress && (
                        <code className="text-xs bg-white dark:bg-slate-900 px-2 py-1 rounded border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
                          {formatAddress(event.contractAddress)}
                        </code>
                      )}
                    </div>

                    <div className="text-sm">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Event Data:</span>
                      <div className="mt-2 bg-white dark:bg-slate-900 p-3 rounded border border-slate-200 dark:border-slate-600">
                        <pre className="text-xs overflow-x-auto text-slate-900 dark:text-slate-100">
                          {JSON.stringify(event.data, null, 2)}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Activity className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 dark:text-slate-400">No events found for this transaction</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="inner" className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Inner Transactions</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">Nested transactions and internal calls</p>
              </div>
            </div>

            <div className="space-y-4">
              {transaction.innerTransactions && transaction.innerTransactions.length > 0 ? (
                transaction.innerTransactions.map((innerTxn, index) => (
                  <div key={innerTxn.hash} className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded flex items-center justify-center">
                          <Activity className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                        </div>
                        <div>
                          <div className="font-medium text-slate-900 dark:text-slate-100">{innerTxn.type}</div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 font-mono">
                            {formatHash(innerTxn.hash)}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={innerTxn.status === "success" ? "default" : "destructive"}
                        className={`px-2 py-1 text-xs font-medium ${innerTxn.status === "success"
                          ? "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-400 dark:border-green-700"
                          : "bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-400 dark:border-red-700"
                          }`}
                      >
                        {innerTxn.status === "success" ? "✓ Success" : "✗ Failed"}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-slate-600 dark:text-slate-400 font-medium">From:</span>
                        <p className="font-mono text-slate-900 dark:text-slate-100">{formatAddress(innerTxn.from)}</p>
                      </div>
                      <div>
                        <span className="text-slate-600 dark:text-slate-400 font-medium">To:</span>
                        <p className="font-mono text-slate-900 dark:text-slate-100">{formatAddress(innerTxn.to)}</p>
                      </div>
                      <div>
                        <span className="text-slate-600 dark:text-slate-400 font-medium">Value:</span>
                        <p className="text-slate-900 dark:text-slate-100">{innerTxn.value.toFixed(4)} ARTHA</p>
                      </div>
                    </div>

                    {innerTxn.method && (
                      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-600">
                        <div className="flex items-center gap-2 text-sm">
                          <Code className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                          <span className="text-slate-600 dark:text-slate-400 font-medium">Method:</span>
                          <code className="bg-white dark:bg-slate-900 px-2 py-1 rounded border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
                            {innerTxn.method}
                          </code>
                        </div>
                      </div>
                    )}

                    {innerTxn.events && innerTxn.events.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-600">
                        <div className="text-sm">
                          <span className="text-slate-600 dark:text-slate-400 font-medium">Events:</span>
                          <div className="mt-2 space-y-2">
                            {innerTxn.events.map((event, eventIndex) => (
                              <div key={eventIndex} className="bg-white dark:bg-slate-900 p-2 rounded border border-slate-200 dark:border-slate-600">
                                <div className="font-medium text-xs text-slate-900 dark:text-slate-100">{event.type}</div>
                                <pre className="text-xs mt-1 overflow-x-auto text-slate-700 dark:text-slate-300">
                                  {JSON.stringify(event.data, null, 2)}
                                </pre>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Database className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 dark:text-slate-400">No inner transactions found</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Decompile Dialog */}
      <Dialog open={showDecompileDialog} onOpenChange={setShowDecompileDialog}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Decompile Bytecode</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="w-full">
              <Label htmlFor="bytecode">Contract Bytecode</Label>
              <div className="mt-1 w-full">
                <div className="bg-muted p-4 rounded w-full">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Runtime Bytecode</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(transaction?.bytecode || "", "Bytecode")}
                    >
                      {copied === transaction?.bytecode ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                  <pre className="text-xs overflow-x-auto font-mono w-full break-all whitespace-pre-wrap min-w-0">
                    {formatBytecode(transaction?.bytecode || "")}
                  </pre>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowDecompileDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleDecompile}>
                <Code className="w-4 h-4 mr-2" />
                Decompile & Show Contract
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Verification Dialog */}
      <Dialog open={showVerificationDialog} onOpenChange={setShowVerificationDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Verify Contract Source Code</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="compiler">Compiler Version</Label>
                <Select
                  value={verificationForm.compilerVersion}
                  onValueChange={(value) => setVerificationForm({ ...verificationForm, compilerVersion: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0.8.19">0.8.19</SelectItem>
                    <SelectItem value="0.8.18">0.8.18</SelectItem>
                    <SelectItem value="0.8.17">0.8.17</SelectItem>
                    <SelectItem value="0.8.16">0.8.16</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="license">License Type</Label>
                <Select
                  value={verificationForm.license}
                  onValueChange={(value) => setVerificationForm({ ...verificationForm, license: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MIT">MIT</SelectItem>
                    <SelectItem value="GPL-3.0">GPL-3.0</SelectItem>
                    <SelectItem value="Apache-2.0">Apache-2.0</SelectItem>
                    <SelectItem value="Unlicense">Unlicense</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="optimization"
                  checked={verificationForm.optimization}
                  onChange={(e) => setVerificationForm({ ...verificationForm, optimization: e.target.checked })}
                />
                <Label htmlFor="optimization">Enable optimization</Label>
              </div>
              <div>
                <Label htmlFor="runs">Optimization runs</Label>
                <Input
                  type="number"
                  value={verificationForm.runs}
                  onChange={(e) => setVerificationForm({ ...verificationForm, runs: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="sourceCode">Contract Source Code</Label>
              <Textarea
                placeholder="Paste your Solidity source code here..."
                value={verificationForm.sourceCode}
                onChange={(e) => setVerificationForm({ ...verificationForm, sourceCode: e.target.value })}
                rows={15}
              />
            </div>

            <div>
              <Label htmlFor="constructorArgs">Constructor Arguments (if any)</Label>
              <Input
                placeholder="0x..."
                value={verificationForm.constructorArguments}
                onChange={(e) => setVerificationForm({ ...verificationForm, constructorArguments: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowVerificationDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleVerificationSubmit}>
                Verify & Publish
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TransactionDetail;
