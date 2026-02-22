"use client"

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer"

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
    padding: 30,
    fontSize: 9,
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 15,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1e3c72",
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "bold",
    backgroundColor: "#e6e9f0",
    padding: 4,
    marginBottom: 6,
    borderLeftWidth: 2,
    borderLeftColor: "#1e3c72",
  },
  table: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    marginBottom: 8,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f0f2f5",
    borderBottomWidth: 1,
    borderBottomColor: "#CCCCCC",
    padding: 4,
    fontWeight: "bold",
    fontSize: 8,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
    padding: 4,
    fontSize: 8,
    minHeight: 18,
  },
  tableCell: {
    flex: 1,
    paddingHorizontal: 2,
  },
  // Page 1 specific styles
  infoGrid: {
    borderWidth: 1,
    borderColor: "#CCCCCC",
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#CCCCCC",
  },
  infoCell: {
    flex: 1,
    padding: 4,
    borderRightWidth: 1,
    borderRightColor: "#CCCCCC",
  },
  lastInfoCell: {
    flex: 1,
    padding: 4,
  },
  
  // Column widths for different tables
  col1: { width: "8%" },
  col2: { width: "42%" },
  col3: { width: "15%" },
  col4: { width: "15%" },
  col5: { width: "20%" },
  
  // Personnel/Equipment table
  personCol1: { width: "10%" },
  personCol2: { width: "50%" },
  personCol3: { width: "40%" },
  
  // PPE table
  ppeCol1: { width: "25%" },
  ppeCol2: { width: "12%" },
  ppeCol3: { width: "12%" },
  ppeCol4: { width: "12%" },
  ppeCol5: { width: "12%" },
  ppeCol6: { width: "12%" },
  ppeCol7: { width: "15%" },
  
  // Commentary box
  commentaryBox: {
    backgroundColor: "#f9f9f9",
    padding: 6,
    borderWidth: 1,
    borderColor: "#DDDDDD",
    marginBottom: 8,
  },
  focusBox: {
    backgroundColor: "#fff3cd",
    padding: 6,
    borderWidth: 1,
    borderColor: "#ffeeba",
    marginBottom: 8,
  },
  
  // Signature section
  signatureSection: {
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#CCCCCC",
    paddingTop: 8,
  },
  signatureBox: {
    width: "48%",
  },
  signatureLine: {
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#000000",
    width: "100%",
    marginBottom: 3,
  },
  
  // Heinrich pyramid placeholder
  pyramidPlaceholder: {
    height: 60,
    backgroundColor: "#f0f0f0",
    borderWidth: 1,
    borderColor: "#CCCCCC",
    marginBottom: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  
  // Pictorial section
  pictorialRow: {
    flexDirection: "row",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    padding: 4,
  },
  pictorialNo: {
    width: "10%",
    fontWeight: "bold",
  },
  pictorialDesc: {
    width: "90%",
  },
})

export default function HSEExactPdf({ data }: { data: HSEReportData }) {
  // Default empty data structure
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
      { no: 1, description: "TBT in full attendance\nFull PPE compliance\nTopic of discussion; fatigue avoidance\n➢ Workers should take rests to avoid fatigue\n➢ Everyone is responsible for removal of debris and keeping their area of work clean\n➢ Workers should avoid shortcuts that might lead to injuries which later causes exhaustion during work" },
      { no: 2, description: "Technicians at KIBERA site doing piping on a slab\nWorkers were advised to have appropriate PPEs for the particular task of the day" },
      { no: 3, description: "It was noted that most technicians at different sites do not have the appropriate attire for work hence HSE advised that they have necessary attire.\nHSE also noticed that workers do not have OVERALLS/REFLECTORS hence the company is required to provide them with one for easier visibility/recognition during matters safety.\nWorkers doing wiring using a stable and erect ladder while working at height." },
    ],
    hazards: [
      { hazard: "Sharp edges: the cable trays have very sharp edges that can lead to cuts and minor injuries", recommendation: "The workers were advised to have proper hand gloves on while handling those cable trays until work was done", date: "31/03/2025" },
      { hazard: "Fall hazards: workers reinforcing the roof and those on the scaffold were at a high risk of trip and fall", recommendation: "The workers were reminded to have their harness on, have a safe access, have stable and erect scaffold and avoid the edges that could trigger fall. The existing scaffold was inspected before use.", date: "31/03/2025" },
      { hazard: "Provision of PPEs: HSE advised that all CEIL technicians should be provided with OVERALLS for visibility and other PPEs for liability.", recommendation: "", date: "31/03/2025" },
    ],
    preparedBy: {
      name: "Angela Nyanjua",
      title: "Safety, health and environment officer",
      email: "angelanyanjua470@gmail.com",
      tel: "0701769366",
    },
    reviewedBy: {
      name: "Kevin Dimo",
      title: "Safety, health and Environment Coordinator",
      email: "dimo@centralelectricals.com",
      tel: "0712677652",
    },
  }

  // Merge provided data with defaults
  const reportData = { ...defaultData, ...data }

  return (
    <Document>
      {/* Page 1 */}
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.title}>MONTHLY HSE REPORT</Text>
            <Text>{reportData.reportingPeriod}</Text>
          </View>
        </View>

        {/* Project Info Grid */}
        <View style={styles.infoGrid}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>PROJECT NAME</Text>
            <Text style={[styles.infoCell, { flex: 3 }]}>{reportData.projectName}</Text>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>Report No.</Text>
            <Text style={styles.lastInfoCell}>{reportData.reportNumber}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>LOCATION</Text>
            <Text style={[styles.infoCell, { flex: 3 }]}>{reportData.location}</Text>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>REPORT</Text>
            <Text style={styles.lastInfoCell}>{reportData.report}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>MAIN CONTRACTOR</Text>
            <Text style={[styles.infoCell, { flex: 3 }]}>{reportData.mainContractor}</Text>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>START DATE</Text>
            <Text style={styles.lastInfoCell}>{reportData.startDate}</Text>
          </View>
          
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>END DATE</Text>
            <Text style={[styles.infoCell, { flex: 3 }]}>{reportData.endDate}</Text>
            <Text style={[styles.infoCell, { fontWeight: "bold" }]}>WEATHER</Text>
            <Text style={styles.lastInfoCell}>{reportData.weather}</Text>
          </View>
        </View>

        {/* Ongoing Works */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>List of ongoing works on site</Text>
          {reportData.works.map((work, index) => (
            <Text key={index} style={styles.tableCell}>{index + 1}. {work}</Text>
          ))}
        </View>

        {/* Personnel and Equipment Tables */}
        <View style={{ flexDirection: "row", gap: 10 }}>
          {/* Personnel Table */}
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Project Personnel</Text>
            <View style={styles.table}>
              <View style={styles.tableHeader}>
                <Text style={styles.personCol1}>No</Text>
                <Text style={styles.personCol2}>Role</Text>
                <Text style={styles.personCol3}>Number of employees</Text>
              </View>
              {reportData.personnel.map((person, index) => (
                <View key={index} style={styles.tableRow}>
                  <Text style={styles.personCol1}>{index + 1}</Text>
                  <Text style={styles.personCol2}>{person.role}</Text>
                  <Text style={styles.personCol3}>{person.number}</Text>
                </View>
              ))}
              <View style={[styles.tableRow, { fontWeight: "bold" }]}>
                <Text style={styles.personCol1}></Text>
                <Text style={styles.personCol2}>TOTAL</Text>
                <Text style={styles.personCol3}>
                  {reportData.personnel.reduce((sum, p) => sum + (p.number || 0), 0)}
                </Text>
              </View>
            </View>
          </View>

          {/* Equipment Table */}
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Machinery/equipment list</Text>
            <View style={styles.table}>
              <View style={styles.tableHeader}>
                <Text style={styles.personCol1}>No</Text>
                <Text style={styles.personCol2}>Item</Text>
                <Text style={styles.personCol3}>Quantity</Text>
              </View>
              {reportData.equipment.map((eq, index) => (
                <View key={index} style={styles.tableRow}>
                  <Text style={styles.personCol1}>{index + 1}</Text>
                  <Text style={styles.personCol2}>{eq.item}</Text>
                  <Text style={styles.personCol3}>{eq.quantity}</Text>
                </View>
              ))}
              <View style={[styles.tableRow, { fontWeight: "bold" }]}>
                <Text style={styles.personCol1}></Text>
                <Text style={styles.personCol2}>TOTAL</Text>
                <Text style={styles.personCol3}>
                  {reportData.equipment.reduce((sum, e) => sum + (e.quantity || 0), 0)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Page>

      {/* Page 2 */}
      <Page size="A4" style={styles.page}>
        {/* Heinrich Pyramid Placeholder */}
        <View style={styles.pyramidPlaceholder}>
          <Text>Heinrich Pyramid</Text>
        </View>

        {/* Commentary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Commentary</Text>
          <View style={styles.commentaryBox}>
            <Text style={styles.tableCell}>{reportData.commentary || `"We have achieved 1352hrs safe man hours without a lost time injury" Zero LTI (Lost Time Injury) since inception.`}</Text>
            <Text style={[styles.tableCell, { marginTop: 4 }]}>• TBT session conducted with 100% attendance - Mandatory</Text>
            <Text style={styles.tableCell}>• Zero fatality case Injury incident recorded</Text>
            <Text style={styles.tableCell}>• Inspection of tools and equipment 100% supervision and monitoring</Text>
            <Text style={styles.tableCell}>• Workers engaged in great team work during manual handling</Text>
            <Text style={styles.tableCell}>• Issuance of PPE's</Text>
            <Text style={styles.tableCell}>• Workers took a lot of water to avoid dehydration</Text>
          </View>
        </View>

        {/* Focus Area */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Focus Area</Text>
          <View style={styles.focusBox}>
            <Text style={styles.tableCell}>{reportData.focusArea}</Text>
          </View>
        </View>
      </Page>

      {/* Page 3 */}
      <Page size="A4" style={styles.page}>
        {/* HSE Activities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>1. Health, Safety & Environmental activities</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableCell, { flex: 3 }]}>Description</Text>
              <Text style={styles.tableCell}>Today</Text>
              <Text style={styles.tableCell}>Week</Text>
              <Text style={styles.tableCell}>Month</Text>
              <Text style={styles.tableCell}>Year</Text>
            </View>
            {reportData.activities.map((activity, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 3 }]}>{activity.description}</Text>
                <Text style={styles.tableCell}>{activity.today}</Text>
                <Text style={styles.tableCell}>{activity.week}</Text>
                <Text style={styles.tableCell}>{activity.month}</Text>
                <Text style={styles.tableCell}>{activity.year}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Hazards Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Hazards and noncompliance statistics</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.col1}>Sr. No</Text>
              <Text style={styles.col2}>Number of hazard and Noncompliance observations</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>Observations</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>Remarks</Text>
            </View>
            
            <View style={styles.tableRow}>
              <Text style={styles.col1}>Today</Text>
              <Text style={styles.col2}>{reportData.hazardStats.todayObs}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{reportData.hazardStats.todayPending}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{reportData.hazardStats.todayClosed}</Text>
            </View>
            
            <View style={styles.tableRow}>
              <Text style={styles.col1}>Year to date</Text>
              <Text style={styles.col2}>{reportData.hazardStats.yearObs}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{reportData.hazardStats.yearPending}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{reportData.hazardStats.yearClosed}</Text>
            </View>
            
            <View style={[styles.tableRow, { fontWeight: "bold" }]}>
              <Text style={styles.col1}>Total</Text>
              <Text style={styles.col2}>{reportData.hazardStats.todayObs + reportData.hazardStats.yearObs}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{reportData.hazardStats.todayPending + reportData.hazardStats.yearPending}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{reportData.hazardStats.todayClosed + reportData.hazardStats.yearClosed}</Text>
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
              <View key={index} style={styles.tableRow}>
                <Text style={styles.ppeCol1}>{item.item}</Text>
                <Text style={styles.ppeCol2}>{item.today}</Text>
                <Text style={styles.ppeCol3}>{item.week}</Text>
                <Text style={styles.ppeCol4}>{item.month}</Text>
                <Text style={styles.ppeCol5}>{item.year}</Text>
                <Text style={styles.ppeCol6}>{item.balance}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>

      {/* Page 4 */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionTitle}>4. Cumulative health and Safety Statistics</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.col1}>NO</Text>
            <Text style={[styles.tableCell, { flex: 4 }]}>Title</Text>
            <Text style={styles.tableCell}>Today</Text>
            <Text style={styles.tableCell}>Week</Text>
            <Text style={styles.tableCell}>Month</Text>
            <Text style={styles.tableCell}>Year</Text>
          </View>
          {reportData.cumulativeStats.map((stat) => (
            <View key={stat.no} style={styles.tableRow}>
              <Text style={styles.col1}>{stat.no}</Text>
              <Text style={[styles.tableCell, { flex: 4 }]}>{stat.title}</Text>
              <Text style={styles.tableCell}>{stat.today}</Text>
              <Text style={styles.tableCell}>{stat.week}</Text>
              <Text style={styles.tableCell}>{stat.month}</Text>
              <Text style={styles.tableCell}>{stat.year}</Text>
            </View>
          ))}
        </View>
      </Page>

      {/* Page 5 */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionTitle}>5. Pictorials (Activities/events and good practice)</Text>
        {reportData.pictorials.map((pictorial) => (
          <View key={pictorial.no} style={styles.pictorialRow}>
            <Text style={styles.pictorialNo}>{pictorial.no.toString().padStart(2, '0')}</Text>
            <Text style={styles.pictorialDesc}>{pictorial.description}</Text>
          </View>
        ))}
      </Page>

      {/* Page 6 */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionTitle}>6. HSE gaps/observations/findings of the day action tracker</Text>
        
        {/* Hazards Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.col1}>No</Text>
            <Text style={[styles.tableCell, { flex: 3 }]}>Hazard observation</Text>
            <Text style={[styles.tableCell, { flex: 3 }]}>Recommendations</Text>
            <Text style={[styles.tableCell, { flex: 1.5 }]}>Date closed</Text>
          </View>
          {reportData.hazards.map((hazard, index) => (
            <View key={index} style={styles.tableRow}>
              <Text style={styles.col1}>{index + 1}</Text>
              <Text style={[styles.tableCell, { flex: 3 }]}>{hazard.hazard}</Text>
              <Text style={[styles.tableCell, { flex: 3 }]}>{hazard.recommendation}</Text>
              <Text style={[styles.tableCell, { flex: 1.5 }]}>{hazard.date}</Text>
            </View>
          ))}
        </View>

        {/* Signatures */}
        <View style={styles.signatureSection}>
          <View style={styles.signatureBox}>
            <Text style={[styles.tableCell, { fontWeight: "bold" }]}>Report Prepared by:</Text>
            <View style={styles.signatureLine} />
            <Text>Name - {reportData.preparedBy.name}</Text>
            <Text>Title - {reportData.preparedBy.title}</Text>
            <Text>Email - {reportData.preparedBy.email}</Text>
            <Text>Tel - {reportData.preparedBy.tel}</Text>
          </View>
          
          {reportData.reviewedBy && (
            <View style={styles.signatureBox}>
              <Text style={[styles.tableCell, { fontWeight: "bold" }]}>Report Reviewed by:</Text>
              <View style={styles.signatureLine} />
              <Text>Name - {reportData.reviewedBy.name}</Text>
              <Text>Title - {reportData.reviewedBy.title}</Text>
              <Text>Email - {reportData.reviewedBy.email}</Text>
              <Text>Tel - {reportData.reviewedBy.tel}</Text>
            </View>
          )}
        </View>
      </Page>
    </Document>
  )
}