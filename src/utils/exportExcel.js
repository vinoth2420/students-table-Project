import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export const exportToExcel = (students) => {
  if (!students || students.length === 0) {
    alert("No data to export!");
    return;
  }

  // Map students to match the desired column order
  const dataToExport = students.map((s) => ({
    Name: s.name,
    Email: s.email,
    Age: s.age,
    Phone: s.phone || "-",
    Gender: s.gender || "-",
    Course: s.course || "-",
    Address: s.address || "-",
  }));

  const worksheet = XLSX.utils.json_to_sheet(dataToExport);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const fileData = new Blob([excelBuffer], { type: "application/octet-stream" });
  saveAs(fileData, "Students.xlsx");
};