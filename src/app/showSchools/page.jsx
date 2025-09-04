"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get("/api/getSchools");
        setSchools(res.data);
      } catch (err) {
        console.error("Error fetching schools:", err);
        setError("Failed to load schools. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchools();
  }, []);

  if (loading) {
    return (
      <p className="text-center mt-10 text-xl font-semibold text-gray-700">
        Loading schools...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-10 text-xl font-semibold text-red-500">
        {error}
      </p>
    );
  }

  if (schools.length === 0) {
    return (
      <p className="text-center mt-10 text-xl font-semibold text-gray-500">
        No schools found. Please add some.
      </p>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10">
        Schools List
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {schools.map((school) => (
          <div
            key={school.id} // ✅ use DB id instead of index
            className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="h-56 bg-gray-200 flex items-center justify-center relative">
              {school.image ? (
                <img
                  src={school.image}
                  alt={school.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-gray-500 text-sm">No Image</span>
              )}
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {school.name}
              </h2>
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">Address:</span> {school.address}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-semibold">City:</span> {school.city}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">State:</span> {school.state}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
