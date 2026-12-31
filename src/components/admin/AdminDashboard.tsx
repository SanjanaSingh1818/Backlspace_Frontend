import { apiBaseUrl } from "../../lib/apiBase";
import { LOCATIONS, locationName, normalizeLocation, type LocationId } from "../../lib/locations";
import { cloudinaryUrl } from "../../lib/cloudinaryImage";
import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { LogOut, Plus, Edit, Trash2, Save, X, MapPin } from "lucide-react";
import axios from "axios";
import { Link as RouterLink, useNavigate } from "react-router-dom";

interface Workspace {
  _id?: string;
  title: string;
  description: string;
  price: number;
  discount: number;
  image_url: string;
  location?: string;
  is_active: boolean;
}

interface Contact {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  service_interest?: string;
  location?: string;
  status: string;
  remark?: string;
  created_at?: string;
}

type LocationFilter = LocationId | "all";

const LOCATION_FILTERS: { id: LocationFilter; label: string }[] = [
  { id: "all", label: "All" },
  ...LOCATIONS.map((location) => ({ id: location.id as LocationFilter, label: location.name })),
];

const matchesFilter = (record: { location?: string }, filter: LocationFilter) =>
  filter === "all" || normalizeLocation(record.location) === filter;

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"workspaces" | "contacts">("workspaces");
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [editingWorkspace, setEditingWorkspace] = useState<Workspace | null>(null);
  const [locationFilter, setLocationFilter] = useState<LocationFilter>("all");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const visibleWorkspaces = useMemo(
    () => workspaces.filter((workspace) => matchesFilter(workspace, locationFilter)),
    [workspaces, locationFilter]
  );

  const visibleContacts = useMemo(
    () => contacts.filter((contact) => matchesFilter(contact, locationFilter)),
    [contacts, locationFilter]
  );

async function fetchWorkspaces() {
  try {
    const res = await axios.get(
      `${apiBaseUrl}/api/workspaces`
    );
    setWorkspaces(res.data);
  } catch (error) {
    console.error("Error fetching workspaces:", error);
  }
}

  useEffect(() => {
    fetchWorkspaces();
    fetchContacts();
  }, []);




  async function fetchContacts() {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        setContacts([]);
        return;
      }
      const res = await axios.get(`${apiBaseUrl}/api/contact`, {
        headers: { Authorization: `Bearer ${token}` },
      }); // ✅ Corrected endpoint
      setContacts(res.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  }

 async function handleDeleteWorkspace(id: string) {
  if (!confirm("Are you sure you want to delete this workspace?")) return;

  const token = localStorage.getItem("adminToken");
  if (!token) {
    alert("Session expired. Please login again.");
    navigate("/admin-signup");
    return;
  }

  try {
    const res = await axios.delete(
      `${apiBaseUrl}/api/workspaces/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (res.data.success) {
      fetchWorkspaces();
    }
  } catch (error) {
    console.error("Error deleting workspace:", error);
    alert("Unauthorized or token expired");
  }
}


  async function handleSaveWorkspace(workspace: Workspace) {
    if (!workspace._id) return;
    setLoading(true);
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) throw new Error("Admin session is missing. Please log in again.");
      await axios.put(
        `${apiBaseUrl}/api/workspaces/${workspace._id}`,
        workspace,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingWorkspace(null);
      fetchWorkspaces();
    } catch (error) {
      console.error("Error updating workspace:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleLogout = () => {
    onLogout();
    navigate("/admin");
  };


  return (
    <div className="min-h-screen bg-gray-50 pt-28"> {/* ✅ Added padding-top to fix overlap */}
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <RouterLink
              to="/"
              className="text-2xl font-bold text-gray-900 hover:text-[#f66a13] transition-colors"
            >
              Back<span className="text-[#f66a13]">space</span> Admin
            </RouterLink>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-700 hover:text-[#f66a13] transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Dashboard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("workspaces")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === "workspaces"
                ? "bg-gradient-to-r from-[#f77423] to-[#f66a13] text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Workspaces ({visibleWorkspaces.length})
          </button>

          <button
            onClick={() => setActiveTab("contacts")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === "contacts"
                ? "bg-gradient-to-r from-[#f77423] to-[#f66a13] text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Contact Submissions ({visibleContacts.length})
          </button>
        </div>

        {/* Location filter - applies to both tabs */}
        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by location"
        >
          <span className="mr-1 flex items-center gap-1.5 text-sm font-semibold text-gray-600">
            <MapPin className="h-4 w-4 text-[#f66a13]" />
            Location
          </span>

          {LOCATION_FILTERS.map((option) => {
            const isActive = locationFilter === option.id;
            const count =
              activeTab === "workspaces"
                ? workspaces.filter((w) => matchesFilter(w, option.id)).length
                : contacts.filter((c) => matchesFilter(c, option.id)).length;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setLocationFilter(option.id)}
                aria-pressed={isActive}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#f77423] to-[#f66a13] text-white shadow-md"
                    : "bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                }`}
              >
                {option.label}
                <span className={isActive ? "ml-1.5 text-white/80" : "ml-1.5 text-gray-400"}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ---------------- Workspaces Tab ---------------- */}
        {activeTab === "workspaces" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Manage Workspaces</h2>
              <RouterLink to="/add-workspace">
                <button className="flex items-center gap-2 bg-gradient-to-r from-[#f77423] to-[#f66a13] text-white px-4 py-2 rounded-lg hover:from-[#F66A13] hover:to-[#EC6009] transition-all">
                  <Plus className="w-5 h-5" />
                  Add Workspace
                </button>
              </RouterLink>
            </div>

            {visibleWorkspaces.length === 0 && (
              <p className="rounded-lg bg-white py-10 text-center text-sm text-gray-500 shadow-sm">
                {workspaces.length === 0
                  ? "No workspaces yet."
                  : `No workspaces listed for ${locationName(locationFilter)} yet.`}
              </p>
            )}

            <div className="grid gap-6">
              {visibleWorkspaces.map((workspace) => (
                <motion.div
                  key={workspace._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  {editingWorkspace && editingWorkspace._id === workspace._id ? (
                    <WorkspaceEditForm
                      workspace={editingWorkspace}
                      onChange={setEditingWorkspace}
                      onSave={() => handleSaveWorkspace(editingWorkspace)}
                      onCancel={() => setEditingWorkspace(null)}
                      loading={loading}
                    />
                  ) : (
                    <div className="flex gap-4">
                      <img
                        src={cloudinaryUrl(workspace.image_url, { width: 256, height: 256 })}
                        alt={workspace.title}
                        width={128}
                        height={128}
                        loading="lazy"
                        decoding="async"
                        className="w-32 h-32 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {workspace.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-2">{workspace.description}</p>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="text-gray-700">Price: &#8377;{workspace.price}</span>
                          <span className="text-gray-700">Discount: {workspace.discount}%</span>
                          <span className="rounded bg-orange-50 px-2 py-0.5 font-medium text-[#f66a13]">
                            {locationName(workspace.location)}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 font-medium ${
                              workspace.is_active
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {workspace.is_active ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                       <button
  onClick={() => navigate(`/edit-workspace/${workspace._id}`)}
  className="p-2 text-[#f66a13] hover:bg-red-50 rounded-lg transition-colors"
>
  <Edit className="w-5 h-5" />
</button>

                        <button
                          onClick={() => handleDeleteWorkspace(workspace._id!)}
                          className="p-2 text-[#f66a13] hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- Contacts Tab ---------------- */}
        {activeTab === "contacts" && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Submissions</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Phone</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Interest</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Remark</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Date</th>
                  </tr>
                </thead>
              <tbody className="divide-y">
  {visibleContacts.map((contact) => (
    <tr key={contact._id} className="hover:bg-gray-50 transition-all">
      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{contact.name}</td>
      <td className="px-6 py-4 text-sm text-gray-600">{contact.email}</td>
      <td className="px-6 py-4 text-sm text-gray-600">{contact.phone}</td>
      <td className="px-6 py-4 text-sm">
        <span className="rounded bg-orange-50 px-2 py-0.5 font-medium text-[#f66a13]">
          {locationName(contact.location)}
        </span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">
        {contact.service_interest || "-"}
      </td>

      {/* Status Dropdown */}
      <td className="px-6 py-4">
        <select
          value={contact.status}
          onChange={async (e) => {
            const newStatus = e.target.value;
            try {
              const res = await axios.put(
                `${apiBaseUrl}/api/contact/${contact._id}`,
                { status: newStatus, remark: contact.remark || "" },
                {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("adminToken") || ""}`,
                  },
                }
              );
              if (res.data.success) {
                setContacts((prev) =>
                  prev.map((c) =>
                    c._id === contact._id
                      ? { ...c, status: newStatus }
                      : c
                  )
                );
              }
            } catch (error) {
              console.error("Error updating contact:", error);
            }
          }}
          className={`text-sm rounded px-2 py-1 border font-medium transition-all
            ${
              contact.status === "pending"
                ? "bg-yellow-50 border-yellow-400 text-yellow-700"
                : contact.status === "contacted"
                ? "bg-green-50 border-green-400 text-green-700"
                : "bg-red-50 border-[#F8833A] text-[#f66a13]"
            }`}
        >
          <option value="pending">Pending</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
        </select>
      </td>

      {/* Remark Field */}
      <td className="px-6 py-4 text-sm text-gray-700">
        <input
          type="text"
          value={contact.remark || ""}
          onChange={(e) => {
            const newRemark = e.target.value;
            setContacts((prev) =>
              prev.map((c) =>
                c._id === contact._id ? { ...c, remark: newRemark } : c
              )
            );
          }}
          onBlur={async (e) => {
            const newRemark = e.target.value;
            try {
              const res = await axios.put(
                `${apiBaseUrl}/api/contact/${contact._id}`,
                { status: contact.status, remark: newRemark },
                {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("adminToken") || ""}`,
                  },
                }
              );
              if (!res.data.success) {
                alert("Failed to update remark");
              }
            } catch (error) {
              console.error("Error updating remark:", error);
            }
          }}
          placeholder="Add remark..."
          className="w-full border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-[#F8833A] outline-none"
        />
      </td>

      <td className="px-6 py-4 text-sm text-gray-600">
        {new Date(contact.created_at || "").toLocaleDateString()}
      </td>
    </tr>
  ))}
</tbody>

              </table>
              {visibleContacts.length === 0 && (
                <p className="text-center py-8 text-gray-500 text-sm">
                  {contacts.length === 0
                    ? "No contact submissions yet."
                    : `No contact submissions for ${locationName(locationFilter)} yet.`}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ------------------ Edit Form ------------------
function WorkspaceEditForm({
  workspace,
  onChange,
  onSave,
  onCancel,
  loading,
}: {
  workspace: Workspace;
  onChange: (w: Workspace) => void;
  onSave: () => void;
  onCancel: () => void;
  loading: boolean;
}) {
  return (
    <div className="space-y-4">
      <input
        type="text"
        value={workspace.title}
        onChange={(e) => onChange({ ...workspace, title: e.target.value })}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        placeholder="Title"
      />
      <textarea
        value={workspace.description}
        onChange={(e) => onChange({ ...workspace, description: e.target.value })}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        rows={3}
        placeholder="Description"
      />
      <div className="grid grid-cols-2 gap-4">
        <input
          type="number"
          value={workspace.price}
          onChange={(e) => onChange({ ...workspace, price: Number(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg"
          placeholder="Price"
        />
        <input
          type="number"
          value={workspace.discount}
          onChange={(e) => onChange({ ...workspace, discount: Number(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg"
          placeholder="Discount %"
        />
      </div>
      <input
        type="text"
        value={workspace.image_url}
        onChange={(e) => onChange({ ...workspace, image_url: e.target.value })}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        placeholder="Image URL"
      />
      
      <div className="flex gap-2">
        <button
          onClick={onSave}
          disabled={loading}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          Save
        </button>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>
      </div>
    </div>
  );
}
