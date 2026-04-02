import ExcelJS from 'exceljs';
import { UOM, testCategory, medicalTest } from "./actions";

export const downloadRolesExcelUOM = async (source: UOM[] | testCategory[], filename: string) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Roles");
    worksheet.columns = [
        { header: "ID", key: "rowId", width: 12 },
        { header: "Row Name", key: "rowName", width: 15 },
        { header: "Description", key: "description", width: 20 }
    ];
    source.forEach((row) => {
        worksheet.addRow({
            rowId: row.id || "",
            rowName: row.name || "",
            description: row.description || ""
        });
    });
    const maxRowNameLen = source.length ? Math.max(...source.map(r => (r.id || "").length)) : 0;
    const roleNameCol = worksheet.getColumn("rowName");
    roleNameCol.width = Math.max(roleNameCol.width ?? 20, maxRowNameLen + 8, 28);
    worksheet.getRow(1).font = { bold: true };
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename + ".xlsx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
};

export const downloadRolesExcelMedTest = async (source: medicalTest[]) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Roles");
    worksheet.columns = [
        { header: "Row Name", key: "rowName", width: 15 },
        { header: "Category", key: "rowCategory", width: 15 },
        { header: "Unit", key: "rowUnit", width: 15 },
        { header: "Normal Min", key: "rowNormalMin", width: 15 },
        { header: "Normal Max", key: "rowNormalMax", width: 15 }
    ];
    source.forEach((row) => {
        worksheet.addRow({
            rowId: row.id || "",
            rowName: row.name || "",
            rowCategory: row.category || "",
            rowUnit: row.unit || "",
            rowNormalMin: row.normalmin || "",
            rowNormalMax: row.normalmax || ""
        });
    });
    const maxRowNameLen = source.length ? Math.max(...source.map(r => (r.id || "").length)) : 0;
    const roleNameCol = worksheet.getColumn("rowName");
    roleNameCol.width = Math.max(roleNameCol.width ?? 20, maxRowNameLen + 8, 28);
    worksheet.getRow(1).font = { bold: true };
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "MedicalTests.xlsx";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
};