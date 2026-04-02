"use client";

import React, { useState } from 'react';
import { UOM, testCategory, medicalTest } from "./actions";
import MedPdfDocument from './MedPDFDocuments';
import MedicalTestPdfDocument from './MedicalTestPdfDocument';
import { pdf } from '@react-pdf/renderer';
import ConfirmModal from "@/components/ConfirmModal";

interface DownloadPdfProps {
    rows: UOM[] | testCategory[];
    dataType: 'uom' | 'category';
    filename?: string;
}

interface MedTestPdfDocumentProps {
    rows: medicalTest[];
}

export const DownloadPdf: React.FC<DownloadPdfProps> = ({ rows, dataType, filename }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const title = dataType === 'uom' ? 'Units of Measurement' : 'Test Categories';
    const defaultFileName = dataType === 'uom' ? 'UOMs' : 'TestCategories';

    const defaultColumns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label:  'Name' },
        { key: 'description', label: 'Description' },
    ];

    const handleDownload = async () => {
        const confirmed = await ConfirmModal(`Download ${title} to PDF?`, {
            okText: "Yes, Download",
            cancelText: "Cancel",
            okColor: "bg-purple-600 hover:bg-purple-700",
        });
        if (!confirmed) return;
        setIsGenerating(true);
        try {
            const blob = await pdf(
                <MedPdfDocument
                    rows={rows}
                    totalCount={rows.length}
                    dataType={dataType}
                    selectedColumns={defaultColumns}
                />
            ).toBlob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = (filename || defaultFileName) + ".pdf";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <button
            onClick={handleDownload}
            className="rounded-md bg-purple-600 px-5 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition-colors shadow-sm whitespace-nowrap"
            disabled={isGenerating}
            title="Download PDF"
        >
            {isGenerating ? "Preparing PDF..." : "Download PDF"}
        </button>
    );
};

interface DownloadMedicalTestPdfProps {
    rows: medicalTest[];
    filename?: string;
}

export const DownloadMedicalTestPdf: React.FC<DownloadMedicalTestPdfProps> = ({ rows, filename }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const defaultFileName = 'MedicalTests';

    const defaultColumns = [
        { key: 'name', label: 'Name' },
        { key: 'category', label: 'Category' },
        { key: 'unit', label: 'Unit' },
        { key: 'normalmin', label: 'Normal Min' },
        { key: 'normalmax', label: 'Normal Max' },
    ];

    const handleDownload = async () => {
        const confirmed = await ConfirmModal('Download Medical Tests to PDF?', {
            okText: "Yes, Download",
            cancelText: "Cancel",
            okColor: "bg-purple-600 hover:bg-purple-700",
        });
        if (!confirmed) return;
        setIsGenerating(true);
        try {
            const blob = await pdf(
                <MedicalTestPdfDocument
                    rows={rows}
                    totalCount={rows.length}
                    selectedColumns={defaultColumns}
                />
            ).toBlob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = (filename || defaultFileName) + ".pdf";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <button
            onClick={handleDownload}
            className="rounded-md bg-purple-600 px-5 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition-colors shadow-sm whitespace-nowrap"
            disabled={isGenerating}
            title="Download PDF"
        >
            {isGenerating ? "Preparing PDF..." : "Download PDF"}
        </button>
    );
};

export default DownloadPdf;
