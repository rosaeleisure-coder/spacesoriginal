"use client";

import Image from "next/image";
import { useState } from "react";

interface MasonryGalleryProps {
    images: string[];
}

export function MasonryGallery({ images }: MasonryGalleryProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Split images into columns for masonry effect
    // Function to distribute images into n columns
    const getColumns = (cols: number) => {
        const columns: string[][] = Array.from({ length: cols }, () => []);
        images.forEach((img, i) => {
            columns[i % cols].push(img);
        });
        return columns;
    };

    const columns3 = getColumns(3); // Desktop
    const columns2 = getColumns(2); // Tablet

    return (
        <div className="py-12 md:py-20 bg-white">
            <div className="container px-4 mx-auto">
                {/* Mobile: 1 Column (Standard Stack) */}
                <div className="grid grid-cols-1 gap-4 md:hidden">
                    {images.map((img, idx) => (
                        <div key={idx} className="relative aspect-[3/2] overflow-hidden group cursor-pointer" onClick={() => setSelectedImage(img)}>
                            <Image
                                src={img}
                                alt={`Project detail ${idx + 1}`}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>

                {/* Tablet: 2 Columns */}
                <div className="hidden md:grid lg:hidden grid-cols-2 gap-4">
                    {columns2.map((col, colIdx) => (
                        <div key={colIdx} className="flex flex-col gap-4">
                            {col.map((img, imgIdx) => (
                                <div key={imgIdx} className="relative w-full aspect-[3/2] overflow-hidden group cursor-pointer" onClick={() => setSelectedImage(img)}>
                                    <Image
                                        src={img}
                                        alt={`Project detail ${colIdx}-${imgIdx}`}
                                        width={600}
                                        height={400} // Base size, aspect ratio handled by container or image logic if varied
                                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Desktop: 3 Columns */}
                <div className="hidden lg:grid grid-cols-3 gap-6">
                    {columns3.map((col, colIdx) => (
                        <div key={colIdx} className="flex flex-col gap-6">
                            {col.map((img, imgIdx) => (
                                <div key={imgIdx} className="relative w-full overflow-hidden group cursor-pointer">
                                    {/* Alternating Aspect Ratios for "Staggered" Look: 
                                 In a real masonry with varying raw image sizes, we'd just render the image. 
                                 Since our processed images are 1200x800, they are uniform. 
                                 To fake the "magazine" staggered look, we can artificially vary the display aspect ratio 
                                 or just stick to the clean 3:2 grid as requested in dimension update. 
                                 User's design reference shows varying heights. 
                                 However, since I enforced 1200x800 crop, they are all uniform. 
                                 I will display them uniformly for consistency with the "Condition 2" requirement. 
                             */}
                                    <Image
                                        src={img}
                                        alt={`Detail ${colIdx}-${imgIdx}`}
                                        width={800}
                                        height={1200}
                                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Lightbox Modal */}
                {selectedImage && (
                    <div
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button className="absolute top-4 right-4 text-white hover:text-[#a89080] transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                        <div className="relative w-full max-w-5xl aspect-[3/2] max-h-[90vh]">
                            <Image
                                src={selectedImage}
                                alt="Enlarged view"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
