import { useState } from "react";
import * as XLSX from "xlsx";
import html2pdf from "html2pdf.js";
import DataTable from "./DataTable";
import Modal from "./Modal";

const API_BASE = "http://localhost:4000";

export default function StaffForm({ user, onLogout }) {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    code: user?.code || "",
    name: "",
    district: "",
    taluk: "",
    designation: "",
    group: "",
    branch: "",
    sanctioned: "",
    working: "",
    vacant: "",
    remarks: "",
    no_of_deputed: 0,
    deputed_college_code: "",
  });
  const [modal, setModal] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validateForm = () => {
    if (!form.code) return "Enter College Code!";
    if (!form.designation) return "Enter Designation!";
    return null;
  };

  const addOrUpdateRecord = async () => {
    const error = validateForm();
    if (error) return alert(error);

    try {
      const url =
        editIndex !== null
          ? `${API_BASE}/api/staff/${records[editIndex].id}`
          : `${API_BASE}/api/staff`;
      const method = editIndex !== null ? "PUT" : "POST";

      const resp = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          college_code: form.code,
          college_name: form.name,
          district: form.district,
          taluk: form.taluk,
          designation: form.designation,
          group: form.group,
          branch: form.branch,
          sanctioned: Number(form.sanctioned) || 0,
          working: Number(form.working) || 0,
          vacant: Number(form.vacant) || 0,
          no_of_deputed: Number(form.no_of_deputed) || 0,
          deputed_college_code: form.deputed_college_code || "",
          remarks: form.remarks || "",
        }),
      });

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        return alert(errData.message || "Failed to save record");
      }

      const data = await resp.json().catch(() => ({}));
      const id = data.id || (editIndex !== null ? records[editIndex].id : null);
      const updatedRecord = { ...form, id };

      if (editIndex !== null) {
        const updated = [...records];
        updated[editIndex] = updatedRecord;
        setRecords(updated);
        setEditIndex(null);
      } else {
        setRecords([...records, updatedRecord]);
      }

      setForm({
        code: user?.code || "",
        name: "",
        district: "",
        taluk: "",
        designation: "",
        group: "",
        branch: "",
        sanctioned: "",
        working: "",
        vacant: "",
        remarks: "",
        no_of_deputed: 0,
        deputed_college_code: "",
      });
    } catch (err) {
      console.error(err);
      alert("An error occurred. Check console for details.");
    }
  };

  const deleteRecord = (index) => setModal({ type: "delete-record", index });

  const confirmDelete = async (index) => {
    try {
      const record = records[index];
      const resp = await fetch(`${API_BASE}/api/staff/${record.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        return alert(errData.message || "Failed to delete record");
      }
      setRecords(records.filter((_, i) => i !== index));
      setModal(null);
    } catch (err) {
      console.error(err);
      alert("An error occurred while deleting");
    }
  };

  const editRecord = (index) => {
    setForm(records[index]);
    setEditIndex(index);
  };

  const visibleRecords =
    user?.code === "admin"
      ? records
      : records.filter((r) => r.code === user?.code);

  const exportToExcel = () => {
    if (!visibleRecords.length) return alert("No records to export!");
    const ws = XLSX.utils.json_to_sheet(visibleRecords);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "StaffData");
    XLSX.writeFile(wb, "staff_data.xlsx");
  };

  const exportToPDF = () => {
    if (!visibleRecords.length) return alert("No records to export!");
    const element = document.getElementById("staff-form-container");
    html2pdf().from(element).save("staff_data.pdf");
  };

  return (
    <div id="staff-form-container" className="form-box">
      <h3>Staff Details Entry</h3>
      <form>
        <input
          name="code"
          value={form.code}
          onChange={handleChange}
          placeholder="College Code"
        />
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="College Name"
        />
        <input
          name="district"
          value={form.district}
          onChange={handleChange}
          placeholder="District"
        />
        <input
          name="taluk"
          value={form.taluk}
          onChange={handleChange}
          placeholder="Taluk"
        />
        <select
          name="designation"
          value={form.designation}
          onChange={handleChange}
        >
          <option value="">Select Designation</option>
          <option value="Professor">Professor</option>
          <option value="Associate Professor">Associate Professor</option>
          <option value="Lecturer">Lecturer</option>
        </select>
        <select name="group" value={form.group} onChange={handleChange}>
          <option value="">Select Group</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>
        <select name="branch" value={form.branch} onChange={handleChange}>
          <option value="">Select Branch</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Electrical">Electrical</option>
          <option value="Civil">Civil</option>
        </select>
        <input
          type="number"
          name="sanctioned"
          value={form.sanctioned}
          onChange={handleChange}
          placeholder="Sanctioned"
        />
        <input
          type="number"
          name="working"
          value={form.working}
          onChange={handleChange}
          placeholder="Working"
        />
        <input
          type="number"
          name="vacant"
          value={form.vacant}
          onChange={handleChange}
          placeholder="Vacant"
        />
        <input
          type="number"
          name="no_of_deputed"
          value={form.no_of_deputed}
          onChange={handleChange}
          placeholder="No. of Deputed"
        />
        <input
          name="deputed_college_code"
          value={form.deputed_college_code}
          onChange={handleChange}
          placeholder="Deputed College Code"
        />
        <textarea
          name="remarks"
          value={form.remarks}
          onChange={handleChange}
          placeholder="Remarks"
        ></textarea>
      </form>

      <div className="form-actions">
        <button type="button" onClick={addOrUpdateRecord} className="btn-green">
          {editIndex !== null ? "Update Record" : "Add Record"}
        </button>
        <button type="button" onClick={exportToExcel} className="btn-blue">
          Export to Excel
        </button>
        <button type="button" onClick={exportToPDF} className="btn-blue">
          Export to PDF
        </button>
        <button type="button" onClick={onLogout} className="btn-gray">
          Logout
        </button>
      </div>

      <DataTable
        data={visibleRecords}
        columns={Object.keys(form)}
        onDelete={deleteRecord}
        onEdit={editRecord}
      />

      {modal && modal.type === "delete-record" && (
        <Modal
          title="Confirm Delete"
          message="Are you sure you want to delete this record?"
          onConfirm={() => confirmDelete(modal.index)}
          onCancel={() => setModal(null)}
        />
      )}
    </div>
  );
}
