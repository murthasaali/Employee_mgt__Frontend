"use client";

import { useQuery, gql } from "@apollo/client";
import { useState } from "react";
import Link from "next/link";
import CreateEmployeeModal from "./components/CreateEmployeeModal";
import DashboardSkeleton from "./components/";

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

export default function Dashboard() {
  const { data, loading, error, refetch } = useQuery(GET_EMPLOYEES);

  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("All");

  const employees = data?.getAllEmployees ?? [];

  const positions = ["All", ...new Set(employees.map((e) => e.position))];

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.position.toLowerCase().includes(search.toLowerCase());

    const matchesPosition =
      selectedPosition === "All" || emp.position === selectedPosition;

    return matchesSearch && matchesPosition;
  });

  if (loading) return <DashboardSkeleton />;

  if (error)
    return (
      <div className="min-h-screen bg-gray-950 p-6 text-red-500">
        Error loading employees
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Employee Dashboard</h1>

        <button
          onClick={() => setOpenModal(true)}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          + Add Employee
        </button>
      </div>

      {/* FILTER */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="bg-gray-800 px-3 py-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="bg-gray-800 px-3 py-2 rounded"
          value={selectedPosition}
          onChange={(e) => setSelectedPosition(e.target.value)}
        >
          {positions.map((pos) => (
            <option key={pos}>{pos}</option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <table className="w-full bg-gray-800 rounded">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="text-left p-3">Name</th>
            <th className="text-left p-3">Position</th>
            <th className="text-right p-3">Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center p-6 text-gray-400">
                No employees found
              </td>
            </tr>
          ) : (
            filteredEmployees.map((emp) => (
              <tr key={emp.id} className="border-b border-gray-700">
                <td className="p-3">{emp.name}</td>
                <td className="p-3">{emp.position}</td>
                <td className="p-3 text-right">
                  <Link
                    href={`/employee/${emp.id}`}
                    className="text-blue-400"
                  >
                    View →
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* MODAL */}
      <CreateEmployeeModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={refetch}
      />
    </div>
  );
}
