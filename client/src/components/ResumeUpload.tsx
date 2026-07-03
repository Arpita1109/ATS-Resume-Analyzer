import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, CheckCircle, Loader2 } from 'lucide-react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ResumeUpload = () => {
    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const navigate = useNavigate();

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            setFile(acceptedFiles[0]);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
        },
        maxFiles: 1,
    });

    const handleAnalyze = async () => {
        if (!file || !jobDescription) {
            toast.error('Please upload a resume and enter a job description');
            return;
        }

        setAnalyzing(true);
        const formData = new FormData();
        formData.append('resume', file);
        formData.append('jobDescription', jobDescription);

        try {
            const { data } = await api.post('/analyze', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            // Redirect to analysis result page with data
            // For now, assume we just show a success message or navigate
            toast.success('Analysis complete!');
            navigate('/analysis/result', { state: { result: data.data } }); // Pass data via state
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.message || 'Analysis failed');
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Upload Resume</h2>
                <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${isDragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'
                        }`}
                >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center">
                        {file ? (
                            <div className="flex items-center space-x-2 text-green-600">
                                <CheckCircle className="h-10 w-10" />
                                <span className="text-lg font-medium">{file.name}</span>
                            </div>
                        ) : (
                            <>
                                <UploadCloud className="h-12 w-12 text-gray-400 mb-3" />
                                <p className="text-gray-600">Drag & drop your resume (PDF/DOCX) or click to browse</p>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Job Description</h2>
                <textarea
                    rows={6}
                    className="w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Paste the job description here..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                />
            </div>

            <div className="flex justify-end">
                <button
                    onClick={handleAnalyze}
                    disabled={analyzing || !file || !jobDescription}
                    className="flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {analyzing ? (
                        <>
                            <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                            Analyzing...
                        </>
                    ) : (
                        'Analyze Resume'
                    )}
                </button>
            </div>
        </div>
    );
};

export default ResumeUpload;
