"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

interface DashboardChartsProps {
    inquiryStats: {
        pending: number;
        completed: number;
        total: number;
    };
    contentStats: {
        portfolios: number;
        blogs: number;
        reviews: number;
    };
    stageStats: Record<string, number>;
    sourceStats: { name: string; value: number }[];
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#a855f7", "#ec4899", "#f43f5e"];

export default function DashboardCharts({
    inquiryStats,
    contentStats,
    stageStats,
    sourceStats,
}: DashboardChartsProps) {
    // Funnel Data (derived from stageStats)
    const funnelSteps = ['new', 'contacted', 'meeting', 'proposal', 'won'];
    const funnelLabels: Record<string, string> = {
        new: 'New Leads',
        contacted: 'Contacted',
        meeting: 'Meeting',
        proposal: 'Proposal',
        won: 'Closed Won'
    };

    const funnelData = funnelSteps.map(step => ({
        name: funnelLabels[step],
        value: stageStats[step] || 0
    }));

    // Calculate Conversion Rate (Won / Total Non-Lost * 100 or just Won / Total)
    // Let's use simple Won / Total for now
    const totalInquiries = inquiryStats.total;
    const wonInquiries = stageStats['won'] || 0;
    const conversionRate = totalInquiries > 0
        ? ((wonInquiries / totalInquiries) * 100).toFixed(1)
        : '0';

    const contentData = [
        { name: "Portfolios", value: contentStats.portfolios, color: "#a89080" },
        { name: "Blogs", value: contentStats.blogs, color: "#2563eb" },
        { name: "Reviews", value: contentStats.reviews, color: "#ca8a04" },
    ];

    return (
        <div className="space-y-8 mb-8">
            {/* Conversion Rate Card */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-6 text-white shadow-lg">
                <h3 className="text-lg font-semibold opacity-90 mb-2">Conversion Rate</h3>
                <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold">{conversionRate}%</span>
                    <span className="mb-1 opacity-80 text-sm">of leads won</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sales Funnel Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Sales Funnel
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={funnelData}
                                layout="vertical"
                                margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: "transparent" }}
                                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                                />
                                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                                    {funnelData.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Leads By Source */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                        Leads By Source
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={sourceStats}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {sourceStats.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
