import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart,
    Scatter, ScatterChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";
import {
    TrendingUp, TrendingDown, Activity, Zap, Users, Database,
    Clock, Hash, DollarSign, BarChart3, PieChart as PieChartIcon,
    Calendar, Filter, Download, RefreshCw, Globe, Cpu, Network
} from "lucide-react";

interface ChartData {
    time: string;
    tps: number;
    transactions: number;
    gasPrice: number;
    activeUsers: number;
    blockTime: number;
    volume: number;
    fees: number;
}

interface PieData {
    name: string;
    value: number;
    color: string;
}

interface RadarData {
    subject: string;
    A: number;
    B: number;
    fullMark: number;
}

const Analytics = () => {
    const [chartData, setChartData] = useState<ChartData[]>([]);
    const [pieData, setPieData] = useState<PieData[]>([]);
    const [radarData, setRadarData] = useState<RadarData[]>([]);
    const [timeRange, setTimeRange] = useState("24h");
    const [currentStats, setCurrentStats] = useState({
        tps: 1247,
        totalTx: 15200000,
        gasPrice: 0.05,
        activeUsers: 15420,
        blockHeight: 8442157,
        networkUptime: 99.9,
        totalVolume: 1250000,
        avgBlockTime: 2.3
    });

    // Generate comprehensive analytics data
    useEffect(() => {
        const generateChartData = (): ChartData[] => {
            const data: ChartData[] = [];
            const now = new Date();
            const hours = timeRange === "24h" ? 24 : timeRange === "7d" ? 168 : 720;

            for (let i = hours - 1; i >= 0; i--) {
                const time = new Date(now.getTime() - i * 60 * 60 * 1000);
                data.push({
                    time: timeRange === "24h"
                        ? time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                        : time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                    tps: Math.floor(Math.random() * 2000) + 500,
                    transactions: Math.floor(Math.random() * 1000) + 100,
                    gasPrice: Math.random() * 0.1 + 0.01,
                    activeUsers: Math.floor(Math.random() * 20000) + 5000,
                    blockTime: Math.random() * 5 + 1,
                    volume: Math.random() * 100000 + 10000,
                    fees: Math.random() * 50000 + 5000
                });
            }
            return data;
        };

        const generatePieData = (): PieData[] => [
            { name: 'User Transactions', value: 65, color: '#3b82f6' },
            { name: 'Smart Contracts', value: 20, color: '#8b5cf6' },
            { name: 'DeFi Operations', value: 10, color: '#06b6d4' },
            { name: 'NFT Transactions', value: 5, color: '#f59e0b' }
        ];

        const generateRadarData = (): RadarData[] => [
            { subject: 'TPS', A: 85, B: 90, fullMark: 100 },
            { subject: 'Uptime', A: 99.9, B: 99.5, fullMark: 100 },
            { subject: 'Security', A: 95, B: 92, fullMark: 100 },
            { subject: 'Scalability', A: 88, B: 85, fullMark: 100 },
            { subject: 'Efficiency', A: 92, B: 89, fullMark: 100 },
            { subject: 'Adoption', A: 78, B: 82, fullMark: 100 }
        ];

        setChartData(generateChartData());
        setPieData(generatePieData());
        setRadarData(generateRadarData());

        // Update data every 30 seconds
        const interval = setInterval(() => {
            setChartData(prev => {
                const newData = [...prev.slice(1)];
                const now = new Date();
                newData.push({
                    time: timeRange === "24h"
                        ? now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                        : now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                    tps: Math.floor(Math.random() * 2000) + 500,
                    transactions: Math.floor(Math.random() * 1000) + 100,
                    gasPrice: Math.random() * 0.1 + 0.01,
                    activeUsers: Math.floor(Math.random() * 20000) + 5000,
                    blockTime: Math.random() * 5 + 1,
                    volume: Math.random() * 100000 + 10000,
                    fees: Math.random() * 50000 + 5000
                });
                return newData;
            });

            // Update current stats
            setCurrentStats(prev => ({
                ...prev,
                tps: Math.floor(Math.random() * 2000) + 500,
                gasPrice: Math.random() * 0.1 + 0.01,
                activeUsers: Math.floor(Math.random() * 20000) + 5000,
                blockHeight: prev.blockHeight + Math.floor(Math.random() * 10) + 1,
                totalVolume: prev.totalVolume + Math.floor(Math.random() * 10000)
            }));
        }, 30000);

        return () => clearInterval(interval);
    }, [timeRange]);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-background border rounded-lg p-3 shadow-lg">
                    <p className="font-medium">{label}</p>
                    {payload.map((entry: any, index: number) => (
                        <p key={index} style={{ color: entry.color }}>
                            {entry.name}: {entry.value}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-background">
            {/* Header Section */}
            <section className="py-8 md:py-12 px-4 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10">
                <div className="container mx-auto">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                            Arthachain Analytics
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                            Comprehensive real-time analytics and insights for the Arthachain network
                        </p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <Select value={timeRange} onValueChange={setTimeRange}>
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="24h">Last 24h</SelectItem>
                                    <SelectItem value="7d">Last 7 days</SelectItem>
                                    <SelectItem value="30d">Last 30 days</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Export Data
                        </Button>
                        <Button variant="outline" size="sm">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Refresh
                        </Button>
                    </div>
                </div>
            </section>

            {/* Key Metrics */}
            <section className="py-8 px-4">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-200/20">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Current TPS</p>
                                        <p className="text-3xl font-bold text-blue-600">{currentStats.tps.toLocaleString()}</p>
                                        <div className="flex items-center gap-1 mt-2">
                                            <TrendingUp className="w-4 h-4 text-green-500" />
                                            <span className="text-sm text-green-500">+12.5%</span>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-blue-500/10 rounded-xl">
                                        <Activity className="w-8 h-8 text-blue-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-200/20">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Total Volume</p>
                                        <p className="text-3xl font-bold text-purple-600">{(currentStats.totalVolume / 1000000).toFixed(2)}M Artha</p>
                                        <div className="flex items-center gap-1 mt-2">
                                            <TrendingUp className="w-4 h-4 text-green-500" />
                                            <span className="text-sm text-green-500">+8.2%</span>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-purple-500/10 rounded-xl">
                                        <DollarSign className="w-8 h-8 text-purple-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-200/20">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Network Uptime</p>
                                        <p className="text-3xl font-bold text-green-600">{currentStats.networkUptime}%</p>
                                        <div className="flex items-center gap-1 mt-2">
                                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                            <span className="text-sm text-green-500">Live</span>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-green-500/10 rounded-xl">
                                        <Globe className="w-8 h-8 text-green-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-200/20">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Active Users</p>
                                        <p className="text-3xl font-bold text-orange-600">{currentStats.activeUsers.toLocaleString()}</p>
                                        <div className="flex items-center gap-1 mt-2">
                                            <TrendingUp className="w-4 h-4 text-green-500" />
                                            <span className="text-sm text-green-500">+15.3%</span>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-orange-500/10 rounded-xl">
                                        <Users className="w-8 h-8 text-orange-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Charts Section */}
            <section className="py-8 px-4">
                <div className="container mx-auto">
                    <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-5 mb-8">
                            <TabsTrigger value="overview" className="flex items-center gap-2">
                                <BarChart3 className="w-4 h-4" />
                                Overview
                            </TabsTrigger>
                            <TabsTrigger value="performance" className="flex items-center gap-2">
                                <Activity className="w-4 h-4" />
                                Performance
                            </TabsTrigger>
                            <TabsTrigger value="transactions" className="flex items-center gap-2">
                                <Database className="w-4 h-4" />
                                Transactions
                            </TabsTrigger>
                            <TabsTrigger value="network" className="flex items-center gap-2">
                                <Network className="w-4 h-4" />
                                Network
                            </TabsTrigger>
                            <TabsTrigger value="insights" className="flex items-center gap-2">
                                <PieChartIcon className="w-4 h-4" />
                                Insights
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="overview" className="space-y-8">
                            {/* Overview Charts */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <TrendingUp className="w-5 h-5 text-blue-600" />
                                            Network Activity Overview
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <ComposedChart data={chartData}>
                                                <XAxis dataKey="time" stroke="#9ca3af" />
                                                <YAxis stroke="#9ca3af" />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Area
                                                    type="monotone"
                                                    dataKey="activeUsers"
                                                    fill="#3b82f6"
                                                    stroke="#3b82f6"
                                                    fillOpacity={0.3}
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="tps"
                                                    stroke="#8b5cf6"
                                                    strokeWidth={2}
                                                />
                                                <Bar dataKey="transactions" fill="#06b6d4" opacity={0.7} />
                                            </ComposedChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <DollarSign className="w-5 h-5 text-green-600" />
                                            Financial Metrics
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <LineChart data={chartData}>
                                                <XAxis dataKey="time" stroke="#9ca3af" />
                                                <YAxis stroke="#9ca3af" />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Line
                                                    type="monotone"
                                                    dataKey="volume"
                                                    stroke="#10b981"
                                                    strokeWidth={3}
                                                    name="Volume"
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="fees"
                                                    stroke="#f59e0b"
                                                    strokeWidth={3}
                                                    name="Fees"
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="performance" className="space-y-8">
                            {/* Performance Charts */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Cpu className="w-5 h-5 text-purple-600" />
                                            System Performance
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <RadarChart data={radarData}>
                                                <PolarGrid />
                                                <PolarAngleAxis dataKey="subject" />
                                                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                                                <Radar
                                                    name="Current"
                                                    dataKey="A"
                                                    stroke="#8b5cf6"
                                                    fill="#8b5cf6"
                                                    fillOpacity={0.3}
                                                />
                                                <Radar
                                                    name="Previous"
                                                    dataKey="B"
                                                    stroke="#06b6d4"
                                                    fill="#06b6d4"
                                                    fillOpacity={0.3}
                                                />
                                                <Legend />
                                            </RadarChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Zap className="w-5 h-5 text-orange-600" />
                                            Gas Price Trends
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <AreaChart data={chartData}>
                                                <defs>
                                                    <linearGradient id="gasGradient" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <XAxis dataKey="time" stroke="#9ca3af" />
                                                <YAxis stroke="#9ca3af" />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Area
                                                    type="monotone"
                                                    dataKey="gasPrice"
                                                    stroke="#f59e0b"
                                                    strokeWidth={2}
                                                    fill="url(#gasGradient)"
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="transactions" className="space-y-8">
                            {/* Transaction Analytics */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Database className="w-5 h-5 text-blue-600" />
                                            Transaction Volume
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <BarChart data={chartData}>
                                                <XAxis dataKey="time" stroke="#9ca3af" />
                                                <YAxis stroke="#9ca3af" />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Bar dataKey="transactions" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <PieChartIcon className="w-5 h-5 text-purple-600" />
                                            Transaction Types
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <PieChart>
                                                <Pie
                                                    data={pieData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={80}
                                                    outerRadius={120}
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                >
                                                    {pieData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip content={<CustomTooltip />} />
                                                <Legend />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="network" className="space-y-8">
                            {/* Network Analytics */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Network className="w-5 h-5 text-green-600" />
                                            Network Health
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <ScatterChart data={chartData}>
                                                <XAxis dataKey="tps" stroke="#9ca3af" />
                                                <YAxis stroke="#9ca3af" />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Scatter dataKey="activeUsers" fill="#10b981" />
                                            </ScatterChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Clock className="w-5 h-5 text-orange-600" />
                                            Block Time Analysis
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <LineChart data={chartData}>
                                                <XAxis dataKey="time" stroke="#9ca3af" />
                                                <YAxis stroke="#9ca3af" />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Line
                                                    type="monotone"
                                                    dataKey="blockTime"
                                                    stroke="#f59e0b"
                                                    strokeWidth={3}
                                                    dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>

                        <TabsContent value="insights" className="space-y-8">
                            {/* Insights and Analytics */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <Card className="lg:col-span-2">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <TrendingUp className="w-5 h-5 text-blue-600" />
                                            Growth Trends
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ResponsiveContainer width="100%" height={400}>
                                            <AreaChart data={chartData}>
                                                <defs>
                                                    <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                                                    </linearGradient>
                                                </defs>
                                                <XAxis dataKey="time" stroke="#9ca3af" />
                                                <YAxis stroke="#9ca3af" />
                                                <Tooltip content={<CustomTooltip />} />
                                                <Area
                                                    type="monotone"
                                                    dataKey="activeUsers"
                                                    stroke="#3b82f6"
                                                    strokeWidth={2}
                                                    fill="url(#growthGradient)"
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Activity className="w-5 h-5 text-purple-600" />
                                            Key Metrics
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Network Uptime</span>
                                                <Badge variant="default" className="bg-green-500/10 text-green-600">
                                                    99.9%
                                                </Badge>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '99.9%' }}></div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Avg Block Time</span>
                                                <span className="text-sm font-medium">{currentStats.avgBlockTime}s</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Success Rate</span>
                                                <Badge variant="default" className="bg-blue-500/10 text-blue-600">
                                                    98.7%
                                                </Badge>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '98.7%' }}></div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-muted-foreground">Validator Participation</span>
                                                <span className="text-sm font-medium">95.2%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '95.2%' }}></div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </section>
        </div>
    );
};

export default Analytics;
