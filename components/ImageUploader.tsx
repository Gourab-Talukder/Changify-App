
import React, { useRef } from 'react';

interface ImageUploaderProps {
    id: string;
    title: string;
    onImageUpload: (file: File) => void;
    imagePreviewUrl: string | null;
}

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

const ImageUploader: React.FC<ImageUploaderProps> = ({ id, title, onImageUpload, imagePreviewUrl }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageUpload(file);
        }
    };

    const handleClick = () => {
        inputRef.current?.click();
    };

    return (
        <div className="w-full">
            <h3 className="text-lg font-semibold text-gray-700 mb-2 text-center">{title}</h3>
            <div
                onClick={handleClick}
                className="relative aspect-square w-full bg-white rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-300 group overflow-hidden"
            >
                <input
                    ref={inputRef}
                    id={id}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                />
                {imagePreviewUrl ? (
                    <img src={imagePreviewUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                    <div className="text-center">
                        <UploadIcon />
                        <p className="mt-2 text-sm text-gray-500">Click to upload photo</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploader;
