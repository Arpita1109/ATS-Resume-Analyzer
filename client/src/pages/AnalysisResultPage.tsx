import { useLocation, Navigate } from 'react-router-dom';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const AnalysisResultPage = () => {
    const location = useLocation();
    const result = location.state?.result;

    if (!result) {
        return <Navigate to="/analysis" />;
    }

    const { scores, aiResults } = result;

    const data = [
        { name: 'Match', value: scores.atsScore },
        { name: 'Gap', value: 100 - scores.atsScore },
    ];
    const COLORS = ['#4F46E5', '#E5E7EB'];

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Analysis Results</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Score Card */}
                <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center justify-center">
                    <h2 className="text-xl font-bold mb-4 text-gray-700">ATS Score</h2>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.map((_entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="text-4xl font-bold text-indigo-600">{scores.atsScore}%</div>
                    <p className="text-gray-500 mt-2">Match Probability</p>
                </div>

                {/* Skills Gap */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4 text-gray-700">Skills Analysis</h2>
                    <div className="mb-4">
                        <h3 className="font-semibold text-green-600 mb-2">Matched Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {scores.matchedSkills.length > 0 ? (
                                scores.matchedSkills.map((skill: string, idx: number) => (
                                    <span key={idx} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <p className="text-gray-500">No major skills matched.</p>
                            )}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold text-red-600 mb-2">Missing Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {scores.missingSkills.length > 0 ? (
                                scores.missingSkills.map((skill: string, idx: number) => (
                                    <span key={idx} className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm">
                                        {skill}
                                    </span>
                                ))
                            ) : (
                                <p className="text-gray-500">No missing critical skills detected.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Suggestions */}
            {aiResults && (
                <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-xl font-bold mb-4 text-gray-700">AI Suggestions</h2>
                    <div className="space-y-4">
                        {aiResults.suggestions ? (
                            <ul className="list-disc pl-5 space-y-2">
                                {aiResults.suggestions.map((suggestion: string, idx: number) => (
                                    <li key={idx} className="text-gray-700">{suggestion}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500">No specific suggestions generated.</p>
                        )}
                    </div>
                    {aiResults.summaryRewrite && (
                        <div className="mt-6">
                            <h3 className="font-semibold text-gray-800 mb-2">Suggested Summary Rewrite</h3>
                            <div className="p-4 bg-gray-50 rounded-md border border-gray-200 text-gray-700 italic">
                                {aiResults.summaryRewrite}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AnalysisResultPage;
