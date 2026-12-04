import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 text-center">
            <div>
                <h1 className="text-4xl font-semibold text-gray-900">BC KW</h1>
                <p className="mt-4 text-lg text-gray-600">
                    Welcome to the applications portal.
                </p>
            </div>
        </main>
    );
}

createRoot(document.getElementById('app')).render(<App />);
