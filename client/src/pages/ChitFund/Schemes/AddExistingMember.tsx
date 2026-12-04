
import { useMemo, useState } from "react";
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

// Temporary central member records
const registeredMembers = [
  {
    id: "MEM001",
    name: "Arun Kumar",
    phone: "9876543210",
    email: "arun@example.com",
  },
  {
    id: "MEM002",
    name: "Priya Devi",
    phone: "9876543211",
    email: "priya@example.com",
  },
  {
    id: "MEM003",
    name: "Karthik Raj",
    phone: "9876543212",
    email: "karthik@example.com",
  },
  {
    id: "MEM004",
    name: "Divya Lakshmi",
    phone: "9876543213",
    email: "divya@example.com",
  },
];

// Temporary existing scheme memberships
const existingMemberships = [
  { schemeId: "SCH001", memberId: "MEM001" },
  { schemeId: "SCH001", memberId: "MEM003" },
  { schemeId: "SCH002", memberId: "MEM002" },
  { schemeId: "SCH003", memberId: "MEM004" },
];

function AddExistingMember() {
  const navigate = useNavigate();
  const { schemeId } = useParams();

  const [selectedMemberId, setSelectedMemberId] = useState("");
  const [joinDate, setJoinDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const scheme = schemes.find((item) => item.id === schemeId);

  const enrolledMembers = existingMemberships.filter(
    (membership) => membership.schemeId === schemeId
  );

  const availableSlots = scheme
    ? Math.max(scheme.maxMembers - enrolledMembers.length, 0)
    : 0;

  const availableMembers = useMemo(() => {
    return registeredMembers.filter(
      (member) =>
        !existingMemberships.some(
          (membership) =>
            membership.schemeId === schemeId &&
            membership.memberId === member.id
        )
    );
  }, [schemeId]);

  const selectedMember = registeredMembers.find(
    (member) => member.id === selectedMemberId
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedMemberId) {
      alert("Please select a member.");
      return;
    }

    if (!scheme || scheme.status !== "Active") {
      alert("Members can only be added to active schemes.");
      return;
    }

    if (availableSlots <= 0) {
      alert("This scheme has reached its maximum member capacity.");
      return;
    }

    alert(
      `${selectedMember?.name} selected successfully for ${scheme.name}.\n\nThis is a frontend demo. The membership has not been saved.`
    );

    navigate(`/chit-fund/schemes/${schemeId}/members`);
  };

  if (!scheme) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Scheme not found
        </h2>

        <button
          onClick={() => navigate("/chit-fund/schemes")}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Back to Schemes
        </button>
      </div>
    );
  }

  if (scheme.status !== "Active") {
    return (
      <div className="space-y-4 p-6">
        <button
          onClick={() => navigate(`/chit-fund/schemes/${schemeId}/members`)}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          ← Back to Scheme Members
        </button>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h1 className="text-xl font-semibold text-gray-800">
            Scheme is Inactive
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Members cannot be added to an inactive scheme.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate(`/chit-fund/schemes/${schemeId}/members`)}
          className="mb-3 text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          ← Back to Scheme Members
        </button>

        <h1 className="text-2xl font-bold text-gray-800">
          Add Existing Member
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Select a registered member to associate with this scheme.
        </p>
      </div>

      {/* Scheme Information */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">
          Scheme Information
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-gray-500">Scheme ID</p>
            <p className="mt-1 font-medium text-gray-800">{scheme.id}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Scheme Name</p>
            <p className="mt-1 font-medium text-gray-800">{scheme.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Available Slots</p>
            <p className="mt-1 font-medium text-gray-800">
              {availableSlots} / {scheme.maxMembers}
            </p>
          </div>
        </div>
      </div>

      {/* Member Selection Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Member Selection
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose from members already registered in the business.
          </p>
        </div>

        <div>
          <label
            htmlFor="member"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Select Member <span className="text-red-500">*</span>
          </label>

          <select
            id="member"
            value={selectedMemberId}
            onChange={(event) => setSelectedMemberId(event.target.value)}
            required
            disabled={availableSlots <= 0 || availableMembers.length === 0}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
          >
            <option value="">Choose a registered member</option>

            {availableMembers.map((member) => (
              <option key={member.id} value={member.id}>
                {member.id} - {member.name}
              </option>
            ))}
          </select>

          {availableMembers.length === 0 && (
            <p className="mt-2 text-sm text-amber-600">
              All currently registered members are already associated with
              this scheme.
            </p>
          )}

          {availableSlots <= 0 && (
            <p className="mt-2 text-sm text-red-600">
              This scheme has reached its maximum capacity.
            </p>
          )}
        </div>

        {/* Selected Member Details */}
        {selectedMember && (
          <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            <h3 className="font-semibold text-gray-800">
              Selected Member Details
            </h3>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs text-gray-500">Member ID</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedMember.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Member Name</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedMember.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Phone Number</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedMember.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                  {selectedMember.email}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Join Date */}
        <div>
          <label
            htmlFor="joinDate"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Scheme Join Date <span className="text-red-500">*</span>
          </label>

          <input
            id="joinDate"
            type="date"
            value={joinDate}
            onChange={(event) => setJoinDate(event.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-1/2"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() =>
              navigate(`/chit-fund/schemes/${schemeId}/members`)
            }
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={!selectedMemberId || availableSlots <= 0}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Add Member to Scheme
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddExistingMember;
