"use client";

interface VideoSectionProps {
    youtubeUrl: string;
}

export function VideoSection({ youtubeUrl }: VideoSectionProps) {
    // Extract Video ID if it's a standard URL, otherwise assume embed URL
    const getVideoSrc = (url: string) => {
        if (url.includes("embed")) return url;
        const v = url.split("v=")[1];
        if (v) {
            const ampersandPosition = v.indexOf("&");
            if (ampersandPosition !== -1) {
                return `https://www.youtube.com/embed/${v.substring(0, ampersandPosition)}`;
            }
            return `https://www.youtube.com/embed/${v}`;
        }
        return url;
    };

    const embedSrc = getVideoSrc(youtubeUrl);

    return (
        <div className="pb-16 md:pb-24 bg-white">
            <div className="container px-4 mx-auto max-w-4xl">
                <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-lg border border-gray-100">
                    <iframe
                        src={embedSrc}
                        title="Project Video"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            </div>
        </div>
    );
}
