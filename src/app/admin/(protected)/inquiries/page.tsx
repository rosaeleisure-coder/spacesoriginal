"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, Calendar, CheckCircle, Clock, LayoutGrid, List, Filter, Download } from "lucide-react";
import { toast } from "sonner";

interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: string;
  stage: string;
  source: string;
  priority: string;
  created_at: string;
  inquiry_type: string;
}

const STAGES = [
  { id: 'new', label: 'New', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { id: 'contacted', label: 'Contacted', color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
  { id: 'meeting', label: 'Meeting', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { id: 'proposal', label: 'Proposal', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
  { id: 'won', label: 'Won', color: 'bg-green-50 border-green-200 text-green-700' },
  { id: 'lost', label: 'Lost', color: 'bg-red-50 border-red-200 text-red-700' },
];

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'list' | 'pipeline'>('list');
  const [filter, setFilter] = useState({ stage: 'all', priority: 'all', source: 'all' });

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      const res = await fetch("/api/admin/inquiries");
      const data = await res.json();
      setInquiries(data);
    } catch (error) {
      console.error("Error fetching inquiries:", error);
      toast.error("Failed to load inquiries");
    } finally {
      setLoading(false);
    }
  };

  const updateInquiry = async (id: number, updates: Partial<Inquiry>) => {
    // Optimistic update
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, ...updates } : i));

    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!res.ok) throw new Error("Failed to update");
      toast.success("Updated successfully");
    } catch (error) {
      console.error("Error updating inquiry:", error);
      toast.error("Failed to update");
      fetchInquiries(); // Revert on error
    }
  };

  const filteredInquiries = inquiries.filter((inquiry) => {
    if (filter.stage !== 'all' && inquiry.stage !== filter.stage) return false;
    if (filter.priority !== 'all' && inquiry.priority !== filter.priority) return false;
    if (filter.source !== 'all' && inquiry.source !== filter.source) return false;
    return true;
  });

  const exportCSV = () => {
    const headers = ["Name", "Email", "Phone", "Message", "Stage", "Source", "Date"];
    const csvContent = [
      headers.join(","),
      ...filteredInquiries.map(i => [
        `"${i.name}"`, i.email, i.phone || "", `"${i.message.replace(/"/g, '""')}"`, i.stage, i.source, new Date(i.created_at).toLocaleDateString()
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `inquiries_export_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading CRM data...</div>;
  }

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leads & Pipeline</h1>
          <p className="text-gray-600 mt-1">Manage your sales pipeline and tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setView('list')}
              className={`p-2 rounded-md transition-all ${view === 'list' ? 'bg-white shadow-sm text-[#a89080]' : 'text-gray-500'}`}
            >
              <List className="w-5 h-5" />
            </button>
            <button
              onClick={() => setView('pipeline')}
              className={`p-2 rounded-md transition-all ${view === 'pipeline' ? 'bg-white shadow-sm text-[#a89080]' : 'text-gray-500'}`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
          <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-700">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 text-gray-500">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        <select
          value={filter.stage}
          onChange={(e) => setFilter({ ...filter, stage: e.target.value })}
          className="text-sm border-gray-200 rounded-md focus:ring-[#a89080] focus:border-[#a89080]"
        >
          <option value="all">All Stages</option>
          {STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <select
          value={filter.source}
          onChange={(e) => setFilter({ ...filter, source: e.target.value })}
          className="text-sm border-gray-200 rounded-md focus:ring-[#a89080] focus:border-[#a89080]"
        >
          <option value="all">All Sources</option>
          <option value="Website Contact Form">Website</option>
          <option value="Direct">Direct</option>
        </select>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {view === 'list' ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-y-auto max-h-full">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Name</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Contact</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Stage</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Source</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredInquiries.map(inquiry => (
                  <tr key={inquiry.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-gray-900">{inquiry.name}</td>
                    <td className="p-4 text-gray-600">
                      <div className="flex flex-col text-sm">
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {inquiry.email}</span>
                        {inquiry.phone && <span className="flex items-center gap-1 mt-1"><Phone className="w-3 h-3" /> {inquiry.phone}</span>}
                      </div>
                    </td>
                    <td className="p-4">
                      <select
                        value={inquiry.stage || 'new'}
                        onChange={(e) => updateInquiry(inquiry.id, { stage: e.target.value })}
                        className={`text-xs px-2 py-1 rounded-full border-0 font-medium ${STAGES.find(s => s.id === (inquiry.stage || 'new'))?.color}`}
                      >
                        {STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                      </select>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{inquiry.source || 'Direct'}</td>
                    <td className="p-4 text-sm text-gray-500">{new Date(inquiry.created_at).toLocaleDateString()}</td>
                    <td className="p-4">
                      <button
                        onClick={() => window.location.href = `mailto:${inquiry.email}`}
                        className="text-gray-400 hover:text-[#a89080] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto h-full pb-4">
            {STAGES.map(stage => (
              <div key={stage.id} className="min-w-[280px] w-[300px] flex flex-col bg-gray-50 rounded-lg h-full max-h-full border border-gray-200">
                <div className={`p-3 border-b border-gray-200 font-semibold text-sm flex justify-between items-center ${stage.color.split(' ')[2]}`}>
                  {stage.label}
                  <span className="bg-white px-2 py-0.5 rounded-full text-xs shadow-sm text-gray-600">
                    {filteredInquiries.filter(i => (i.stage || 'new') === stage.id).length}
                  </span>
                </div>
                <div className="p-3 space-y-3 overflow-y-auto flex-1">
                  {filteredInquiries
                    .filter(i => (i.stage || 'new') === stage.id)
                    .map(inquiry => (
                      <div key={inquiry.id} className="bg-white p-4 rounded-md shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-gray-900">{inquiry.name}</h4>
                          <span className="text-xs text-gray-400">{new Date(inquiry.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                        </div>
                        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{inquiry.message}</p>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{inquiry.source || 'Direct'}</span>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => updateInquiry(inquiry.id, { stage: STAGES[STAGES.findIndex(s => s.id === stage.id) + 1]?.id })}
                              disabled={stage.id === 'lost'}
                              className="p-1 hover:bg-gray-100 rounded text-gray-500"
                              title="Move Forward"
                            >
                              →
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
