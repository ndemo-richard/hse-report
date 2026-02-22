"use client"

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer"
import React from "react"

// Register fonts with proper configuration
try {
  Font.register({
    family: 'Roboto',
    fonts: [
      {
        src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
        fontWeight: 300,
        fontStyle: 'normal',
      },
      {
        src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf',
        fontWeight: 400,
        fontStyle: 'normal',
      },
      {
        src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf',
        fontWeight: 500,
        fontStyle: 'normal',
      },
      {
        src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf',
        fontWeight: 700,
        fontStyle: 'normal',
      },
    ],
  })

  Font.register({
    family: 'Roboto-Italic',
    src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-italic-webfont.ttf',
    fontWeight: 400,
    fontStyle: 'italic',
  })
} catch (error) {
  console.warn('Font registration failed, using default font', error)
}

interface Activity {
  description: string
  today: number
  week: number
  month: number
  year: number
}

interface Hazard {
  hazard: string
  recommendation: string
  date: string
}

interface Personnel {
  role: string
  number: number
}

interface Equipment {
  item: string
  quantity: number
}

interface PPEIssuance {
  item: string
  today: number
  week: number
  month: number
  year: number
  balance: number
}

interface CumulativeStat {
  no: number
  title: string
  today: number
  week: number
  month: number
  year: number
}

interface Pictorial {
  no: number
  description: string
}

interface PreparedBy {
  name: string
  title: string
  email: string
  tel: string
}

interface HSEReportData {
  // Page 1
  reportNumber: string
  reportingPeriod: string
  projectName: string
  location: string
  report: string
  mainContractor: string
  startDate: string
  endDate: string
  weather: string
  works: string[]
  personnel: Personnel[]
  equipment: Equipment[]
  
  // Page 2
  commentary: string
  focusArea: string
  
  // Page 3
  activities: Activity[]
  hazardStats: {
    todayObs: number
    todayPending: number
    todayClosed: number
    yearObs: number
    yearPending: number
    yearClosed: number
  }
  ppeIssuance: PPEIssuance[]
  
  // Page 4
  cumulativeStats: CumulativeStat[]
  
  // Page 5
  pictorials: Pictorial[]
  
  // Page 6
  hazards: Hazard[]
  preparedBy: PreparedBy
  reviewedBy?: PreparedBy
}

const styles = StyleSheet.create({
  page: {
    padding: 35,
    fontSize: 9,
    fontFamily: 'Roboto',
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  // Colorful edge borders
  edgeTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 8,
    flexDirection: 'row',
  },
  edgeBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 8,
    flexDirection: 'row',
  },
  edgeLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 4,
    flexDirection: 'column',
  },
  edgeRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 4,
    flexDirection: 'column',
  },
  colorBar: {
    flex: 1,
  },
  blueBar: { backgroundColor: '#1e3c72' },
  yellowBar: { backgroundColor: '#ffd700' },
  redBar: { backgroundColor: '#dc2626' },
  blackBar: { backgroundColor: '#000000' },
  
  header: {
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#1e3c72',
    paddingBottom: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Roboto',
    fontWeight: 700,
    color: '#1e3c72',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 12,
    color: '#4a5568',
    backgroundColor: '#f7fafc',
    padding: '4 8',
    borderRadius: 4,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Roboto',
    fontWeight: 700,
    color: '#1e3c72',
    padding: '6 0',
    marginBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#ffd700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  subsectionTitle: {
    fontSize: 11,
    fontFamily: 'Roboto',
    fontWeight: 700,
    color: '#2d3748',
    marginBottom: 5,
    marginTop: 8,
  },
  table: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 10,
    borderRadius: 4,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1e3c72',
    padding: '6 4',
    fontFamily: 'Roboto',
    fontWeight: 700,
    fontSize: 8,
    color: '#ffffff',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    padding: '6 4',
    fontSize: 8,
    minHeight: 20,
    backgroundColor: '#ffffff',
    fontFamily: 'Roboto',
    fontWeight: 400,
  },
  tableRowEven: {
    backgroundColor: '#f8fafc',
  },
  tableCell: {
    flex: 1,
    paddingHorizontal: 3,
    color: '#2d3748',
    fontFamily: 'Roboto',
    fontWeight: 400,
  },
  
  // Page 1 specific styles
  infoGrid: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
  },
  infoRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  infoCell: {
    flex: 1,
    padding: 8,
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
  },
  lastInfoCell: {
    flex: 1,
    padding: 8,
  },
  infoLabel: {
    fontFamily: 'Roboto',
    fontWeight: 700,
    color: '#1e3c72',
    fontSize: 8,
    marginBottom: 2,
  },
  infoValue: {
    color: '#2d3748',
    fontSize: 9,
    fontFamily: 'Roboto',
    fontWeight: 400,
  },
  
  // Column widths
  col1: { width: '8%' },
  col2: { width: '42%' },
  col3: { width: '15%' },
  col4: { width: '15%' },
  col5: { width: '20%' },
  
  // Personnel/Equipment table
  personCol1: { width: '10%' },
  personCol2: { width: '50%' },
  personCol3: { width: '40%' },
  
  // PPE table
  ppeCol1: { width: '25%' },
  ppeCol2: { width: '12%' },
  ppeCol3: { width: '12%' },
  ppeCol4: { width: '12%' },
  ppeCol5: { width: '12%' },
  ppeCol6: { width: '12%' },
  ppeCol7: { width: '15%' },
  
  // Commentary box - expandable
  commentaryBox: {
    backgroundColor: '#f0f4f8',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#1e3c72',
    minHeight: 60,
  },
  focusBox: {
    backgroundColor: '#fff9e6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ffd700',
    minHeight: 60,
  },
  
  // Signature section
  signatureSection: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 2,
    borderTopColor: '#1e3c72',
    paddingTop: 15,
  },
  signatureBox: {
    width: '48%',
    padding: 10,
    backgroundColor: '#f8fafc',
    borderRadius: 6,
  },
  signatureTitle: {
    fontFamily: 'Roboto',
    fontWeight: 700,
    color: '#1e3c72',
    fontSize: 10,
    marginBottom: 8,
  },
  signatureLine: {
    marginTop: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
    width: '100%',
    marginBottom: 5,
  },
  signatureText: {
    fontSize: 8,
    color: '#4a5568',
    marginBottom: 2,
    fontFamily: 'Roboto',
    fontWeight: 400,
  },
  
  // Heinrich pyramid - using simple colored boxes instead of SVG
  pyramidContainer: {
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
  },
  pyramidRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  pyramidBox: {
    width: 30,
    height: 20,
    marginHorizontal: 2,
  },
  pyramidLabel: {
    fontSize: 8,
    color: '#1e3c72',
    marginLeft: 8,
    fontFamily: 'Roboto',
    fontWeight: 400,
  },
  pyramidCaption: {
    fontSize: 8,
    color: '#718096',
    marginTop: 8,
    fontStyle: 'italic',
    textAlign: 'center',
    fontFamily: 'Roboto-Italic',
  },
  
  // Pictorial section
  pictorialRow: {
    flexDirection: 'row',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#f8fafc',
  },
  pictorialNo: {
    width: '10%',
    fontFamily: 'Roboto',
    fontWeight: 700,
    color: '#1e3c72',
    fontSize: 12,
  },
  pictorialDesc: {
    width: '90%',
    color: '#2d3748',
    fontSize: 8,
    lineHeight: 1.5,
    fontFamily: 'Roboto',
    fontWeight: 400,
  },
  
  // Footer
  footer: {
    position: 'absolute',
    bottom: 15,
    left: 35,
    right: 35,
    textAlign: 'center',
    color: '#a0aec0',
    fontSize: 7,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 5,
    fontFamily: 'Roboto',
    fontWeight: 400,
  },
  
  // Empty state
  emptyText: {
    color: '#a0aec0',
    fontSize: 8,
    fontStyle: 'italic',
    fontFamily: 'Roboto-Italic',
  },
})

export default function HSEExactPdf({ data }: { data: HSEReportData }) {
  // Default empty data structure with NO pre-filled commentary
  const defaultData: HSEReportData = {
    reportNumber: "003",
    reportingPeriod: "MARCH 2025",
    projectName: "",
    location: "",
    report: "",
    mainContractor: "",
    startDate: "",
    endDate: "",
    weather: "",
    works: ["", "", "", ""],
    personnel: Array(9).fill(null).map((_, i) => ({ role: "", number: 0 })),
    equipment: Array(9).fill(null).map((_, i) => ({ item: "", quantity: 0 })),
    commentary: "",
    focusArea: "",
    activities: [
      { description: "Management Walkthrough/Tours/GEMBA(Daily)", today: 1, week: 6, month: 18, year: 9 },
      { description: "HSE Audits (Quarterly)", today: 0, week: 0, month: 0, year: 0 },
      { description: "HSE inspections (Weekly)", today: 0, week: 1, month: 4, year: 8 },
      { description: "Job safety Analysis/Method statements", today: 1, week: 6, month: 18, year: 9 },
      { description: "Machinery / tools inspections", today: 1, week: 7, month: 11, year: 17 },
      { description: "HSE Trainings (Monthly)", today: 0, week: 0, month: 0, year: 0 },
      { description: "Safety inductions", today: 0, week: 10, month: 10, year: 18 },
      { description: "Daily Toolbox Talk (Daily)", today: 1, week: 6, month: 18, year: 9 },
    ],
    hazardStats: {
      todayObs: 15,
      todayPending: 10,
      todayClosed: 5,
      yearObs: 38,
      yearPending: 16,
      yearClosed: 22,
    },
    ppeIssuance: [
      { item: "HELMETS", today: 0, week: 0, month: 0, year: 15, balance: 0 },
      { item: "SAFETY GLOVES", today: 0, week: 8, month: 15, year: 20, balance: 0 },
      { item: "SAFETY GLASS", today: 0, week: 0, month: 2, year: 15, balance: 0 },
      { item: "Safety VEST", today: 0, week: 1, month: 9, year: 15, balance: 0 },
      { item: "RESPIRATOR/MASK", today: 0, week: 5, month: 5, year: 6, balance: 0 },
      { item: "SAFETY SHOES", today: 0, week: 0, month: 0, year: 15, balance: 0 },
      { item: "SAFETY HARNESS", today: 0, week: 0, month: 0, year: 6, balance: 0 },
      { item: "Overalls", today: 0, week: 0, month: 0, year: 13, balance: 0 },
    ],
    cumulativeStats: [
      { no: 1, title: "Total Man Hours", today: 200, week: 200, month: 1352, year: 2753 },
      { no: 2, title: "Total Man Power", today: 144, week: 144, month: 367, year: 1004 },
      { no: 3, title: "Total Recordable Incident Rate (TRIR)", today: 0, week: 0, month: 0, year: 0 },
      { no: 4, title: "Fatality Case (Fatal)", today: 0, week: 0, month: 0, year: 0 },
      { no: 5, title: "Lost Workday Case (LWC)", today: 0, week: 0, month: 0, year: 0 },
      { no: 6, title: "Restricted Workday Case (RWC)", today: 0, week: 0, month: 0, year: 0 },
      { no: 7, title: "Medical Treatment Case (MTC)", today: 0, week: 0, month: 0, year: 0 },
      { no: 8, title: "First Aid Case (FAC)", today: 0, week: 0, month: 2, year: 7 },
      { no: 9, title: "Property Damage (PD)", today: 0, week: 0, month: 3, year: 5 },
      { no: 10, title: "Near Miss (NM)", today: 0, week: 0, month: 7, year: 11 },
      { no: 11, title: "Plant, Machinery, Vehicle Accident (PMVA)", today: 0, week: 0, month: 0, year: 0 },
      { no: 12, title: "Fire Incident (FI)", today: 0, week: 0, month: 0, year: 0 },
      { no: 13, title: "Environmental Incident/spill", today: 0, week: 0, month: 0, year: 0 },
      { no: 14, title: "Occupational sickness", today: 0, week: 0, month: 0, year: 0 },
      { no: 15, title: "Safe Man Days", today: 1, week: 6, month: 3, year: 18 },
    ],
    pictorials: [
      { no: 1, description: "" },
      { no: 2, description: "" },
      { no: 3, description: "" },
    ],
    hazards: [
      { hazard: "", recommendation: "", date: "" },
      { hazard: "", recommendation: "", date: "" },
      { hazard: "", recommendation: "", date: "" },
    ],
    preparedBy: {
      name: "",
      title: "",
      email: "",
      tel: "",
    },
    reviewedBy: {
      name: "",
      title: "",
      email: "",
      tel: "",
    },
  }

  // Merge provided data with defaults
  const reportData = { ...defaultData, ...data }

  // Helper function to conditionally apply even row style
  const getRowStyle = (index: number) => {
    return index % 2 === 1 ? [styles.tableRow, styles.tableRowEven] : styles.tableRow
  }

  // Helper function to split commentary into lines for better display
  const renderCommentary = (text: string) => {
    if (!text) return null
    
    const lines = text.split('\n')
    return lines.map((line, index) => (
      <Text key={index} style={[styles.tableCell, { marginBottom: index < lines.length - 1 ? 4 : 0 }]}>
        {line}
      </Text>
    ))
  }

  // Simple pyramid representation using colored boxes
  const renderPyramid = () => (
    <View>
      <View style={styles.pyramidRow}>
        <View style={[styles.pyramidBox, { backgroundColor: '#dc2626' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#dc2626' }]} />
        <Text style={styles.pyramidLabel}>Fatality (1)</Text>
      </View>
      <View style={styles.pyramidRow}>
        <View style={[styles.pyramidBox, { backgroundColor: '#f97316' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#f97316' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#f97316' }]} />
        <Text style={styles.pyramidLabel}>Lost Time Injury (10)</Text>
      </View>
      <View style={styles.pyramidRow}>
        <View style={[styles.pyramidBox, { backgroundColor: '#eab308' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#eab308' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#eab308' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#eab308' }]} />
        <Text style={styles.pyramidLabel}>Medical Treatment (30)</Text>
      </View>
      <View style={styles.pyramidRow}>
        <View style={[styles.pyramidBox, { backgroundColor: '#1e3c72' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#1e3c72' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#1e3c72' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#1e3c72' }]} />
        <View style={[styles.pyramidBox, { backgroundColor: '#1e3c72' }]} />
        <Text style={styles.pyramidLabel}>Near Miss (600)</Text>
      </View>
    </View>
  )

  return (
    <Document>
      {[1, 2, 3, 4, 5, 6].map((pageNum) => (
        <Page key={pageNum} size="A4" style={styles.page}>
          {/* Colorful edge borders */}
          <View style={styles.edgeTop}>
            <View style={[styles.colorBar, styles.blueBar]} />
            <View style={[styles.colorBar, styles.yellowBar]} />
            <View style={[styles.colorBar, styles.redBar]} />
            <View style={[styles.colorBar, styles.blackBar]} />
          </View>
          
          <View style={styles.edgeBottom}>
            <View style={[styles.colorBar, styles.blueBar]} />
            <View style={[styles.colorBar, styles.yellowBar]} />
            <View style={[styles.colorBar, styles.redBar]} />
            <View style={[styles.colorBar, styles.blackBar]} />
          </View>
          
          <View style={styles.edgeLeft}>
            <View style={[styles.colorBar, styles.blueBar]} />
            <View style={[styles.colorBar, styles.yellowBar]} />
            <View style={[styles.colorBar, styles.redBar]} />
            <View style={[styles.colorBar, styles.blackBar]} />
          </View>
          
          <View style={styles.edgeRight}>
            <View style={[styles.colorBar, styles.blueBar]} />
            <View style={[styles.colorBar, styles.yellowBar]} />
            <View style={[styles.colorBar, styles.redBar]} />
            <View style={[styles.colorBar, styles.blackBar]} />
          </View>

          {/* Page 1 */}
          {pageNum === 1 && (
            <>
              {/* Header */}
              <View style={styles.header}>
                <View style={styles.headerTop}>
                  <Text style={styles.title}>MONTHLY HSE REPORT</Text>
                  <Text style={styles.subtitle}>{reportData.reportingPeriod}</Text>
                </View>
              </View>

              {/* Project Info Grid */}
              <View style={styles.infoGrid}>
                <View style={styles.infoRow}>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>PROJECT NAME</Text>
                    <Text style={styles.infoValue}>{reportData.projectName || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { flex: 3, backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.projectName || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>Report No.</Text>
                    <Text style={styles.infoValue}>{reportData.reportNumber}</Text>
                  </View>
                  <View style={[styles.lastInfoCell, { backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.reportNumber}</Text>
                  </View>
                </View>
                
                <View style={styles.infoRow}>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>LOCATION</Text>
                    <Text style={styles.infoValue}>{reportData.location || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { flex: 3, backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.location || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>REPORT</Text>
                    <Text style={styles.infoValue}>{reportData.report || '—'}</Text>
                  </View>
                  <View style={[styles.lastInfoCell, { backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.report || '—'}</Text>
                  </View>
                </View>
                
                <View style={styles.infoRow}>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>MAIN CONTRACTOR</Text>
                    <Text style={styles.infoValue}>{reportData.mainContractor || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { flex: 3, backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.mainContractor || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>START DATE</Text>
                    <Text style={styles.infoValue}>{reportData.startDate || '—'}</Text>
                  </View>
                  <View style={[styles.lastInfoCell, { backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.startDate || '—'}</Text>
                  </View>
                </View>
                
                <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>END DATE</Text>
                    <Text style={styles.infoValue}>{reportData.endDate || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { flex: 3, backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.endDate || '—'}</Text>
                  </View>
                  <View style={[styles.infoCell, { backgroundColor: '#f8fafc' }]}>
                    <Text style={styles.infoLabel}>WEATHER</Text>
                    <Text style={styles.infoValue}>{reportData.weather || '—'}</Text>
                  </View>
                  <View style={[styles.lastInfoCell, { backgroundColor: '#ffffff' }]}>
                    <Text style={styles.infoValue}>{reportData.weather || '—'}</Text>
                  </View>
                </View>
              </View>

              {/* Ongoing Works */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Ongoing Works on Site</Text>
                <View style={styles.table}>
                  {reportData.works.map((work, index) => (
                    <View key={index} style={getRowStyle(index)}>
                      <Text style={[styles.tableCell, { width: '10%' }]}>{index + 1}.</Text>
                      <Text style={[styles.tableCell, { width: '90%' }]}>{work || '—'}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Personnel and Equipment Tables */}
              <View style={{ flexDirection: 'row', gap: 10 }}>
                {/* Personnel Table */}
                <View style={{ flex: 1 }}>
                  <Text style={styles.sectionTitle}>Project Personnel</Text>
                  <View style={styles.table}>
                    <View style={styles.tableHeader}>
                      <Text style={styles.personCol1}>No</Text>
                      <Text style={styles.personCol2}>Role</Text>
                      <Text style={styles.personCol3}>Count</Text>
                    </View>
                    {reportData.personnel.map((person, index) => (
                      <View key={index} style={getRowStyle(index)}>
                        <Text style={styles.personCol1}>{index + 1}</Text>
                        <Text style={styles.personCol2}>{person.role || '—'}</Text>
                        <Text style={styles.personCol3}>{person.number || 0}</Text>
                      </View>
                    ))}
                    <View style={[styles.tableRow, { backgroundColor: '#e2e8f0' }]}>
                      <Text style={styles.personCol1}></Text>
                      <Text style={[styles.personCol2, { fontWeight: 700 }]}>TOTAL</Text>
                      <Text style={[styles.personCol3, { fontWeight: 700 }]}>
                        {reportData.personnel.reduce((sum, p) => sum + (p.number || 0), 0)}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Equipment Table */}
                <View style={{ flex: 1 }}>
                  <Text style={styles.sectionTitle}>Equipment List</Text>
                  <View style={styles.table}>
                    <View style={styles.tableHeader}>
                      <Text style={styles.personCol1}>No</Text>
                      <Text style={styles.personCol2}>Item</Text>
                      <Text style={styles.personCol3}>Qty</Text>
                    </View>
                    {reportData.equipment.map((eq, index) => (
                      <View key={index} style={getRowStyle(index)}>
                        <Text style={styles.personCol1}>{index + 1}</Text>
                        <Text style={styles.personCol2}>{eq.item || '—'}</Text>
                        <Text style={styles.personCol3}>{eq.quantity || 0}</Text>
                      </View>
                    ))}
                    <View style={[styles.tableRow, { backgroundColor: '#e2e8f0' }]}>
                      <Text style={styles.personCol1}></Text>
                      <Text style={[styles.personCol2, { fontWeight: 700 }]}>TOTAL</Text>
                      <Text style={[styles.personCol3, { fontWeight: 700 }]}>
                        {reportData.equipment.reduce((sum, e) => sum + (e.quantity || 0), 0)}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </>
          )}

          {/* Page 2 - EXPANDABLE COMMENTARY AND FOCUS AREA */}
          {pageNum === 2 && (
            <>
              {/* Heinrich Pyramid - Using simple boxes instead of SVG */}
              <View style={styles.pyramidContainer}>
                <Text style={[styles.sectionTitle, { borderBottomWidth: 0, marginBottom: 10 }]}>Heinrich's Safety Pyramid</Text>
                {renderPyramid()}
                <Text style={styles.pyramidCaption}>1:10:30:600 Ratio</Text>
              </View>

              {/* Commentary - Expandable box with minimum height */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Commentary</Text>
                <View style={styles.commentaryBox}>
                  {reportData.commentary ? (
                    renderCommentary(reportData.commentary)
                  ) : (
                    <Text style={styles.emptyText}>No commentary provided for this period.</Text>
                  )}
                </View>
              </View>

              {/* Focus Area - Expandable box with minimum height */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Focus Area</Text>
                <View style={styles.focusBox}>
                  {reportData.focusArea ? (
                    renderCommentary(reportData.focusArea)
                  ) : (
                    <Text style={styles.emptyText}>No focus area specified for this period.</Text>
                  )}
                </View>
              </View>
            </>
          )}

          {/* Page 3 */}
          {pageNum === 3 && (
            <>
              {/* HSE Activities */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>1. HSE Activities</Text>
                <View style={styles.table}>
                  <View style={styles.tableHeader}>
                    <Text style={[styles.tableCell, { flex: 3 }]}>Description</Text>
                    <Text style={styles.tableCell}>Today</Text>
                    <Text style={styles.tableCell}>Week</Text>
                    <Text style={styles.tableCell}>Month</Text>
                    <Text style={styles.tableCell}>Year</Text>
                  </View>
                  {reportData.activities.map((activity, index) => (
                    <View key={index} style={getRowStyle(index)}>
                      <Text style={[styles.tableCell, { flex: 3 }]}>{activity.description}</Text>
                      <Text style={[styles.tableCell, { textAlign: 'center' }]}>{activity.today}</Text>
                      <Text style={[styles.tableCell, { textAlign: 'center' }]}>{activity.week}</Text>
                      <Text style={[styles.tableCell, { textAlign: 'center' }]}>{activity.month}</Text>
                      <Text style={[styles.tableCell, { textAlign: 'center' }]}>{activity.year}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Hazards Statistics */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>2. Hazard & Noncompliance Statistics</Text>
                <View style={styles.table}>
                  <View style={styles.tableHeader}>
                    <Text style={styles.col1}>Period</Text>
                    <Text style={styles.col2}>Observations</Text>
                    <Text style={[styles.tableCell, { flex: 1 }]}>Pending</Text>
                    <Text style={[styles.tableCell, { flex: 1 }]}>Closed</Text>
                  </View>
                  
                  <View style={[styles.tableRow, styles.tableRowEven]}>
                    <Text style={styles.col1}>Today</Text>
                    <Text style={styles.col2}>{reportData.hazardStats.todayObs}</Text>
                    <Text style={[styles.tableCell, { flex: 1, textAlign: 'center' }]}>{reportData.hazardStats.todayPending}</Text>
                    <Text style={[styles.tableCell, { flex: 1, textAlign: 'center' }]}>{reportData.hazardStats.todayClosed}</Text>
                  </View>
                  
                  <View style={styles.tableRow}>
                    <Text style={styles.col1}>Year</Text>
                    <Text style={styles.col2}>{reportData.hazardStats.yearObs}</Text>
                    <Text style={[styles.tableCell, { flex: 1, textAlign: 'center' }]}>{reportData.hazardStats.yearPending}</Text>
                    <Text style={[styles.tableCell, { flex: 1, textAlign: 'center' }]}>{reportData.hazardStats.yearClosed}</Text>
                  </View>
                  
                  <View style={[styles.tableRow, { backgroundColor: '#e2e8f0' }]}>
                    <Text style={[styles.col1, { fontWeight: 700 }]}>Total</Text>
                    <Text style={[styles.col2, { fontWeight: 700 }]}>
                      {reportData.hazardStats.todayObs + reportData.hazardStats.yearObs}
                    </Text>
                    <Text style={[styles.tableCell, { flex: 1, textAlign: 'center', fontWeight: 700 }]}>
                      {reportData.hazardStats.todayPending + reportData.hazardStats.yearPending}
                    </Text>
                    <Text style={[styles.tableCell, { flex: 1, textAlign: 'center', fontWeight: 700 }]}>
                      {reportData.hazardStats.todayClosed + reportData.hazardStats.yearClosed}
                    </Text>
                  </View>
                </View>
              </View>

              {/* PPE Issuance */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>3. PPE Issuance</Text>
                <View style={styles.table}>
                  <View style={styles.tableHeader}>
                    <Text style={styles.ppeCol1}>Item</Text>
                    <Text style={styles.ppeCol2}>Today</Text>
                    <Text style={styles.ppeCol3}>Week</Text>
                    <Text style={styles.ppeCol4}>Month</Text>
                    <Text style={styles.ppeCol5}>Year</Text>
                    <Text style={styles.ppeCol6}>Balance</Text>
                  </View>
                  {reportData.ppeIssuance.map((item, index) => (
                    <View key={index} style={getRowStyle(index)}>
                      <Text style={styles.ppeCol1}>{item.item}</Text>
                      <Text style={[styles.ppeCol2, { textAlign: 'center' }]}>{item.today}</Text>
                      <Text style={[styles.ppeCol3, { textAlign: 'center' }]}>{item.week}</Text>
                      <Text style={[styles.ppeCol4, { textAlign: 'center' }]}>{item.month}</Text>
                      <Text style={[styles.ppeCol5, { textAlign: 'center' }]}>{item.year}</Text>
                      <Text style={[styles.ppeCol6, { textAlign: 'center' }]}>{item.balance}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </>
          )}

          {/* Page 4 */}
          {pageNum === 4 && (
            <>
              <Text style={styles.sectionTitle}>4. Cumulative HSE Statistics</Text>
              <View style={styles.table}>
                <View style={styles.tableHeader}>
                  <Text style={styles.col1}>No</Text>
                  <Text style={[styles.tableCell, { flex: 4 }]}>Metric</Text>
                  <Text style={styles.tableCell}>Today</Text>
                  <Text style={styles.tableCell}>Week</Text>
                  <Text style={styles.tableCell}>Month</Text>
                  <Text style={styles.tableCell}>Year</Text>
                </View>
                {reportData.cumulativeStats.map((stat, index) => (
                  <View key={stat.no} style={getRowStyle(index)}>
                    <Text style={styles.col1}>{stat.no}</Text>
                    <Text style={[styles.tableCell, { flex: 4 }]}>{stat.title}</Text>
                    <Text style={[styles.tableCell, { textAlign: 'center' }]}>{stat.today}</Text>
                    <Text style={[styles.tableCell, { textAlign: 'center' }]}>{stat.week}</Text>
                    <Text style={[styles.tableCell, { textAlign: 'center' }]}>{stat.month}</Text>
                    <Text style={[styles.tableCell, { textAlign: 'center' }]}>{stat.year}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          {/* Page 5 - EMPTY PICTORIALS */}
          {pageNum === 5 && (
            <>
              <Text style={styles.sectionTitle}>5. Pictorials & Good Practices</Text>
              {reportData.pictorials.map((pictorial) => (
                <View key={pictorial.no} style={styles.pictorialRow}>
                  <Text style={styles.pictorialNo}>{pictorial.no.toString().padStart(2, '0')}</Text>
                  <Text style={styles.pictorialDesc}>{pictorial.description || 'No description provided.'}</Text>
                </View>
              ))}
            </>
          )}

          {/* Page 6 - EMPTY HAZARDS */}
          {pageNum === 6 && (
            <>
              <Text style={styles.sectionTitle}>6. HSE Gaps & Action Tracker</Text>
              
              {/* Hazards Table */}
              <View style={styles.table}>
                <View style={styles.tableHeader}>
                  <Text style={styles.col1}>No</Text>
                  <Text style={[styles.tableCell, { flex: 3 }]}>Hazard Observation</Text>
                  <Text style={[styles.tableCell, { flex: 3 }]}>Recommendations</Text>
                  <Text style={[styles.tableCell, { flex: 1.5 }]}>Date Closed</Text>
                </View>
                {reportData.hazards.map((hazard, index) => (
                  <View key={index} style={getRowStyle(index)}>
                    <Text style={styles.col1}>{index + 1}</Text>
                    <Text style={[styles.tableCell, { flex: 3 }]}>{hazard.hazard || '—'}</Text>
                    <Text style={[styles.tableCell, { flex: 3 }]}>{hazard.recommendation || '—'}</Text>
                    <Text style={[styles.tableCell, { flex: 1.5, textAlign: 'center' }]}>{hazard.date || '—'}</Text>
                  </View>
                ))}
              </View>

              {/* Signatures */}
              <View style={styles.signatureSection}>
                <View style={styles.signatureBox}>
                  <Text style={styles.signatureTitle}>Prepared By</Text>
                  <View style={styles.signatureLine} />
                  <Text style={styles.signatureText}>Name: {reportData.preparedBy.name || '____________________'}</Text>
                  <Text style={styles.signatureText}>Title: {reportData.preparedBy.title || '____________________'}</Text>
                  <Text style={styles.signatureText}>Email: {reportData.preparedBy.email || '____________________'}</Text>
                  <Text style={styles.signatureText}>Tel: {reportData.preparedBy.tel || '____________________'}</Text>
                </View>
                
                {reportData.reviewedBy && (
                  <View style={styles.signatureBox}>
                    <Text style={styles.signatureTitle}>Reviewed By</Text>
                    <View style={styles.signatureLine} />
                    <Text style={styles.signatureText}>Name: {reportData.reviewedBy.name || '____________________'}</Text>
                    <Text style={styles.signatureText}>Title: {reportData.reviewedBy.title || '____________________'}</Text>
                    <Text style={styles.signatureText}>Email: {reportData.reviewedBy.email || '____________________'}</Text>
                    <Text style={styles.signatureText}>Tel: {reportData.reviewedBy.tel || '____________________'}</Text>
                  </View>
                )}
              </View>
            </>
          )}

          {/* Footer with page number */}
          <Text style={styles.footer}>Page {pageNum} of 6 • HSE Monthly Report • {reportData.reportingPeriod}</Text>
        </Page>
      ))}
    </Document>
  )
}