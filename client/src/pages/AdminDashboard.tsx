import { useEffect, useState } from 'react';
import { Users, FileText, Activity } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalAnalyses: 0,
        activeUsers: 0, // Placeholder logic
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        // In a real app, we'd have a dedicated endpoint
        // For now, we might mock it or try to fetch if we had the endpoint
        // Let's mock for this prototype since backend admin routes were commented out

        // Simulate API call
        setTimeout(() => {
            setStats({
                totalUsers: 120,
                totalAnalyses: 450,
                activeUsers: 35
            });
            setLoading(false);
        }, 1000);
    };

    const data = [
        { name: 'Jan', analyses: 40 },
        { name: 'Feb', analyses: 65 },
        { name: 'Mar', analyses: 85 },
        { name: 'Apr', analyses: 120 },
        { name: 'May', analyses: 140 },
    ];

    if (loading) return <div>Loading admin stats...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="p-3 bg-indigo-100 rounded-full mr-4">
                        <Users className="h-8 w-8 text-indigo-600" />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total Users</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.totalUsers}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="p-3 bg-green-100 rounded-full mr-4">
                        <FileText className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total Analyses</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.totalAnalyses}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
                    <div className="p-3 bg-blue-100 rounded-full mr-4">
                        <Activity className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Active Users</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.activeUsers}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold mb-6 text-gray-800">Usage Analytics</h2>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="analyses" fill="#4F46E5" name="Analyses Run" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
