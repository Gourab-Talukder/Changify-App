
import React from 'react';

interface GeneratedImageProps {
    imageUrl: string;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageUrl }) => {
    
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = 'changify-moment.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="w-full mt-8 space-y-4">
            <h2 className="text-2xl font-bold text-center text-gray-800">Your Reimagined Moment</h2>
            <div className="bg-white p-4 rounded-lg shadow-lg">
                <img src={imageUrl} alt="Generated composite" className="w-full h-auto object-contain rounded-md" />
            </div>
            <div className="text-center">
                <button
                    onClick={handleDownload}
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
                >
                    <DownloadIcon />
                    Download Image
                </button>
            </div>
        </div>
    );
};

export default GeneratedImage;
