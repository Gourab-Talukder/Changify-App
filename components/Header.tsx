
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-center py-8 md:py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight">
                Changify
            </h1>
            <p className="mt-3 text-lg md:text-xl text-gray-500">
                Reconnecting You With Your Younger Self.
            </p>
        </header>
    );
};

export default Header;
