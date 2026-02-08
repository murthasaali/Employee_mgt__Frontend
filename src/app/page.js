"use client";

import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client/core";
import Link from "next/link";
import { useState } from "react";
import CreateEmployeeModal from "./components/CreateEmployeeModal";
import DashboardSkeleton from "./components/dashboardSkeleton";

/* ================== GRAPHQL ================== */
const GET_EMPLOYEES = gql`
  query {
    getAllEmployees {
      id
      name
      position
    }
  }
`;

/* ================== MAIN COMPONENT ================== */
export default function Dashboard() {
  const { data, loading, error, refetch } = useQuery(GET_EMPLOYEES);

  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("All");

  /* ---------- LOADING ---------- */
  if (loading) return <DashboardSkeleton />;

  /* ---------- ERROR ---------- */
  if (error)
    return (
      <div className="min-h-screen bg-gray-950 p-6 text-red-500">
        Error loading employees
      </div>
    );

  const employees = data.getAllEmployees;

  const positions = ["All", ...new Set(employees.map((e) => e.position))];

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.position.toLowerCase().includes(search.toLowerCase());

    const matchesPosition =
      selectedPosition === "All" || emp.position === selectedPosition;

    return matchesSearch && matchesPosition;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-950 text-white p-6">
      
      {/* ================= HEADER ================= */}
      <div className="bg-gray-800/60 backdrop-blur rounded-xl p-6 mb-6 shadow-lg border border-gray-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Employee Dashboard
            </h1>
            <p className="text-gray-400 mt-1 text-sm">
              Manage and view all employees in one place
            </p>
          </div>

          <button
            onClick={() => setOpenModal(true)}
            className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2.5 rounded-lg font-medium shadow"
          >
            + Add Employee
          </button>
        </div>
      </div>

      {/* ================= STATS + FILTERS ================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        
        {/* Stats */}
        <div className="bg-gray-800 rounded-lg px-4 py-3 border border-gray-700">
          <p className="text-sm text-gray-400">Total Employees</p>
          <p className="text-2xl font-bold">{employees.length}</p>
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search by name or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-700 rounded-lg px-4 py-2 text-sm bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />

          <select
            value={selectedPosition}
            onChange={(e) => setSelectedPosition(e.target.value)}
            className="bg-gray-800 text-white border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {positions.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-gray-800/60 backdrop-blur rounded-xl shadow-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto max-h-[65vh]">
          <table className="min-w-full text-sm">
            <thead className="sticky top-0 bg-gray-700 z-10">
              <tr>
                <th className="text-left px-6 py-3 font-semibold">Name</th>
                <th className="text-left px-6 py-3 font-semibold">Position</th>
                <th className="text-right px-6 py-3 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center py-10 text-gray-400">
                    No employees found 👀
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="border-t border-gray-700 hover:bg-gray-700/40 transition"
                  >
                    <td className="px-6 py-4 font-medium">{emp.name}</td>
                    <td className="px-6 py-4 text-gray-400">
                      {emp.position}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/employee/${emp.id}`}
                        className="text-blue-400 hover:text-blue-300 font-medium"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      <CreateEmployeeModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={refetch}
      />
    </div>
  );
}

/* ================== SKELETON LOADER ================== */

