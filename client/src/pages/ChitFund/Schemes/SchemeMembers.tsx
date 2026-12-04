
import { useNavigate, useParams } from "react-router-dom";

const schemes = [
  {
    id: "SCH001",
    name: "Monthly Gold Scheme",
    status: "Active",
    maxMembers: 20,
  },
  {
    id: "SCH002",
    name: "Premium Savings Scheme",
    status: "Active",
    maxMembers: 25,
  },
  {
    id: "SCH003",
    name: "Standard Chit Scheme",
    status: "Inactive",
    maxMembers: 15,
  },
];

// Temporary sample scheme-membership records
const schemeMembers = [
  {
    schemeId: "SCH001",
    memberId: "MEM001",
    name: "Arun Kumar",
    phone: "9876543210",
    joinDate: "01 Jan 2026",
    status: "Active",
  },
  {
    schemeId: "SCH001",
    memberId: "MEM003",
    name: "Karthik Raj",
    phone: "9876543212",
    joinDate: "10 Jan 2026",
    status: "Active",
  },
  {
    schemeId: "SCH002",
    memberId: "MEM002",
    name: "Priya Devi",
    phone: "9876543211",
    joinDate: "05 Feb 2026",
    status: "Active",
  },
  {
    schemeId: "SCH003",
    memberId: "MEM004",
    name: "Divya Lakshmi",
    phone: "9876543213",
    joinDate: "15 Mar 2025",
    status: "Active",
  },
];

function SchemeMembers() {
  const navigate = useNavigate();
  const { schemeId } = useParams();

  const scheme = schemes.find((item) => item.id === schemeId);

  const members = schemeMembers.filter(
    (member) => member.schemeId === schemeId
  );

  if (!scheme) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold">Scheme not found</h2>

        <button
          onClick={() => navigate("/chit-fund/schemes")}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Back to Schemes
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            onClick={() => navigate(`/chit-fund/schemes/${schemeId}`)}
            className="mb-3 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            ← Back to Scheme Details
          </button>

          <h1 className="text-2xl font-bold text-gray-800">
            Scheme Members
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {scheme.name} ({scheme.id})
          </p>
        </div>

        <button
          onClick={() =>
            navigate(`/chit-fund/schemes/${schemeId}/members/add`)
          }
          disabled={scheme.status !== "Active"}
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          + Add Existing Member
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Enrolled Members</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-800">
            {members.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Maximum Members</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-800">
            {scheme.maxMembers}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Available Slots</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-800">
            {Math.max(scheme.maxMembers - members.length, 0)}
          </h2>
        </div>
      </div>

      {/* Members Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Enrolled Members
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Members associated with this scheme.
          </p>
        </div>

        {members.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-3 font-semibold">Member ID</th>
                  <th className="px-5 py-3 font-semibold">Member Name</th>
                  <th className="px-5 py-3 font-semibold">Phone Number</th>
                  <th className="px-5 py-3 font-semibold">Join Date</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {members.map((member) => (
                  <tr key={member.memberId} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-700">
                      {member.memberId}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-800">
                      {member.name}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {member.phone}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {member.joinDate}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        {member.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <p className="font-medium text-gray-700">
              No members enrolled yet
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Add an existing registered member to this scheme.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SchemeMembers;
