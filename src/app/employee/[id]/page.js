"use client";

import { useQuery, useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client/core";
import { useParams, useRouter } from "next/navigation";

/* ================== GRAPHQL ================== */
const GET_EMPLOYEE_DETAILS = gql`
  query GetEmployeeDetails($id: ID!) {
    getEmployeeDetails(id: $id) {
      id
      name
      position
      department
      salary
    }
  }
`;

const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id) {
      id
    }
  }
`;

/* ================== COMPONENT ================== */
export default function EmployeeDetailsPage() {
  const { id } = useParams(); // Get employee ID from route
  const router = useRouter();

  // 1️⃣ Fetch employee details
  const { data, loading, error } = useQuery(GET_EMPLOYEE_DETAILS, {
    variables: { id },
  });

  // 2️⃣ Delete employee mutation (pass variables on call)
  const [deleteEmployee, { loading: deleting }] = useMutation(
    DELETE_EMPLOYEE,
    {
      onCompleted: () => {
        alert("Employee deleted successfully!");
        router.push("/dashboard"); // go back after deletion
      },
      onError: (err) => {
        console.error(err);
        alert("Failed to delete employee");
      },
    }
  );

  if (loading) return <p>Loading employee details...</p>;
  if (error) return <p>Error loading employee.</p>;

  const employee = data.getEmployeeDetails;

  if (!employee) return <p>Employee not found.</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employee Details</h1>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Position:</strong> {employee.position}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Salary:</strong> ₹ {employee.salary}</p>

      <div className="mt-6 flex gap-4">
        {/* Back Button */}
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-gray-400 px-4 py-2 rounded"
        >
          ← Back
        </button>

        {/* Delete Button */}
        <button
          onClick={() => {
            if (
              confirm(`Are you sure you want to delete ${employee.name}?`)
            ) {
              deleteEmployee({ variables: { id: employee.id } });
            }
          }}
          disabled={deleting}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          {deleting ? "Deleting..." : "Delete Employee"}
        </button>
      </div>
    </div>
  );
}
