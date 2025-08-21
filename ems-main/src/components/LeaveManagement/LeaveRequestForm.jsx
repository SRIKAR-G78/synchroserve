import React, { useState } from "react";
import "./LeaveRequestForm.css";
import { submitLeaveRequestToCenter } from "../../services/leaveService";
import { getCenterByEmployeeId, getEmployeesByCenter } from "../../utils/centerUtils";
import centersData from "../../data/centers.json";
import employeesData from "../../data/employees.json";

export default function LeaveRequestForm({ onClose, onSuccess, employeeId }) {
  const [formData, setFormData] = useState({
    name: "",
    employeeId: employeeId,
    leaveType: "Sick Leave",
    startDate: "",
    endDate: "",
    reason: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setResultMessage("");
    try {
      // 1. Find center for requesting employee
      const center = getCenterByEmployeeId(formData.employeeId, centersData);

      // 2. Find all employees/managers in the same center
      const recipients = getEmployeesByCenter(center, employeesData);

      // 3. Prepare leave payload
      const leavePayload = {
        employeeId: formData.employeeId,
        employeeName: formData.name,
        type: formData.leaveType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: 'Pending',
        reason: formData.reason,
        appliedDate: new Date().toISOString().slice(0, 10),
        duration: (new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24) + 1,
        comments: '',
        center: center,
        recipients: recipients, // List of employees/managers in the same center
      };

      // 4. Send leave request only to those recipients
      await submitLeaveRequestToCenter(leavePayload);

      setResultMessage("Your leave request has been sent to your center's managers/employees.");
      setFormData({
        name: "",
        employeeId: employeeId,
        leaveType: "Sick Leave",
        startDate: "",
        endDate: "",
        reason: "",
      });
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (error) {
      setResultMessage("An error occurred. Please try again later.");
    }
    setSubmitting(false);
  };

  return (
    <div className="leave-form-container">
      <h2 className="leave-form-title">Leave Request Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Employee Name</label>
          <input
            type="text"
            className="form-input"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Employee ID</label>
          <input
            type="text"
            className="form-input"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Leave Type</label>
          <select
            className="form-select"
            name="leaveType"
            value={formData.leaveType}
            onChange={handleChange}
          >
            <option value="Sick Leave">Sick Leave</option>
            <option value="Casual Leave">Casual Leave</option>
            <option value="Earned Leave">Earned Leave</option>
            <option value="Maternity Leave">Maternity Leave</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Start Date</label>
          <input
            type="date"
            className="form-input"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">End Date</label>
          <input
            type="date"
            className="form-input"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Reason for Leave</label>
          <textarea
            className="form-textarea"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-button" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Leave Request"}
        </button>
        {resultMessage && (
          <div className="result-message">{resultMessage}</div>
        )}
      </form>
    </div>
  );
}