import { Search, Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation } from "react-router-dom";
import { NetworkNotification } from "@/components/ui/network-notification";

const Header = () => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [network, setNetwork] = useState("testnet");
  const [showNetworkNotification, setShowNetworkNotification] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState<"devnet" | "mainnet">("mainnet");
  const location = useLocation();

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const handleNetworkChange = (newNetwork: string) => {
    if (newNetwork === "testnet") {
      setNetwork(newNetwork);
    } else {
      // Show notification for mainnet/devnet
      setSelectedNetwork(newNetwork as "devnet" | "mainnet");
      setShowNetworkNotification(true);
    }
  };

  const navLinks = [
    { href: "/transactions", label: "Transactions" },
    { href: "/blocks", label: "Blocks" },
    { href: "/validators", label: "Validators" },
    { href: "/analytics", label: "Analytics" },
  ];

  return (
    <>
      <NetworkNotification
        isVisible={showNetworkNotification}
        onClose={() => setShowNetworkNotification(false)}
        networkType={selectedNetwork}
      />
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 md:space-x-3">
          <img
            src="/src/assets/images/metallic-icon.png"
            alt="Arthachain Logo"
            className="w-7 h-7 md:w-8 md:h-8 object-contain"
          />
          <span className="font-bold text-lg md:text-xl hidden sm:block">Arthachain</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`nav-link text-sm ${location.pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="hidden xl:flex items-center flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search transactions, blocks, addresses..."
              className="pl-10 bg-background/50 h-9"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2 md:space-x-3">
          {/* Network Selector */}
          <Select value={network} onValueChange={handleNetworkChange}>
            <SelectTrigger className="w-24 md:w-32 h-9 hidden sm:flex text-xs md:text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mainnet">Mainnet</SelectItem>
              <SelectItem value="testnet">Testnet</SelectItem>
              <SelectItem value="devnet">Devnet</SelectItem>
            </SelectContent>
          </Select>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="hidden sm:flex w-9 h-9 p-0"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="lg:hidden w-9 h-9 p-0">
                <Menu className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="flex flex-col space-y-4 mt-6">
                {/* Mobile Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search..."
                    className="pl-10 h-10"
                  />
                </div>

                {/* Mobile Navigation */}
                <nav className="flex flex-col space-y-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`p-3 rounded-lg transition-colors text-sm ${location.pathname === link.href
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                        }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {/* Mobile Controls */}
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Network</span>
                    <Select value={network} onValueChange={handleNetworkChange}>
                      <SelectTrigger className="w-28 h-9 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mainnet">Mainnet</SelectItem>
                        <SelectItem value="testnet">Testnet</SelectItem>
                        <SelectItem value="devnet">Devnet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    variant="outline"
                    onClick={toggleTheme}
                    className="w-full h-9 text-sm"
                  >
                    {theme === "dark" ? (
                      <>
                        <Sun className="w-4 h-4 mr-2" />
                        Light Mode
                      </>
                    ) : (
                      <>
                        <Moon className="w-4 h-4 mr-2" />
                        Dark Mode
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
    </>
  );
};

export default Header;