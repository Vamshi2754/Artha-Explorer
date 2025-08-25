import { Search, TrendingUp, Activity, Zap, Users, Hash } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import NetworkStats from "@/components/dashboard/NetworkStats";
import LiveFeed from "@/components/dashboard/LiveFeed";
import heroImage from "@/assets/blockchain-hero.jpg";

const Dashboard = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section
        className="relative py-16 md:py-24 px-4 overflow-hidden"
        style={{
          background: `
             radial-gradient(circle at 20% 80%, rgba(217, 91, 60, 0.15) 0%, transparent 50%),
             radial-gradient(circle at 80% 20%, rgba(210, 100, 75, 0.15) 0%, transparent 50%),
             radial-gradient(circle at 40% 40%, rgba(217, 91, 60, 0.1) 0%, transparent 50%),
             linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(240, 245, 255, 0.95) 100%)
           `
        }}
      >
        {/* Dark Mode Background Override */}
        <div className="dark:absolute dark:inset-0 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-500/20 dark:from-blue-400/30 dark:to-purple-500/30 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-20 right-20 w-24 h-24 bg-gradient-to-br from-pink-400/20 to-orange-500/20 dark:from-pink-400/30 dark:to-orange-500/30 rounded-full blur-lg animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-br from-green-400/15 to-blue-500/15 dark:from-green-400/25 dark:to-blue-500/25 rounded-full blur-2xl animate-pulse delay-500"></div>
          <div className="absolute bottom-10 right-1/3 w-20 h-20 bg-gradient-to-br from-purple-400/20 to-pink-500/20 dark:from-purple-400/30 dark:to-pink-500/30 rounded-full blur-lg animate-pulse delay-1500"></div>
        </div>

        {/* Network Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
               linear-gradient(90deg, #3b82f6 1px, transparent 1px),
               linear-gradient(0deg, #3b82f6 1px, transparent 1px)
             `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          {/* Main Title with Enhanced Gradient */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent drop-shadow-sm">
            Arthachain Explorer
          </h1>

          {/* Subtitle with Dark Text in Light Mode, Light Text in Dark Mode */}
          <p className="text-lg md:text-xl text-gray-800 dark:text-gray-200 mb-6 md:mb-8 max-w-2xl mx-auto px-4 font-medium">
            Explore blocks, transactions, and accounts on the Arthachain blockchain in real-time
          </p>

          {/* Enhanced Hero Search */}
          <div className="max-w-2xl mx-auto relative px-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 w-5 h-5 z-10" />
              <Input
                placeholder="Search by transaction hash, block height, or account address..."
                className="search-bar pl-12 pr-24 md:pr-28 h-12 md:h-14 text-base md:text-lg shadow-lg border-2 border-gray-200 dark:border-gray-600 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20"
              />
              <Button className="absolute right-2 top-1 h-10 md:h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white text-xs md:text-sm px-4 md:px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Search
              </Button>
            </div>

            {/* Quick Stats Below Search */}
            <div className="flex justify-center items-center gap-6 mt-6 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-medium">Live Network</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="font-medium">Real-time Data</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="font-medium">Secure Explorer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Network Statistics */}
      <section className="py-8 md:py-12 px-4 bg-background">
        <div className="container mx-auto">
          <NetworkStats />
        </div>
      </section>

      {/* Basic Analytics Preview */}
      <section className="py-6 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-center mb-2 text-foreground">
              Quick Analytics
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-600" />
                  Transaction Types
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'User Transactions', value: 65, color: '#3b82f6' },
                        { name: 'Smart Contracts', value: 20, color: '#8b5cf6' },
                        { name: 'DeFi Operations', value: 10, color: '#06b6d4' },
                        { name: 'NFT Transactions', value: 5, color: '#f59e0b' }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={30}
                      outerRadius={60}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {[
                        { name: 'User Transactions', value: 65, color: '#3b82f6' },
                        { name: 'Smart Contracts', value: 20, color: '#8b5cf6' },
                        { name: 'DeFi Operations', value: 10, color: '#06b6d4' },
                        { name: 'NFT Transactions', value: 5, color: '#f59e0b' }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="p-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                  Network Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[
                    { time: '00:00', tps: 1200, transactions: 800 },
                    { time: '06:00', tps: 1400, transactions: 950 },
                    { time: '12:00', tps: 1800, transactions: 1200 },
                    { time: '18:00', tps: 1600, transactions: 1100 },
                    { time: '24:00', tps: 1300, transactions: 900 }
                  ]}>
                    <XAxis dataKey="time" stroke="#9ca3af" fontSize={10} />
                    <YAxis stroke="#9ca3af" fontSize={10} />
                    <Tooltip />
                    <Bar dataKey="tps" fill="#8b5cf6" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="transactions" fill="#06b6d4" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="p-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4 text-green-600" />
                  Gas Price Trend
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[
                    { time: '00:00', gasPrice: 0.05 },
                    { time: '06:00', gasPrice: 0.08 },
                    { time: '12:00', gasPrice: 0.12 },
                    { time: '18:00', gasPrice: 0.09 },
                    { time: '24:00', gasPrice: 0.06 }
                  ]}>
                    <XAxis dataKey="time" stroke="#9ca3af" fontSize={10} />
                    <YAxis stroke="#9ca3af" fontSize={10} />
                    <Tooltip />
                    <Bar dataKey="gasPrice" fill="#10b981" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Live Data Feeds */}
      <section className="py-8 md:py-12 px-4 bg-background">
        <div className="container mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-center mb-4 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 dark:from-green-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Live Network Activity
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
              Real-time blocks and transactions flowing through the Arthachain network
            </p>
          </div>
          <LiveFeed />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;