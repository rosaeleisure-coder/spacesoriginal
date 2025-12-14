"use client";

import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong!</h2>
                <p className="text-gray-600 mb-6">
                    An unexpected error occurred in the admin panel.
                </p>
                <button
                    onClick={() => reset()}
                    className="bg-[#a89080] text-white px-6 py-2 rounded-lg hover:bg-[#9A7A6F] transition-colors"
                >
                    Try again
                </button>
            </div>
        </div>
    );
}
