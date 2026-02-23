"use client";

import React, { useEffect, useState } from "react";

interface LogEntry {
  id: number;
  pegawai_id: number | null;
  user_id: number | null;
  username: string | null;
  email: string | null;
  aktivitas: string;
  modul: string;
  deskripsi: string;
  method: string;
  endpoint: string;
  ip_address: string;
  user_agent: string;
  data_lama: any;
  data_baru: any;
  status: string;
  error_message: string | null;
  created_at: string;
}

interface ApiResponse {
  responseCode: string;
  responseMessage: string;
  message: string;
  data: LogEntry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

const fetchLogs = async (
  page = 1,
  limit = 10
): Promise<ApiResponse> => {
  const baseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
  const res = await fetch(
    `${baseUrl}/log-aktivitas?page=${page}&limit=${limit}`,
    { cache: "no-store" }
  );
  if (!res.ok) {
    throw new Error("Failed to load log aktivitas");
  }
  return res.json();
};

export default function Home() {
  const [logs, setLogs] = useState<ApiResponse | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    setError(null);
    fetchLogs(page, limit)
      .then((data) => {
        data.data = data.data.slice().reverse();
        setLogs(data);
      })
      .catch((err) => setError(err.message));
  }, [page, limit]);

  // fetch statistics
  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
    fetch(`${baseUrl}/log-aktivitas/statistics`, { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setStats(j.data))
      .catch(() => {});
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">Log Aktivitas</h1>

      {stats && (
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold mb-3 text-gray-800">By Modul</h2>
            <ul className="space-y-2 text-base text-gray-700">
              {stats.byModul.map((m: any) => (
                <li key={m.modul} className="flex justify-between">
                  <span className="capitalize">{m.modul.replace(/_/g, " ")}</span>
                  <span className="font-semibold text-gray-900">{m.count}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold mb-3 text-gray-800">By Aktivitas</h2>
            <ul className="space-y-2 text-base text-gray-700">
              {stats.byAktivitas.map((a: any) => (
                <li key={a.aktivitas} className="flex justify-between">
                  <span className="capitalize">{a.aktivitas.toLowerCase()}</span>
                  <span className="font-semibold text-gray-900">{a.count}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold mb-3 text-gray-800">By Status</h2>
            <ul className="space-y-2 text-base text-gray-700">
              {stats.byStatus.map((s: any) => (
                <li key={s.status} className="flex justify-between">
                  <span className="capitalize">{s.status.toLowerCase()}</span>
                  <span className="font-semibold text-gray-900">{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {error && (
        <p className="text-red-600 mb-4">Error loading data: {error}</p>
      )}

      {/* placeholder removed; limit control moved below with pagination */}

      {logs && (
        <>
          <div className="overflow-x-auto">
            <div className="bg-white shadow rounded-lg">
              <table className="table-auto w-full min-w-full border-collapse border border-gray-200 shadow-md rounded-lg">
                <thead className="bg-gray-800 text-white rounded-t-lg">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Aktivitas
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Modul
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Deskripsi
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Method
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Endpoint
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Waktu
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {logs.data.map((log, idx) => (
                    <tr
                      key={log.id}
                      className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}
                    >
                      <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap border-b border-gray-200">
                        {log.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap border-b border-gray-200">
                        {log.aktivitas}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap border-b border-gray-200">
                        {log.modul}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-200">
                        {log.deskripsi}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap border-b border-gray-200">
                        {log.method}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap border-b border-gray-200">
                        {log.endpoint}
                      </td>
                      <td className="px-6 py-4 text-sm border-b border-gray-200">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            log.status === "SUCCESS"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap border-b border-gray-200">
                        {new Date(log.created_at).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700 border-b border-gray-200">
                        <details>
                          <summary className="text-blue-600 cursor-pointer underline">
                            view
                          </summary>
                          <pre className="text-xs whitespace-pre-wrap mt-2">
                            {JSON.stringify(log, null, 2)}
                          </pre>
                        </details>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <button
              className="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <span className="text-sm text-zinc-600">
              page {logs.pagination.page} of {logs.pagination.totalPages}
            </span>
            <button
              className="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
              disabled={page === logs.pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
            <div className="ml-auto flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Show</span>
              <div className="relative">
                <select
                  id="limit"
                  value={limit}
                  onChange={(e) => setLimit(Number(e.target.value))}
                  className="appearance-none w-20 py-2 px-3 border border-gray-300 bg-black text-white text-sm rounded focus:outline-none"
                >
                  {[5, 10, 20, 50, 100].map((n) => (
                    <option key={n} value={n} className="bg-black text-white">
                      {n}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <span className="text-sm text-gray-600">entries</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
