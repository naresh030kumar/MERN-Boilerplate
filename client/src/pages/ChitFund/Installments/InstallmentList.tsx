
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

type Installment = {
  id: string;
  memberId: string;
  memberName: string;
  schemeName: string;
  period: string;
  amount: number;
  dueDate: string;
  paidDate: string | null;
};

type InstallmentStatus =
  | "Paid"
  | "Upcoming"
  | "Due Today"
  | "Overdue";

type ViewType = "All" | "Previous Due" | "Paid" | "Outstanding";

// Temporary sample data
const installments: Installment[] = [
  {
    id: "INS001",
    memberId: "MEM001",
    memberName: "Arun Kumar",
    schemeName: "Monthly Gold Scheme",
    period: "November 2026",
    amount: 5000,
    dueDate: "2026-11-05",
    paidDate: "2026-11-04",
  },
  {
    id: "INS002",
    memberId: "MEM002",
    memberName: "Priya Devi",
    schemeName: "Premium Savings Scheme",
    period: "November 2026",
    amount: 10000,
    dueDate: "2026-11-10",
    paidDate: null,
  },
  {
    id: "INS003",
    memberId: "MEM003",
    memberName: "Karthik Raj",
    schemeName: "Monthly Gold Scheme",
    period: "November 2026",
    amount: 5000,
    dueDate: "2026-11-05",
    paidDate: null,
  },
  {
    id: "INS004",
    memberId: "MEM004",
    memberName: "Divya Lakshmi",
    schemeName: "Standard Chit Scheme",
    period: "November 2026",
    amount: 3000,
    dueDate: "2026-11-15",
    paidDate: "2026-11-14",
  },
];

const schemes = [
  "Monthly Gold Scheme",
  "Premium Savings Scheme",
  "Standard Chit Scheme",
];

const formatDate = (date: string) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (amount: number) => {
  return `₹${amount.toLocaleString("en-IN")}`;
};

const getLocalDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getInstallmentStatus = (
  installment: Installment,
  today: string
): InstallmentStatus => {
  if (installment.paidDate) {
    return "Paid";
  }

  if (installment.dueDate < today) {
    return "Overdue";
  }

  if (installment.dueDate === today) {
    return "Due Today";
  }

  return "Upcoming";
};

function InstallmentList() {
  const navigate = useNavigate();

  const today = getLocalDate();

  const [activeView, setActiveView] = useState<ViewType>("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedMember, setSelectedMember] = useState("All");

  // Add calculated status and balance to each installment
  const installmentRecords = useMemo(() => {
    return installments.map((item) => {
      const status = getInstallmentStatus(item, today);
      const paidAmount = item.paidDate ? item.amount : 0;
      const outstandingAmount = item.amount - paidAmount;

      return {
        ...item,
        status,
        paidAmount,
        outstandingAmount,
      };
    });
  }, [today]);

  // Summary calculations
  const totalInstallments = installmentRecords.length;

  const paidInstallments = installmentRecords.filter(
    (item) => item.status === "Paid"
  );

  const previousDueInstallments = installmentRecords.filter(
    (item) => item.status === "Overdue"
  );

  const outstandingInstallments = installmentRecords.filter(
    (item) => item.outstandingAmount > 0
  );

  const upcomingInstallments = installmentRecords.filter(
    (item) =>
      item.status === "Upcoming" || item.status === "Due Today"
  );

  const totalScheduledAmount = installmentRecords.reduce(
    (total, item) => total + item.amount,
    0
  );

  const totalPaidAmount = installmentRecords.reduce(
    (total, item) => total + item.paidAmount,
    0
  );

  const totalOutstandingAmount = installmentRecords.reduce(
    (total, item) => total + item.outstandingAmount,
    0
  );

  const totalOverdueAmount = previousDueInstallments.reduce(
    (total, item) => total + item.outstandingAmount,
    0
  );

  // Member-wise tracking
  const members = Array.from(
    new Map(
      installmentRecords.map((item) => [
        item.memberId,
        {
          id: item.memberId,
          name: item.memberName,
        },
      ])
    ).values()
  );

  const selectedMemberRecords = installmentRecords.filter(
    (item) =>
      selectedMember === "All" ||
      item.memberId === selectedMember
  );

  const memberPaidAmount = selectedMemberRecords.reduce(
    (total, item) => total + item.paidAmount,
    0
  );

  const memberOutstandingAmount = selectedMemberRecords.reduce(
    (total, item) => total + item.outstandingAmount,
    0
  );

  const memberOverdueCount = selectedMemberRecords.filter(
    (item) => item.status === "Overdue"
  ).length;

  const memberPaidCount = selectedMemberRecords.filter(
    (item) => item.status === "Paid"
  ).length;

  // Filter installment records
  const filteredInstallments = useMemo(() => {
    return installmentRecords.filter((item) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        item.id.toLowerCase().includes(search) ||
        item.memberId.toLowerCase().includes(search) ||
        item.memberName.toLowerCase().includes(search);

      const matchesScheme =
        selectedScheme === "All" ||
        item.schemeName === selectedScheme;

      const matchesStatus =
        selectedStatus === "All" ||
        item.status === selectedStatus;

      const matchesMember =
        selectedMember === "All" ||
        item.memberId === selectedMember;

      let matchesView = true;

      if (activeView === "Previous Due") {
        matchesView = item.status === "Overdue";
      } else if (activeView === "Paid") {
        matchesView = item.status === "Paid";
      } else if (activeView === "Outstanding") {
        matchesView = item.outstandingAmount > 0;
      }

      return (
        matchesSearch &&
        matchesScheme &&
        matchesStatus &&
        matchesMember &&
        matchesView
      );
    });
  }, [
    installmentRecords,
    searchTerm,
    selectedScheme,
    selectedStatus,
    selectedMember,
    activeView,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedScheme("All");
    setSelectedStatus("All");
    setSelectedMember("All");
    setActiveView("All");
  };

  const getStatusStyle = (status: InstallmentStatus) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-700";
      case "Upcoming":
        return "bg-blue-100 text-blue-700";
      case "Due Today":
        return "bg-yellow-100 text-yellow-700";
      case "Overdue":
        return "bg-red-100 text-red-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const viewOptions: {
    label: ViewType;
    count: number;
  }[] = [
    {
      label: "All",
      count: totalInstallments,
    },
    {
      label: "Previous Due",
      count: previousDueInstallments.length,
    },
    {
      label: "Paid",
      count: paidInstallments.length,
    },
    {
      label: "Outstanding",
      count: outstandingInstallments.length,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/chit-fund")}
            className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            ← Back to Chit Fund
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Installment Management
            </h1>

            <p className="mt-2 text-slate-500">
              Track member installment schedules, previous dues,
              payments, and outstanding balances.
            </p>
          </div>
        </div>

        {/* Financial Summary */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Scheduled Amount
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-800">
              {formatAmount(totalScheduledAmount)}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {totalInstallments} installments
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Collected
            </p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {formatAmount(totalPaidAmount)}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {paidInstallments.length} paid installments
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Outstanding Amount
            </p>
            <h2 className="mt-2 text-2xl font-bold text-orange-600">
              {formatAmount(totalOutstandingAmount)}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {outstandingInstallments.length} unpaid installments
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Previous Due Amount
            </p>
            <h2 className="mt-2 text-2xl font-bold text-red-600">
              {formatAmount(totalOverdueAmount)}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {previousDueInstallments.length} overdue installments
            </p>
          </div>

        </div>

        {/* Installment Views */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <h2 className="mb-1 text-lg font-semibold text-slate-800">
            Installment Overview
          </h2>

          <p className="mb-5 text-sm text-slate-500">
            Select a category to view the relevant installment records.
          </p>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {viewOptions.map((view) => (
              <button
                key={view.label}
                onClick={() => setActiveView(view.label)}
                className={`rounded-xl border p-4 text-left transition ${
                  activeView === view.label
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <p className="text-sm font-medium text-slate-600">
                  {view.label === "Previous Due"
                    ? "Previous Due Installments"
                    : view.label === "Paid"
                    ? "Paid Installments"
                    : view.label === "Outstanding"
                    ? "Outstanding Installments"
                    : "All Installments"}
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-800">
                  {view.count}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-sm text-blue-700">
                Upcoming / Due Today
              </p>
              <p className="mt-1 text-xl font-bold text-blue-800">
                {upcomingInstallments.length}
              </p>
            </div>

            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-sm text-red-700">
                Overdue Installments
              </p>
              <p className="mt-1 text-xl font-bold text-red-800">
                {previousDueInstallments.length}
              </p>
            </div>
          </div>

        </div>


        {/* Search and Filters */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-800">
              Search and Filters
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Find installment records using member details, scheme, or status.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">

            {/* Search */}
            <div>
              <label
                htmlFor="installmentSearch"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Search Installment
              </label>

              <input
                id="installmentSearch"
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search ID or member..."
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Scheme Filter */}
            <div>
              <label
                htmlFor="installmentScheme"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Filter by Scheme
              </label>

              <select
                id="installmentScheme"
                value={selectedScheme}
                onChange={(event) => setSelectedScheme(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All Schemes</option>

                {schemes.map((scheme) => (
                  <option key={scheme} value={scheme}>
                    {scheme}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label
                htmlFor="installmentStatus"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Filter by Status
              </label>

              <select
                id="installmentStatus"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Due Today">Due Today</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>

          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-500">
              Active View: <span className="font-semibold text-slate-700">{activeView}</span>
            </p>

            <button
              onClick={clearFilters}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Clear Filters
            </button>
          </div>

        </div>

        {/* Installment Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Installment Records
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Showing {filteredInstallments.length} of {totalInstallments} installments
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">ID</th>
                  <th className="px-5 py-4 font-semibold">Member</th>
                  <th className="px-5 py-4 font-semibold">Scheme</th>
                  <th className="px-5 py-4 font-semibold">Period</th>
                  <th className="px-5 py-4 font-semibold">Due Date</th>
                  <th className="px-5 py-4 font-semibold">Amount</th>
                  <th className="px-5 py-4 font-semibold">Paid</th>
                  <th className="px-5 py-4 font-semibold">Outstanding</th>
                  <th className="px-5 py-4 font-semibold">Paid Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">

                {filteredInstallments.length > 0 ? (
                  filteredInstallments.map((item) => (
                    <tr
                      key={item.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {item.id}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-800">
                          {item.memberName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.memberId}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {item.schemeName}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {item.period}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(item.dueDate)}
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-800">
                        {formatAmount(item.amount)}
                      </td>

                      <td className="px-5 py-4 font-medium text-green-700">
                        {formatAmount(item.paidAmount)}
                      </td>

                      <td className="px-5 py-4 font-medium text-orange-700">
                        {formatAmount(item.outstandingAmount)}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {item.paidDate
                          ? formatDate(item.paidDate)
                          : "-"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            item.status
                          )}`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="px-5 py-12 text-center">
                      <p className="font-semibold text-slate-700">
                        No installments found
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Try changing your search or filter criteria.
                      </p>
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>


          
          {/* Member-wise Tracking */}
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-800">
              Member-wise Installment Tracking
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Select a member to view their payment history and outstanding dues.
            </p>
          </div>

          <div className="max-w-md">
            <label
              htmlFor="memberTracking"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Select Member
            </label>

            <select
              id="memberTracking"
              value={selectedMember}
              onChange={(event) => setSelectedMember(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Members</option>

              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.id} - {member.name}
                </option>
              ))}
            </select>
          </div>

          {selectedMember !== "All" && (
            <div className="mt-5">
              <div className="mb-4">
                <h3 className="font-semibold text-slate-800">
                  {members.find(
                    (member) => member.id === selectedMember
                  )?.name}
                </h3>

                <p className="text-sm text-slate-500">
                  Member ID: {selectedMember}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">
                    Total Installments
                  </p>
                  <p className="mt-2 text-xl font-bold text-slate-800">
                    {selectedMemberRecords.length}
                  </p>
                </div>

                <div className="rounded-lg bg-green-50 p-4">
                  <p className="text-sm text-green-700">
                    Paid Installments
                  </p>
                  <p className="mt-2 text-xl font-bold text-green-700">
                    {memberPaidCount}
                  </p>
                </div>

                <div className="rounded-lg bg-red-50 p-4">
                  <p className="text-sm text-red-700">
                    Overdue Installments
                  </p>
                  <p className="mt-2 text-xl font-bold text-red-700">
                    {memberOverdueCount}
                  </p>
                </div>

                <div className="rounded-lg bg-orange-50 p-4">
                  <p className="text-sm text-orange-700">
                    Outstanding Amount
                  </p>
                  <p className="mt-2 text-xl font-bold text-orange-700">
                    {formatAmount(memberOutstandingAmount)}
                  </p>
                </div>

              </div>

              <div className="mt-4 rounded-lg bg-green-50 p-4">
                <p className="text-sm text-green-700">
                  Total Paid Amount
                </p>
                <p className="mt-1 text-xl font-bold text-green-800">
                  {formatAmount(memberPaidAmount)}
                </p>
              </div>

            </div>
          )}

        </div>




        </div>

        <p className="mt-4 text-xs text-slate-400">
          Note: These are temporary sample records. Installment statuses
          are calculated using the current date and the available payment dates.
        </p>

      </div>
    </div>
  );
}

export default InstallmentList;
