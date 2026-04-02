import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { UOM, testCategory } from "./actions";

// Create styles
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 30,
    fontFamily: 'Helvetica',
    fontSize: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  pageNumber: {
    fontSize: 10,
    color: '#000000',
  },
  filterInfo: {
    fontSize: 10,
    marginBottom: 15,
  },
  table: {
    display: "flex",
    width: "auto",
    marginBottom: 20,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomColor: '#000000',
    borderBottomWidth: 0.5,
    minHeight: 20,
    alignItems: 'center',
  },
  tableHeaderRow: {
    flexDirection: "row",
    borderBottomColor: '#000000',
    borderBottomWidth: 1,
    paddingBottom: 2,
    marginBottom: 2,
  },
  tableCol: {
    paddingLeft: 4,
    paddingRight: 4,
  },
  tableCellHeader: {
    fontWeight: 'bold',
    fontSize: 10,
  },
  tableCell: {
    fontSize: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    borderTopWidth: 1,
    borderTopColor: '#000000',
    paddingTop: 5,
  },
});

interface MedPdfDocumentProps {
  rows: UOM[] | testCategory[];
  totalCount: number;
  dataType: 'uom' | 'category';
  selectedColumns: { key: string; label: string }[];
}

const MedPdfDocument: React.FC<MedPdfDocumentProps> = ({ rows, totalCount, dataType, selectedColumns }) => {
  const getTitle = () => dataType === 'uom' ? 'Units of Measurement' : 'Test Categories';
  const getFooterText = () => dataType === 'uom' ? 'UOMs' : 'Categories';
  // Dynamic column width calculation
  const getColWidth = (key: string) => {
    if (key === 'rowNumber') return '8%';
    const otherColsCount = selectedColumns.filter(c => c.key !== 'rowNumber').length;
    return `${92 / otherColsCount}%`;
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header Section */}
        <View fixed>
            <View style={styles.headerContainer}>
                <Text style={styles.title}>{getTitle()}</Text>
                <Text style={styles.pageNumber} render={({ pageNumber, totalPages }) => (
                    `Page ${pageNumber} of ${totalPages}`
                )} />
            </View>
        </View>

        {/* Table Header */}
        <View style={styles.tableHeaderRow} fixed>
            {selectedColumns.map((col) => (
                <View key={col.key} style={{ ...styles.tableCol, width: getColWidth(col.key) }}>
                    <Text style={[styles.tableCellHeader, col.key === 'rowNumber' ? { textAlign: 'right', paddingRight: 8 } : {}]}>
                        {col.label}
                    </Text>
                </View>
            ))}
        </View>

        {/* Table Rows */}
        <View style={styles.table}>
          {rows.map((row) => (
            <View key={row.id} style={styles.tableRow}>
              {selectedColumns.map((col) => (
                <View key={`${row.id}-${col.key}`} style={{ ...styles.tableCol, width: getColWidth(col.key) }}>
                  <Text style={[styles.tableCell, col.key === 'rowNumber' ? { textAlign: 'right', paddingRight: 8 } : {}]}>
                    {col.key === 'id' ? row.id :
                     col.key === 'name' ? row.name :
                     col.key === 'description' ? row.description : ''}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* Footer Section */}
        <View style={styles.footer} fixed>
            <Text>
                {rows.length} of {totalCount} {getFooterText()}
            </Text>
        </View>
      </Page>
    </Document>
  );
};

export default MedPdfDocument;