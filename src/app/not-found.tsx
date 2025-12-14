"use client";

import Link from "next/link";
import { MoveLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#f5f1ed] flex items-center justify-center p-4">
            <div className="text-center max-w-lg">
                <h1 className="font-display text-9xl font-bold text-[#a89080] mb-4">404</h1>
                <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Page Not Found</h2>
                <p className="text-gray-600 mb-8 font-body text-lg">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-[#a89080] text-white px-8 py-3 rounded-full hover:bg-[#9A7A6F] transition-colors font-medium"
                >
                    <MoveLeft className="w-5 h-5" />
                    Return Home
                </Link>
            </div>
        </div>
    );
}
