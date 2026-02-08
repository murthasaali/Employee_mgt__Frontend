"use client";

import { useState } from "react";
import { gql } from "@apollo/client/core";
import { useMutation } from "@apollo/client/react";

const ADD_EMPLOYEE = gql`
  mutation AddEmployee(
    $name: String!
    $position: String!
    $department: String!
    $salary: Int!
  ) {
    addEmployee(
      name: $name
      position: $position
      department: $department
      salary: $salary
    ) {
      id
      name
      position
    }
  }
`;

export default function CreateEmployeeModal({ isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    position: "",
    department: "",
    salary: "",
  });

  const [error, setError] = useState("");
  const [addEmployee, { loading }] = useMutation(ADD_EMPLOYEE);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.position || !form.department || !form.salary) {
      setError("All fields are required");
      return;
    }

    await addEmployee({
      variables: {
        name: form.name,
        position: form.position,
        department: form.department,
        salary: Number(form.salary),
      },
    });

    setForm({
      name: "",
      position: "",
      department: "",
      salary: "",
    });

    onSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      
      {/* Modal */}
      <div className="w-full max-w-md bg-gray-800/80 backdrop-blur rounded-xl shadow-2xl border border-gray-700 p-6 text-white">
        
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">
            Add New Employee
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Fill in the details below
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="John Doe"
          />

          <Input
            label="Position"
            name="position"
            value={form.position}
            onChange={handleChange}
            placeholder="Frontend Developer"
          />

          <Input
            label="Department"
            name="department"
            value={form.department}
            onChange={handleChange}
            placeholder="Engineering"
          />

          <Input
            label="Salary"
            name="salary"
            type="number"
            value={form.salary}
            onChange={handleChange}
            placeholder="50000"
          />

          {/* Error */}
          {error && (
            <p className="text-sm text-red-400">
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium disabled:opacity-50"
            >
              {loading ? "Adding..." : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* Reusable Input */
function Input({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-1">
        {label}
      </label>
      <input
        {...props}
        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
    </div>
  );
}
