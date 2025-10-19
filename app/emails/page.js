"use client";

import { API } from "@/core/url";
import { useEffect, useState } from "react";

export default function EmailsPage() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmails = async () => {
    try {
      setLoading(true);
      const response = await API.get("/email");
      setEmails(response?.data);
    } catch (err) {
      setError(err.response.data.message || "Server Error");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchEmails();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Submitted Emails
        </h1>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : emails.length === 0 ? (
          <p className="text-gray-500">No emails submitted yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-medium text-gray-700 border-b">
                    #
                  </th>
                  <th className="text-left p-3 font-medium text-gray-700 border-b">
                    Email
                  </th>
                  <th className="text-left p-3 font-medium text-gray-700 border-b">
                    Submitted At
                  </th>
                </tr>
              </thead>
              <tbody>
                {emails.map((email, idx) => (
                  <tr
                    key={email.id}
                    className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="p-3 text-gray-800">{idx + 1}</td>
                    <td className="p-3 text-gray-800">{email.email}</td>
                    <td className="p-3 text-gray-600">
                      {new Date(email.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
