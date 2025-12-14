"use client";

import { useState, useEffect } from "react";
import { Save } from "lucide-react";

interface SEOSettings {
  page_name: string;
  meta_title: string;
  meta_description: string;
  keywords: string;
  og_title: string;
  og_description: string;
  og_image: string;
}

export default function SEOManagement() {
  const [settings, setSettings] = useState<SEOSettings[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/admin/seo");
      const data = await res.json();
      setSettings(data);
    } catch (error) {
      console.error("Error fetching SEO settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (pageName: string, field: keyof SEOSettings, value: string) => {
    const updated = settings.map((s) =>
      s.page_name === pageName ? { ...s, [field]: value } : s
    );
    setSettings(updated);
  };

  const handleSave = async (pageName: string) => {
    setSaving(pageName);
    const setting = settings.find((s) => s.page_name === pageName);
    if (!setting) return;

    try {
      await fetch("/api/admin/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(setting),
      });
    } catch (error) {
      console.error("Error saving SEO settings:", error);
    } finally {
      setSaving(null);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  const pages = ["home", "about", "portfolio", "contact", "blog"];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">SEO Management</h1>
        <p className="text-gray-600">
          Manage meta tags and SEO settings for each page
        </p>
      </div>

      <div className="space-y-6">
        {pages.map((page) => {
          const setting = settings.find((s) => s.page_name === page) || {
            page_name: page,
            meta_title: "",
            meta_description: "",
            keywords: "",
            og_title: "",
            og_description: "",
            og_image: "",
          };

          return (
            <div key={page} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold capitalize">{page} Page</h2>
                <button
                  onClick={() => handleSave(page)}
                  disabled={saving === page}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {saving === page ? "Saving..." : "Save"}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={setting.meta_title}
                    onChange={(e) =>
                      handleUpdate(page, "meta_title", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Page title for search engines"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Keywords
                  </label>
                  <input
                    type="text"
                    value={setting.keywords}
                    onChange={(e) =>
                      handleUpdate(page, "keywords", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Comma-separated keywords"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={setting.meta_description}
                    onChange={(e) =>
                      handleUpdate(page, "meta_description", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Brief description for search engines (150-160 characters)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    OG Title (Social Media)
                  </label>
                  <input
                    type="text"
                    value={setting.og_title}
                    onChange={(e) =>
                      handleUpdate(page, "og_title", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Title for social media shares"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    OG Image URL
                  </label>
                  <input
                    type="text"
                    value={setting.og_image}
                    onChange={(e) =>
                      handleUpdate(page, "og_image", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Image URL for social media"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    OG Description
                  </label>
                  <textarea
                    rows={2}
                    value={setting.og_description}
                    onChange={(e) =>
                      handleUpdate(page, "og_description", e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="Description for social media shares"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
