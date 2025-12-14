"use client";

import { useState, useEffect } from "react";
import { History, User, FileText, Calendar } from "lucide-react";

interface Log {
    id: number;
    user_name: string;
    action: string;
    details: string;
    entity_type: string;
    created_at: string;
}

export default function ActivityLogsPage() {
    const [logs, setLogs] = useState<Log[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const res = await fetch("/api/admin/activity");
            const data = await res.json();
            setLogs(data);
        } catch (error) {
            console.error("Error fetching logs:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading activity...</div>;
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Activity Logs</h1>
                <p className="text-gray-600 mt-2">Audit trail of system actions</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="divide-y divide-gray-100">
                    {logs.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">No activity recorded yet</div>
                    ) : (
                        logs.map((log) => (
                            <div key={log.id} className="p-4 hover:bg-gray-50 transition-colors flex items-start gap-4">
                                <div className="bg-gray-100 p-2 rounded-full mt-1">
                                    <History className="w-4 h-4 text-gray-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <p className="text-gray-900 font-medium">{log.action}</p>
                                        <span className="text-xs text-gray-500 whitespace-nowrap flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(log.created_at).toLocaleString()}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <User className="w-3 h-3" />
                                            {log.user_name || 'System / Guest'}
                                        </span>
                                        {log.entity_type && (
                                            <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-full">
                                                <FileText className="w-3 h-3" />
                                                {log.entity_type}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
