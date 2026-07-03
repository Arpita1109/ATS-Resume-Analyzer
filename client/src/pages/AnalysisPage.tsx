import ResumeUpload from '../components/ResumeUpload';

const AnalysisPage = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">New Resume Analysis</h1>
            <ResumeUpload />
        </div>
    );
};

export default AnalysisPage;
