"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Edit, Plus } from "lucide-react";

interface Portfolio {
  id: number;
  title: string;
  category: string;
  location: string;
  description: string;
  area: string;
  year: string;
  details: string;
  featured_image: string | null;
  created_at: string;
  image_count: number;
}

export default function PortfoliosPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    try {
      const res = await fetch("/api/admin/portfolios");
      const data = await res.json();
      setPortfolios(data);
    } catch (error) {
      console.error("Error fetching portfolios:", error);
    } finally {
      setLoading(false);
    }
  };

  const deletePortfolio = async (id: number) => {
    if (!confirm("Are you sure you want to delete this portfolio?")) return;

    try {
      const res = await fetch(`/api/admin/portfolios/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        fetchPortfolios();
      }
    } catch (error) {
      console.error("Error deleting portfolio:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-lg text-gray-600">Loading portfolios...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Portfolio Projects</h1>
          <p className="text-gray-600 mt-2">Manage your portfolio projects</p>
        </div>
        <Link
          href="/admin/portfolios/create"
          className="flex items-center gap-2 bg-[#a89080] hover:bg-[#9A7A6F] text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New Project
        </Link>
      </div>

      {portfolios.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-4">No portfolio projects yet</p>
          <Link
            href="/admin/portfolios/create"
            className="text-[#a89080] hover:underline"
          >
            Create your first project
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((portfolio) => (
            <div
              key={portfolio.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 bg-gray-200">
                {portfolio.featured_image ? (
                  <Image
                    src={portfolio.featured_image}
                    alt={portfolio.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400">
                    No Image
                  </div>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="inline-block px-2 py-1 bg-[#a89080]/10 text-[#a89080] text-xs font-medium rounded mb-2">
                      {portfolio.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {portfolio.title}
                    </h3>
                    <p className="text-sm text-gray-600">{portfolio.location}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                  {portfolio.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <span>{portfolio.area}</span>
                  <span>{portfolio.year}</span>
                  <span>{portfolio.image_count} images</span>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/admin/portfolios/edit/${portfolio.id}`}
                    className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </Link>
                  <button
                    onClick={() => deletePortfolio(portfolio.id)}
                    className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
