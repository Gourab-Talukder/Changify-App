import React from 'react';
import { PoseStyle, LightingTone, Background } from '../types';

interface OptionButtonProps<T> {
    value: T;
    currentValue: T;
    onClick: (value: T) => void;
    children: React.ReactNode;
}

const OptionButton = <T,>({ value, currentValue, onClick, children }: OptionButtonProps<T>) => {
    const isSelected = value === currentValue;
    return (
        <button
            type="button"
            onClick={() => onClick(value)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                isSelected 
                ? 'bg-indigo-600 text-white shadow-sm' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
        >
            {children}
        </button>
    );
};

interface ControlPanelProps {
    pose: PoseStyle;
    setPose: (pose: PoseStyle) => void;
    lighting: LightingTone;
    setLighting: (lighting: LightingTone) => void;
    background: Background;
    setBackground: (background: Background) => void;
    isDisabled: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ pose, setPose, lighting, setLighting, background, setBackground, isDisabled }) => {
    return (
        <div className={`w-full p-6 bg-white rounded-lg shadow-md space-y-6 transition-opacity duration-300 ${isDisabled ? 'opacity-50 pointer-events-none' : ''}`}>
            <div>
                <h4 className="font-semibold mb-3 text-gray-600">Pose Style</h4>
                <div className="flex flex-wrap gap-2">
                    {Object.values(PoseStyle).map(p => (
                        // FIX: Explicitly provide the generic type to OptionButton to fix type inference issue.
                        <OptionButton<PoseStyle> key={p} value={p} currentValue={pose} onClick={setPose}>{p}</OptionButton>
                    ))}
                </div>
            </div>
            <div>
                <h4 className="font-semibold mb-3 text-gray-600">Lighting Tone</h4>
                <div className="flex flex-wrap gap-2">
                    {Object.values(LightingTone).map(l => (
                         // FIX: Explicitly provide the generic type to OptionButton to fix type inference issue.
                         <OptionButton<LightingTone> key={l} value={l} currentValue={lighting} onClick={setLighting}>{l}</OptionButton>
                    ))}
                </div>
            </div>
            <div>
                <h4 className="font-semibold mb-3 text-gray-600">Background</h4>
                <div className="flex flex-wrap gap-2">
                    {Object.values(Background).map(b => (
                         // FIX: Explicitly provide the generic type to OptionButton to fix type inference issue.
                         <OptionButton<Background> key={b} value={b} currentValue={background} onClick={setBackground}>{b}</OptionButton>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
