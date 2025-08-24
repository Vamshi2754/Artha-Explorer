import { Search, Moon, Sun, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [isDark, setIsDark] = useState(true);
  const [selectedNetwork, setSelectedNetwork] = useState("Mainnet");
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    
    // Intelligent search routing based on input pattern
    const value = searchValue.trim();
    
    // Transaction hash (64 chars hex) or version (number)
    if (/^0x[a-fA-F0-9]{64}$/.test(value) || /^\d+$/.test(value)) {
      navigate(`/txn/${value}`);
    }
    // Block height (number) or hash
    else if (/^[0-9]+$/.test(value) || /^0x[a-fA-F0-9]+$/.test(value)) {
      navigate(`/block/${value}`);
    }
    // Account address (starts with 0x)
    else if (/^0x[a-fA-F0-9]{1,64}$/.test(value)) {
      navigate(`/account/${value}`);
    }
    // Default to transaction search
    else {
      navigate(`/txn/${value}`);
    }
    
    setSearchValue("");
  };

  const networks = [
    { name: "Mainnet", status: "active" },
    { name: "Testnet", status: "active" },
    { name: "Devnet", status: "active" }
  ];

  return (
    <header className="border-b bg-card/50 backdrop-blur-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-xl">Arthachain</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by txn hash, block, address..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="search-bar pl-10 pr-4"
              />
            </form>
          </div>

          {/* Navigation & Controls */}
          <div className="flex items-center gap-4">
            {/* Network Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  {selectedNetwork}
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {networks.map((network) => (
                  <DropdownMenuItem
                    key={network.name}
                    onClick={() => setSelectedNetwork(network.name)}
                    className="gap-2"
                  >
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    {network.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/transactions" className="nav-link">Transactions</Link>
              <Link to="/blocks" className="nav-link">Blocks</Link>
              <Link to="/validators" className="nav-link">Validators</Link>
              <Link to="/tokens" className="nav-link">Tokens</Link>
            </nav>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="w-9 h-9 p-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;