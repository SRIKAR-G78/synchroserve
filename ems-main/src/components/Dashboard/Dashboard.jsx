import React, { useState, useEffect } from 'react';
import './Dashboard.css';

// Modal for editing documents
function EditDocumentsModal({ show, onClose, employee, onSave }) {
  const [documents, setDocuments] = useState(employee?.documents || []);
  const [newDocs, setNewDocs] = useState([]);

  useEffect(() => {
    setDocuments(employee?.documents || []);
    setNewDocs([]);
  }, [employee, show]);

  if (!show) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Edit Documents</h2>
        <ul style={{marginBottom:16}}>
          {documents.length === 0 && <li>No documents uploaded</li>}
          {documents.map((doc, i) => (
            <li key={i} style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
              <span>{doc.type || 'Document'}</span>
              <span className="doc-actions">
                {doc.url && (
                  <a href={doc.url} target="_blank" rel="noopener noreferrer" className="view-doc-btn">View</a>
                )}
                <button className="remove-doc-btn" title="Remove" onClick={() => setDocuments(docs => docs.filter((_, idx) => idx !== i))}><span className="remove-icon">✖️</span></button>
              </span>
            </li>
          ))}
        </ul>
        <label>Upload New Documents
          <input type="file" multiple onChange={e => setNewDocs([...e.target.files])} />
        </label>
        <div style={{marginTop:16}}>
          <button type="button" className="edit-doc-save-btn" onClick={() => onSave(documents, newDocs)}>Save</button>
          <button type="button" className="edit-doc-cancel-btn" onClick={onClose} style={{marginLeft:8}}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

// Reusable Edit Employee Modal (simplified, you can expand fields as needed)
function EditEmployeeModal({ show, onClose, employee, onSave }) {
  const [form, setForm] = useState(employee || {});
  useEffect(() => { setForm(employee || {}); }, [employee]);
  if (!show) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-content" style={{ maxWidth: 650, maxHeight: '70vh', overflowY: 'auto', padding: 32, borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.10)', background: '#fff', position: 'relative' }}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#888', zIndex: 2 }}
          title="Cancel"
        >
          &#10005;
        </button>
        <h2 style={{marginTop:0, marginBottom: 18, fontSize: 24, fontWeight: 700}}>Edit Employee Details</h2>
        <form onSubmit={e => { e.preventDefault(); onSave(form); }} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h3 style={{marginTop:0, marginBottom: 8, fontSize: 18, fontWeight: 600, color: '#1976d2'}}>Profile Details Edit</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label style={{ fontWeight: 500 }}>First Name<input style={inputStyle} value={form.firstName || ''} onChange={e => setForm(f => ({...f, firstName: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Last Name<input style={inputStyle} value={form.lastName || ''} onChange={e => setForm(f => ({...f, lastName: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Email<input style={inputStyle} value={form.email || ''} onChange={e => setForm(f => ({...f, email: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Phone<input style={inputStyle} value={form.phone || ''} onChange={e => setForm(f => ({...f, phone: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Address<input style={inputStyle} value={form.address || ''} onChange={e => setForm(f => ({...f, address: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>City<input style={inputStyle} value={form.city || ''} onChange={e => setForm(f => ({...f, city: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>State<input style={inputStyle} value={form.state || ''} onChange={e => setForm(f => ({...f, state: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Pincode<input style={inputStyle} value={form.pincode || ''} onChange={e => setForm(f => ({...f, pincode: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Father Name<input style={inputStyle} value={form.fatherName || ''} onChange={e => setForm(f => ({...f, fatherName: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Mother Name<input style={inputStyle} value={form.motherName || ''} onChange={e => setForm(f => ({...f, motherName: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Gender
              <select style={inputStyle} value={form.gender || ''} onChange={e => setForm(f => ({...f, gender: e.target.value}))}>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label style={{ fontWeight: 500 }}>Role
              <select style={inputStyle} value={form.role || ''} onChange={e => setForm(f => ({...f, role: e.target.value}))}>
                <option value="">Select Role</option>
                <option value="employee">Employee</option>
                <option value="center">Center</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <label style={{ fontWeight: 500 }}>Employee ID<input style={inputStyle} value={form.employeeId || ''} onChange={e => setForm(f => ({...f, employeeId: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Center Code<input style={inputStyle} value={form.centerCode || form.centreCode || ''} onChange={e => setForm(f => ({...f, centerCode: e.target.value, centreCode: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Center Name<input style={inputStyle} value={form.centerName || form.centreName || ''} onChange={e => setForm(f => ({...f, centerName: e.target.value, centreName: e.target.value}))} /></label>
          </div>
          <h3 style={{marginTop:24, marginBottom: 8, fontSize: 18, fontWeight: 600, color: '#1976d2'}}>Onboarding Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label style={{ fontWeight: 500 }}>Date of Birth (as per Certificate)<input style={inputStyle} type="date" value={form.dobAsPerCertificate ? form.dobAsPerCertificate.substring(0,10) : ''} onChange={e => setForm(f => ({...f, dobAsPerCertificate: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Date of Birth (as per Celebration)<input style={inputStyle} type="date" value={form.dobAsPerCelebration ? form.dobAsPerCelebration.substring(0,10) : ''} onChange={e => setForm(f => ({...f, dobAsPerCelebration: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Highest Qualification
              <select style={inputStyle} value={form.highestQualification || ''} onChange={e => setForm(f => ({...f, highestQualification: e.target.value}))}>
                <option value="">Select Qualification</option>
                <option value="10th">10th</option>
                <option value="12th">12th</option>
                <option value="Diploma">Diploma</option>
                <option value="Graduate">Graduate</option>
                <option value="Post Graduate">Post Graduate</option>
                <option value="PhD">PhD</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label style={{ fontWeight: 500 }}>Position<input style={inputStyle} value={form.position || ''} onChange={e => setForm(f => ({...f, position: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Current Salary<input style={inputStyle} value={form.currentSalary || ''} onChange={e => setForm(f => ({...f, currentSalary: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Marital Status<input style={inputStyle} value={form.maritalStatus || ''} onChange={e => setForm(f => ({...f, maritalStatus: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Spouse Name<input style={inputStyle} value={form.spouseName || ''} onChange={e => setForm(f => ({...f, spouseName: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Spouse DOB<input style={inputStyle} type="date" value={form.spouseDateOfBirth ? form.spouseDateOfBirth.substring(0,10) : ''} onChange={e => setForm(f => ({...f, spouseDateOfBirth: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Wedding Date<input style={inputStyle} type="date" value={form.weddingDate ? form.weddingDate.substring(0,10) : ''} onChange={e => setForm(f => ({...f, weddingDate: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Spouse Email<input style={inputStyle} value={form.spouseEmail || ''} onChange={e => setForm(f => ({...f, spouseEmail: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Blood Group
              <select style={inputStyle} value={form.bloodGroup || ''} onChange={e => setForm(f => ({...f, bloodGroup: e.target.value}))}>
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
            <label style={{ fontWeight: 500 }}>Experience<input style={inputStyle} value={form.experience || ''} onChange={e => setForm(f => ({...f, experience: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>UAN Number<input style={inputStyle} value={form.uanNumber || ''} onChange={e => setForm(f => ({...f, uanNumber: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>ESI Number<input style={inputStyle} value={form.esiNumber || ''} onChange={e => setForm(f => ({...f, esiNumber: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Aadhar Number<input style={inputStyle} value={form.aadharNumber || ''} onChange={e => setForm(f => ({...f, aadharNumber: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Names as on Aadhar<input style={inputStyle} value={form.namesAsOnAadhar || ''} onChange={e => setForm(f => ({...f, namesAsOnAadhar: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>PAN Number<input style={inputStyle} value={form.panNumber || ''} onChange={e => setForm(f => ({...f, panNumber: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Names as on PAN<input style={inputStyle} value={form.namesAsOnPan || ''} onChange={e => setForm(f => ({...f, namesAsOnPan: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Bank Account Number<input style={inputStyle} value={form.bankAccountNumber || ''} onChange={e => setForm(f => ({...f, bankAccountNumber: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Names as per Bank Details<input style={inputStyle} value={form.namesAsPerBankDetails || ''} onChange={e => setForm(f => ({...f, namesAsPerBankDetails: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Bank Name<input style={inputStyle} value={form.bankName || ''} onChange={e => setForm(f => ({...f, bankName: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>Branch Name<input style={inputStyle} value={form.branchName || ''} onChange={e => setForm(f => ({...f, branchName: e.target.value}))} /></label>
            <label style={{ fontWeight: 500 }}>IFSC Code<input style={inputStyle} value={form.ifscCode || ''} onChange={e => setForm(f => ({...f, ifscCode: e.target.value}))} /></label>
          </div>
          <div style={{marginTop:16, display: 'flex', gap: 12, justifyContent: 'flex-end'}}>
            <button type="submit" style={buttonStyle}>Save</button>
            <button type="button" onClick={onClose} style={{...buttonStyle, background:'#eee', color:'#333'}}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '8px 10px',
  border: '1px solid #ccc',
  borderRadius: 5,
  fontSize: 15,
  marginTop: 4,
  marginBottom: 2,
  background: '#f9f9f9',
  outline: 'none',
  boxSizing: 'border-box',
};

const buttonStyle = {
  padding: '8px 20px',
  borderRadius: 5,
  border: 'none',
  background: '#1976d2',
  color: '#fff',
  fontWeight: 600,
  fontSize: 15,
  cursor: 'pointer',
  transition: 'background 0.2s',
};

function Dashboard() {
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [validationNote, setValidationNote] = useState('');
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [showEditDocsModal, setShowEditDocsModal] = useState(false);
  const [employeeFilter, setEmployeeFilter] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);

  // Get current user's centre code (for centre login)
  const user = JSON.parse(localStorage.getItem('user'));
  const userCentreCode = user?.centreCode || user?.centerCode || '';

  useEffect(() => {
    // Fetch both centers and employees
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        
        // Fetch employees
        const employeesResponse = await fetch('http://localhost:5000/api/employees', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (employeesResponse.ok) {
          const employeesData = await employeesResponse.json();
          setEmployees(employeesData);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setEmployees([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleViewEmployee = (employee) => {
    setSelectedEmployee(employee);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedEmployee(null);
    setValidationNote('');
  };

  const handleApprove = async () => {
    if (!selectedEmployee) return;
    try {
      const response = await fetch(`http://localhost:5000/api/employees/${selectedEmployee._id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status: 'Approved' }),
      });

      if (!response.ok) {
        throw new Error('Failed to approve employee');
      }

      const updatedEmployee = await response.json();

      setEmployees(employees.map(emp => 
        emp._id === selectedEmployee._id ? updatedEmployee : emp
      ));
      handleCloseDialog();
    } catch (err) {
      console.error('Approval failed:', err);
    }
  };

  const handleReject = async () => {
    if (!selectedEmployee) return;

    if (!validationNote.trim()) {
      alert('Validation note is required for rejection.');
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:5000/api/employees/${selectedEmployee._id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status: 'Rejected', validationNote }),
      });

      if (!response.ok) {
        throw new Error('Failed to reject employee');
      }
      
      const updatedEmployee = await response.json();

      setEmployees(employees.map(emp => 
        emp._id === selectedEmployee._id ? updatedEmployee : emp
      ));
      handleCloseDialog();
    } catch (err) {
      console.error('Rejection failed:', err);
    }
  };

  const handleEditEmployee = (employee) => {
    setEditEmployee(employee);
    setShowEditModal(true);
  };

  const handleSaveEditEmployee = async (form) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setShowEditModal(false);
        setEditEmployee(null);
        // Refresh employees list
        const employeesResponse = await fetch('http://localhost:5000/api/employees', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        if (employeesResponse.ok) {
          const employeesData = await employeesResponse.json();
          setEmployees(employeesData);
        }
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to update employee');
      }
    } catch (e) {
      alert('Error updating employee: ' + e.message);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout" style={{ display: 'flex' }}>
      <nav className="sidebar" style={{ width: 220, minHeight: '100vh', background: '#f5f7fa', padding: '2rem 1rem', borderRight: '1px solid #e0e0e0' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li style={{ marginBottom: 24 }}>
            <a href="/dashboard" style={{ textDecoration: 'none', color: '#333', fontWeight: 600, fontSize: 18 }}>
              Dashboard
            </a>
          </li>
          <li style={{ marginBottom: 24 }}>
            <div style={{ position: 'relative' }}>
              <a href="/attendance-list" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 600, fontSize: 18, display: 'flex', alignItems: 'center' }}>
                <span style={{ marginRight: 6 }}>Attendance</span>
                <span style={{ fontSize: 12, color: '#888' }}>▼</span>
              </a>
              <ul style={{ listStyle: 'none', paddingLeft: 24, margin: 0, marginTop: 6, background: '#f0f4fa', borderLeft: '3px solid #1976d2', borderRadius: 4 }}>
                <li style={{ marginBottom: 8 }}>
                  <a href="/monthly-attendance-dashboard" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 500, fontSize: 16, paddingLeft: 8, display: 'block' }}>
                    Monthly Attendance
                  </a>
                </li>
              </ul>
            </div>
          </li>
          <li style={{ marginBottom: 24 }}>
            <a href="/attendance-tracking" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 600, fontSize: 18 }}>
              Attendance Tracking
            </a>
          </li>
          <li style={{ marginBottom: 24 }}>
            <div style={{ position: 'relative' }}>
              <a href="/leave-tracking" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 600, fontSize: 18, display: 'flex', alignItems: 'center' }}>
                <span style={{ marginRight: 6 }}>Leave Management</span>
                <span style={{ fontSize: 12, color: '#888' }}>▼</span>
              </a>
              <ul style={{ listStyle: 'none', paddingLeft: 24, margin: 0, marginTop: 6, background: '#f0f4fa', borderLeft: '3px solid #1976d2', borderRadius: 4 }}>
                <li style={{ marginBottom: 8 }}>
                  <a href="/leave-request" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 500, fontSize: 16, paddingLeft: 8, display: 'block' }}>
                    Leave Request
                  </a>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <a href="/leave-tracking/monthly" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 500, fontSize: 16, paddingLeft: 8, display: 'block' }}>
                    Monthly Leaves
                  </a>
                </li>
                <li>
                  <a href="/leave-balances" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 500, fontSize: 16, paddingLeft: 8, display: 'block' }}>
                    Leave Balances
                  </a>
                </li>
              </ul>
            </div>
          </li>
          <li style={{ marginBottom: 24 }}>
            <a href="/employee/login" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 600, fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 20, display: 'inline-block', verticalAlign: 'middle' }}>👤</span>
              Employee Login
            </a>
          </li>
        </ul>
      </nav>
      <div style={{ flex: 1 }}>
        <div className="dashboard-top-buttons">
        </div>
        {/* Highlighted Center Name and Code */}
        {user && (user.centreName || user.centerName || userCentreCode) && (
          <div style={{
            background: '#e3f2fd',
            padding: '18px 24px 10px 24px',
            borderRadius: '0 0 12px 12px',
            marginBottom: 24,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(25, 118, 210, 0.07)'
          }}>
             <h1 className="dashboard-title">Center Management Dashboard</h1>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1976d2', marginBottom: 2, textAlign: 'center' }}>
              {user.centreName || user.centerName || 'Center'}
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#333', textAlign: 'center' }}>
              <h1 style={{display:'none'}}>Center Code:</h1> <span style={{ color: '#1976d2',  }}>{userCentreCode}</span>
            </div>
          </div>
        )}
        <div className="dashboard-container">
         

          {/* Statistics Overview */}
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="icon">👥</i>
              </div>
              <div className="stat-value">{employees.length}</div>
              <div className="stat-label">Total Employees</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <i className="icon">✅</i>
              </div>
              <div className="stat-value">
                {employees.filter(emp => emp.status === 'Approved').length}
              </div>
              <div className="stat-label">Approved Employees</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <i className="icon">⏳</i>
              </div>
              <div className="stat-value">
                {employees.filter(emp => emp.status === 'Pending').length}
              </div>
              <div className="stat-label">Pending Employees</div>
            </div>
          </div>

          {/* Employee List */}
          <div className="card">
            <div className="card-content">
              <h2>Employee Records</h2>
              <input
                type="text"
                placeholder="Filter by Employee ID"
                value={employeeFilter}
                onChange={e => setEmployeeFilter(e.target.value)}
                style={{ marginBottom: 16, padding: 8, borderRadius: 4, border: '1px solid #ccc', width: 220 }}
              />
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Employee ID</th>
                      <th>Name</th>
                      <th>Centre Code</th>
                      <th>Position</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Join Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(employeeFilter
                      ? employees.filter(emp =>
                          emp.employeeId && emp.employeeId.toLowerCase().includes(employeeFilter.toLowerCase())
                        )
                      : (userCentreCode
                          ? employees.filter(emp => (emp.centreCode || emp.centerCode || '').toLowerCase() === userCentreCode.toLowerCase())
                          : employees)
                    ).map((employee) => (
                      <tr key={employee._id}>
                        <td>{employee.employeeId || '-'}</td>
                        <td>{employee.firstName} {employee.lastName}</td>
                        <td>{employee.centreCode || employee.centerCode || '-'}</td>
                        <td>{employee.position || '-'}</td>
                        <td>{employee.email || '-'}</td>
                        <td>
                          <span className={`status-chip status-${(employee.status || 'Pending').toLowerCase()}`}> 
                            {employee.status || 'Pending'}
                          </span>
                        </td>
                        <td>{employee.createdAt ? new Date(employee.createdAt).toLocaleDateString() : '-'}</td>
                        <td>
                          <button
                            className="icon-button"
                            onClick={() => handleViewEmployee(employee)}
                          >
                            <i className="icon">👁️</i>
                          </button>
                          <button
                            className="icon-button"
                            style={{ marginLeft: 8 }}
                            onClick={() => handleEditEmployee(employee)}
                            title="Edit Employee"
                          >
                            <i className="icon">✏️</i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Employee Details Dialog */}
          {openDialog && selectedEmployee && (
            <div className="dialog-overlay">
              <div className="dialog">
                <h2 className="dialog-title">Employee Details</h2>
                <div className="dialog-content">
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <div>{selectedEmployee.firstName} {selectedEmployee.lastName}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Position</label>
                    <div>{selectedEmployee.position || '-'}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <div>{selectedEmployee.email || '-'}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <div>
                      <span className={`status-chip status-${(selectedEmployee.status || 'Pending').toLowerCase()}`}>
                        {selectedEmployee.status || 'Pending'}
                      </span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Documents</label>
                    <ul>
                      {(selectedEmployee.documents || []).length === 0 && <li>No documents uploaded</li>}
                      {(selectedEmployee.documents || []).map((doc, index) => (
                        <li key={index} style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                          <span>{doc.type || 'Document'}</span>
                          <span className="employee-doc-actions">
                            {doc.url && (
                              <a href={doc.url} target="_blank" rel="noopener noreferrer" className="view-doc-btn">View</a>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <button className="edit-documents-btn" style={{marginTop:8}} onClick={() => setShowEditDocsModal(true)}>Edit Documents</button>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Validation Note</label>
                    <textarea
                      className="form-input"
                      value={validationNote}
                      onChange={(e) => setValidationNote(e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>
                <div className="dialog-actions">
                  <button
                    className="button button-secondary"
                    onClick={handleCloseDialog}
                  >
                    Close
                  </button>
                  <button
                    className="button button-primary"
                    onClick={handleApprove}
                  >
                    Approve
                  </button>
                  <button
                    className="button button-secondary"
                    onClick={handleReject}
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Center Details Dialog */}
          {/* This dialog is no longer used as handleViewCenter is removed */}
          {/* {openDialog && selectedCenter && (
            <div className="dialog-overlay">
              <div className="dialog">
                <h2 className="dialog-title">Center Details</h2>
                <div className="dialog-content">
                  <div className="form-group">
                    <label className="form-label">Center Name</label>
                    <div>{selectedCenter.centreName}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Center Code</label>
                    <div>{selectedCenter.centreCode}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Username</label>
                    <div>{selectedCenter.username}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <div>{selectedCenter.email}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Role</label>
                    <div>
                      <span className={`status-chip status-${selectedCenter.role === 'admin' ? 'admin' : 'centre'}`}>{selectedCenter.role}</span>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Registration Date</label>
                    <div>{selectedCenter.createdAt ? new Date(selectedCenter.createdAt).toLocaleString() : '-'}</div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Updated</label>
                    <div>{selectedCenter.updatedAt ? new Date(selectedCenter.updatedAt).toLocaleString() : '-'}</div>
                  </div>
                </div>
                <div className="dialog-actions">
                  <button className="button button-secondary" onClick={handleCloseDialog}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          )} */}
          {/* Edit Documents Modal */}
          <EditDocumentsModal show={showEditDocsModal} onClose={() => setShowEditDocsModal(false)} employee={selectedEmployee} onSave={(docs, newDocs) => {
            // TODO: Connect to backend to save document changes
            setShowEditDocsModal(false);
          }} />
          {/* Edit Employee Modal */}
          <EditEmployeeModal show={showEditModal} onClose={() => setShowEditModal(false)} employee={editEmployee} onSave={handleSaveEditEmployee} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard; 