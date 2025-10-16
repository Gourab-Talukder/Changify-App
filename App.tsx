
import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ControlPanel from './components/ControlPanel';
import GeneratedImage from './components/GeneratedImage';
import Spinner from './components/Spinner';
import { generateCompositeImage } from './services/geminiService';
import { PoseStyle, LightingTone, Background } from './types';

const fileToBase64 = (file: File): Promise<{ data: string; mimeType: string }> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const [mimeTypePart, data] = result.split(',');
      const mimeType = mimeTypePart.split(':')[1].split(';')[0];
      resolve({ data, mimeType });
    };
    reader.onerror = (error) => reject(error);
  });


const App: React.FC = () => {
    const [childPhoto, setChildPhoto] = useState<File | null>(null);
    const [recentPhoto, setRecentPhoto] = useState<File | null>(null);
    const [childPhotoPreview, setChildPhotoPreview] = useState<string | null>(null);
    const [recentPhotoPreview, setRecentPhotoPreview] = useState<string | null>(null);

    const [pose, setPose] = useState<PoseStyle>(PoseStyle.Hug);
    const [lighting, setLighting] = useState<LightingTone>(LightingTone.Natural);
    const [background, setBackground] = useState<Background>(Background.SoftWhite);

    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleChildPhotoUpload = (file: File) => {
        setChildPhoto(file);
        setChildPhotoPreview(URL.createObjectURL(file));
        setGeneratedImage(null);
    };

    const handleRecentPhotoUpload = (file: File) => {
        setRecentPhoto(file);
        setRecentPhotoPreview(URL.createObjectURL(file));
        setGeneratedImage(null);
    };

    const handleGenerate = async () => {
        if (!childPhoto || !recentPhoto) {
            setError("Please upload both a childhood and a recent photo.");
            return;
        }

        setError(null);
        setIsLoading(true);
        setGeneratedImage(null);

        try {
            const childPhotoBase64 = await fileToBase64(childPhoto);
            const recentPhotoBase64 = await fileToBase64(recentPhoto);

            const result = await generateCompositeImage(
                childPhotoBase64,
                recentPhotoBase64,
                pose,
                lighting,
                background
            );

            setGeneratedImage(result);

        } catch (err) {
            const e = err as Error;
            setError(e.message || "An unexpected error occurred.");
        } finally {
            setIsLoading(false);
        }
    };

    const canGenerate = childPhoto !== null && recentPhoto !== null && !isLoading;

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <Header />

                <main className="mt-8 space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                        <ImageUploader
                            id="childhood-photo"
                            title="Childhood Photo"
                            onImageUpload={handleChildPhotoUpload}
                            imagePreviewUrl={childPhotoPreview}
                        />
                        <ImageUploader
                            id="recent-photo"
                            title="Recent Photo"
                            onImageUpload={handleRecentPhotoUpload}
                            imagePreviewUrl={recentPhotoPreview}
                        />
                    </div>

                    <ControlPanel
                        pose={pose}
                        setPose={setPose}
                        lighting={lighting}
                        setLighting={setLighting}
                        background={background}
                        setBackground={setBackground}
                        isDisabled={isLoading}
                    />
                    
                    <div className="text-center">
                        <button
                            onClick={handleGenerate}
                            disabled={!canGenerate}
                            className="w-full md:w-auto px-12 py-4 border border-transparent text-lg font-bold rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
                        >
                            Generate My Moment
                        </button>
                    </div>

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center" role="alert">
                            <strong className="font-bold">Error: </strong>
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}

                    <div className="flex justify-center">
                        {isLoading && <Spinner />}
                        {generatedImage && !isLoading && <GeneratedImage imageUrl={generatedImage} />}
                    </div>
                </main>
                
                <footer className="text-center mt-16 py-6 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                        Privacy Note: Your photos are processed securely and are not stored after generation.
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default App;
