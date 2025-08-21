export function getCenterByEmployeeId(employeeId, centersData) {
  const emp = centersData.employees.find(e => e.employeeId === employeeId);
  return emp ? emp.center : null;
}

export function getEmployeesByCenter(center, employeesData) {
  return employeesData.filter(e => e.center === center && (e.role === "Manager" || e.role === "Employee"));
}