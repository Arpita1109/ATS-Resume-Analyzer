import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useAuth() as any;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <p className="mb-4">Welcome, {user?.name}</p>
            <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
                Logout
            </button>
        </div>
    );
};

export default Dashboard;
