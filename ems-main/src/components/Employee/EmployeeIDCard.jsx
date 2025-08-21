import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function IDCard({
  photoUrl,
  name,
  position,
  employeeId,
  address,
  phone,
  email,
  bloodGroup,
  companyName,
  cardRef,
}) {
  return (
    <div
      ref={cardRef}
      style={{
        width: "250px",
        height: "400px",
        border: "2px solid #ccc",
        borderRadius: "12px",
        padding: "16px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#fff",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Company Logo (fixed) */}
      <div style={{ textAlign: "center" }}>
        <img
          src="/logo_synchro.png"
          alt="SynchroServe Logo"
          style={{ width: "200px", height: "auto", marginBottom: "8px", objectFit: "contain" }}
        />
        
      </div>

      {/* Employee Photo */}
      <div style={{ textAlign: "center" }}>
        {photoUrl ? (
          <img
            src={photoUrl}
            alt="Employee"
            style={{
              width: "100px",
              height: "120px",
              borderRadius: "8px",
              border: "2px solid #ddd",
              marginBottom: "10px",
              background:"#f0f0f0",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            style={{
              width: "100px",
              height: "120px",
              borderRadius: "8px",
              border: "2px solid #ddd",
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#999",
              fontSize: 24,
            }}
          >
            No Photo
          </div>
        )}
        <h3 style={{ margin: "5px 0", fontSize: "16px" }}>{name || "Employee Name"}</h3>
        <p style={{ margin: "2px 0", fontSize: "14px", }}>
          {position || "Job Title"}
        </p>
        <p style={{ margin: "2px 0", fontSize: "16px",  }}>
          ID: {employeeId || "EMP00000"}
        </p>
        <p style={{ margin: "2px 0" }}>{phone || "+91 00000 00000"}</p>
        <p style={{ margin: "2px 0" }}>Blood Group: {bloodGroup || "N/A"}</p>
        <h2 style={{ margin: 0, fontSize: "10px", fontWeight: 700, letterSpacing: 0.2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {(!companyName || companyName.trim().toLowerCase() === "synchroserve global solutions pvt.ltd") ? (
            <>
              <span style={{ color: '#0054A6' }}>Synchro</span>
              <span style={{ color: '#ED1C24' }}>Serve</span>
              <span style={{ color: '#0054A6', marginLeft: 4 }}>Global solutions pvt.Ltd</span>
            </>
          ) : (
            companyName
          )}
        </h2>
      </div>

      {/* Contact Details */}
      <div style={{ fontSize: "12px", textAlign: "center" }}>
        <p style={{ margin: "2px 0" }}>{address || "Address, City, Country"}</p>
        <p style={{ margin: "2px 0" }}>{email || "www.SynchroServe.com"}</p>
      </div>
    </div>
  );
}

const EmployeeIDCard = () => {
  const [form, setForm] = useState({
    photoUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "John Doe",
    position: "Software Engineer",
    employeeId: "EMP12345",
    address: "4-12/A second floor,koshetty Towers,Lingampally Road, Hyderabad 500019 Telangana, India",
    phone: "+91 XXXXXXXXXX",
    email: "www.SynchroServe.com",
    bloodGroup: "",
    companyName: "SynchroServe Global solutions pvt.Ltd",
  });
  const cardRef = useRef();

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handlePhotoFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setForm((prev) => ({ ...prev, photoUrl: objectUrl }));
  };

  const handleDownloadPDF = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: [250, 400] });
    pdf.addImage(imgData, "PNG", 0, 0, 250, 400);
    pdf.save(`${form.employeeId || "employee-id"}.pdf`);
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <h2 style={{ color: "#1976d2", marginBottom: 16 }}>Employee ID Generator</h2>
      <div
        style={{
          display: "flex",
          gap: 24,
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        {/* Left: Form */}
        <div
          style={{
            flex: "0 0 360px",
            background: "#fff",
            border: "1px solid #e0e0e0",
            borderRadius: 10,
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            padding: 16,
          }}
        >
          <h3 style={{ marginTop: 0, color: "#333" }}>Card Details</h3>

          {/* Photo upload only */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>Upload Photo</div>
            <label
              style={{
                display: "inline-block",
                background: "#1976d2",
                color: "#fff",
                borderRadius: 8,
                padding: "10px 12px",
                cursor: "pointer",
                fontSize: 13,
                whiteSpace: "nowrap",
              }}
            >
              Choose File
              <input type="file" accept="image/*" onChange={handlePhotoFile} style={{ display: "none" }} />
            </label>
          </div>

          <label style={{ display: "block", marginBottom: 10 }}>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>Employee Name</div>
            <input
              type="text"
              value={form.name}
              onChange={handleChange("name")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
              placeholder="Enter name"
            />
          </label>

          <label style={{ display: "block", marginBottom: 10 }}>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>Position</div>
            <input
              type="text"
              value={form.position}
              onChange={handleChange("position")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
              placeholder="Enter job title"
            />
          </label>

          <label style={{ display: "block", marginBottom: 10 }}>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>Employee ID</div>
            <input
              type="text"
              value={form.employeeId}
              onChange={handleChange("employeeId")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
              placeholder="EMPxxxxx"
            />
          </label>

          {/* Blood Group directly after Employee ID */}
          <label style={{ display: "block", marginBottom: 10 }}>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>Blood Group</div>
            <select
              value={form.bloodGroup}
              onChange={handleChange("bloodGroup")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </label>

          {/* Company Name immediately after Blood Group */}
          <label style={{ display: "block", color: "#555", marginBottom: 10 }}>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>Company Name</div>
            <input
              type="text"
              value={form.companyName}
              onChange={handleChange("companyName")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
              placeholder="Enter company name"
            />
          </label>

          <label style={{ display: "block", color: "#555", marginBottom: 10 }}>
            <div style={{ fontSize: 13,  color: "#555", marginBottom: 4 }}>Address</div>
            <input
              type="text"
              value={form.address}
              onChange={handleChange("address")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
              placeholder="Street, City, Country"
            />
          </label>

          <label style={{ display: "block", color: "#555", marginBottom: 10 }}>
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>Phone</div>
            <input
              type="text"
              value={form.phone}
              onChange={handleChange("phone")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
              placeholder="+91 xxxxx xxxxx"
            />
          </label>

          <label style={{ display: "block", color: "#555", marginBottom: 10 }}>
            <div style={{ fontSize: 13,  color: "#555", marginBottom: 4 }}>Email</div>
            <input
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #cfd8dc" }}
              placeholder="email@company.com"
            />
          </label>
        </div>

        {/* Right: Live Preview */}
        <div style={{ flex: "0 0 auto" }}>
          <IDCard
            photoUrl={form.photoUrl}
            name={form.name}
            position={form.position}
            employeeId={form.employeeId}
            address={form.address}
            phone={form.phone}
            email={form.email}
            bloodGroup={form.bloodGroup}
            companyName={form.companyName}
            cardRef={cardRef}
          />
          <button
            onClick={handleDownloadPDF}
            style={{
              marginTop: 18,
              background: '#1976d2',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '10px 24px',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(25, 118, 210, 0.13)',
              display: 'block',
              width: '100%'
            }}
          >
            Download ID Card as PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeIDCard;
