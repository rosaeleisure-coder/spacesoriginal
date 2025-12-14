"use client";

import Link from "next/link";
import Image from "next/image";
import { PortfolioItem } from "@/lib/data";

interface RelatedProjectsProps {
    currentId: number;
    projects: PortfolioItem[];
}

export function RelatedProjects({ currentId, projects }: RelatedProjectsProps) {
    // Get 3 projects that aren't the current one
    const related = projects
        .filter((p) => p.id !== currentId)
        .slice(0, 3);

    return (
        <div className="py-20 border-t border-gray-100">
            <div className="container px-4 mx-auto">
                <h3 className="text-sm font-uppercase tracking-[0.2em] text-gray-500 mb-10 text-center">MORE PROJECTS</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {related.map((project) => (
                        <Link key={project.id} href={`/portfolio/${project.id}`} className="group block">
                            <div className="relative aspect-[4/3] overflow-hidden mb-4 bg-gray-100">
                                <Image
                                    src={project.featured_image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <h4 className="text-lg font-light text-[#2C2C2C] group-hover:text-[#a89080] transition-colors">{project.title}</h4>
                            <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{project.category}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
