"use client";

import { useState, useEffect } from "react";
import { Trash2, Upload, MoveUp, MoveDown } from "lucide-react";

interface SliderImage {
  id: number;
  image_url: string;
  title: string;
  subtitle: string;
  order_position: number;
  is_active: number;
}

export default function SlidersManagement() {
  const [sliders, setSliders] = useState<SliderImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image_url: "",
  });

  useEffect(() => {
    fetchSliders();
  }, []);

  const fetchSliders = async () => {
    try {
      const res = await fetch("/api/admin/sliders");
      const data = await res.json();
      setSliders(data);
    } catch (error) {
      console.error("Error fetching sliders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formDataUpload = new FormData();
    formDataUpload.append("file", file);
    formDataUpload.append("type", "sliders");

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formDataUpload,
      });
      const data = await res.json();
      setFormData({ ...formData, image_url: data.url });
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image_url) return;

    try {
      const res = await fetch("/api/admin/sliders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        fetchSliders();
        setFormData({ title: "", subtitle: "", image_url: "" });
      }
    } catch (error) {
      console.error("Error creating slider:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this slider image?")) return;
    try {
      await fetch(`/api/admin/sliders/${id}`, { method: "DELETE" });
      fetchSliders();
    } catch (error) {
      console.error("Error deleting slider:", error);
    }
  };

  const handleReorder = async (id: number, direction: "up" | "down") => {
    try {
      await fetch(`/api/admin/sliders/${id}/reorder`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ direction }),
      });
      fetchSliders();
    } catch (error) {
      console.error("Error reordering slider:", error);
    }
  };

  const toggleActive = async (id: number, isActive: number) => {
    try {
      await fetch(`/api/admin/sliders/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_active: isActive === 1 ? 0 : 1 }),
      });
      fetchSliders();
    } catch (error) {
      console.error("Error toggling slider:", error);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Hero Slider Management</h1>
        <p className="text-gray-600">Manage homepage slider images</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Add New Slide</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Optional slide title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) =>
                    setFormData({ ...formData, subtitle: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Optional subtitle"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Image</label>
                {formData.image_url && (
                  <img
                    src={formData.image_url}
                    alt="Preview"
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                )}
                <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg flex items-center justify-center gap-2">
                  <Upload className="w-4 h-4" />
                  {uploading ? "Uploading..." : "Upload Image"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={!formData.image_url}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Add Slide
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">All Slides ({sliders.length})</h2>
            </div>
            <div className="divide-y">
              {sliders.map((slider, index) => (
                <div key={slider.id} className="p-6 hover:bg-gray-50">
                  <div className="flex gap-4">
                    <img
                      src={slider.image_url}
                      alt={slider.title}
                      className="w-48 h-32 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">
                        {slider.title || "Untitled"}
                      </h3>
                      {slider.subtitle && (
                        <p className="text-gray-600 mt-1">{slider.subtitle}</p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm text-gray-500">
                          Position: {slider.order_position}
                        </span>
                        <button
                          onClick={() => toggleActive(slider.id, slider.is_active)}
                          className={`text-xs px-2 py-1 rounded ${
                            slider.is_active === 1
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {slider.is_active === 1 ? "Active" : "Inactive"}
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      {index > 0 && (
                        <button
                          onClick={() => handleReorder(slider.id, "up")}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                        >
                          <MoveUp className="w-4 h-4" />
                        </button>
                      )}
                      {index < sliders.length - 1 && (
                        <button
                          onClick={() => handleReorder(slider.id, "down")}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                        >
                          <MoveDown className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(slider.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
