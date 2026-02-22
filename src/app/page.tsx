"use client"

import { useForm, useFieldArray } from "react-hook-form"
import { pdf } from "@react-pdf/renderer"
import HSEExactPdf from "@/components/HSEPdfDocument"
import { useState } from "react"

type Activity = {
  description: string
  today: number
  week: number
  month: number
  year: number
}

type Hazard = {
  hazard: string
  recommendation: string
  date: string
}

type Personnel = {
  role: string
  number: number
}

type Equipment = {
  item: string
  quantity: number
}

type PPEIssuance = {
  item: string
  today: number
  week: number
  month: number
  year: number
  balance: number
}

type CumulativeStat = {
  no: number
  title: string
  today: number
  week: number
  month: number
  year: number
}

type Pictorial = {
  no: number
  description: string
}

type PreparedBy = {
  name: string
  title: string
  email: string
  tel: string
}

type FormData = {
  // Page 1
  reportNumber: string
  reportingPeriod: {
    month: string
    year: string
  }
  projectName: string
  location: string
  report: string
  mainContractor: string
  startDate: string
  endDate: string
  weather: string
  works: { name: string }[]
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

// Month options
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

// Year options (current year and next 5 years)
const currentYear = new Date().getFullYear()
const years = Array.from({ length: 6 }, (_, i) => (currentYear + i).toString())

// Default values from the sample (pre-filled but editable)
const defaultCumulativeStats: CumulativeStat[] = [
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
]

const defaultActivities: Activity[] = [
  { description: "Management Walkthrough/Tours/GEMBA(Daily)", today: 1, week: 6, month: 18, year: 9 },
  { description: "HSE Audits (Quarterly)", today: 0, week: 0, month: 0, year: 0 },
  { description: "HSE inspections (Weekly)", today: 0, week: 1, month: 4, year: 8 },
  { description: "Job safety Analysis/Method statements", today: 1, week: 6, month: 18, year: 9 },
  { description: "Machinery / tools inspections", today: 1, week: 7, month: 11, year: 17 },
  { description: "HSE Trainings (Monthly)", today: 0, week: 0, month: 0, year: 0 },
  { description: "Safety inductions", today: 0, week: 10, month: 10, year: 18 },
  { description: "Daily Toolbox Talk (Daily)", today: 1, week: 6, month: 18, year: 9 },
]

const defaultPPEIssuance: PPEIssuance[] = [
  { item: "HELMETS", today: 0, week: 0, month: 0, year: 15, balance: 0 },
  { item: "SAFETY GLOVES", today: 0, week: 8, month: 15, year: 20, balance: 0 },
  { item: "SAFETY GLASS", today: 0, week: 0, month: 2, year: 15, balance: 0 },
  { item: "Safety VEST", today: 0, week: 1, month: 9, year: 15, balance: 0 },
  { item: "RESPIRATOR/MASK", today: 0, week: 5, month: 5, year: 6, balance: 0 },
  { item: "SAFETY SHOES", today: 0, week: 0, month: 0, year: 15, balance: 0 },
  { item: "SAFETY HARNESS", today: 0, week: 0, month: 0, year: 6, balance: 0 },
  { item: "Overalls", today: 0, week: 0, month: 0, year: 13, balance: 0 },
]

const defaultPictorials: Pictorial[] = [
  { 
    no: 1, 
    description: "TBT in full attendance\nFull PPE compliance\nTopic of discussion; fatigue avoidance\n➢ Workers should take rests to avoid fatigue\n➢ Everyone is responsible for removal of debris and keeping their area of work clean\n➢ Workers should avoid shortcuts that might lead to injuries which later causes exhaustion during work" 
  },
  { 
    no: 2, 
    description: "Technicians at KIBERA site doing piping on a slab\nWorkers were advised to have appropriate PPEs for the particular task of the day" 
  },
  { 
    no: 3, 
    description: "It was noted that most technicians at different sites do not have the appropriate attire for work hence HSE advised that they have necessary attire.\nHSE also noticed that workers do not have OVERALLS/REFLECTORS hence the company is required to provide them with one for easier visibility/recognition during matters safety.\nWorkers doing wiring using a stable and erect ladder while working at height." 
  },
]

const defaultHazards: Hazard[] = [
  { hazard: "Sharp edges: the cable trays have very sharp edges that can lead to cuts and minor injuries", recommendation: "The workers were advised to have proper hand gloves on while handling those cable trays until work was done", date: "2025-03-31" },
  { hazard: "Fall hazards: workers reinforcing the roof and those on the scaffold were at a high risk of trip and fall", recommendation: "The workers were reminded to have their harness on, have a safe access, have stable and erect scaffold and avoid the edges that could trigger fall. The existing scaffold was inspected before use.", date: "2025-03-31" },
  { hazard: "Provision of PPEs: HSE advised that all CEIL technicians should be provided with OVERALLS for visibility and other PPEs for liability.", recommendation: "", date: "2025-03-31" },
]

export default function HSEReportPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState(1)

  const { register, control, handleSubmit, watch } = useForm<FormData>({
    defaultValues: {
      // Page 1
      reportNumber: "003",
      reportingPeriod: {
        month: "March",
        year: "2025"
      },
      projectName: "",
      location: "",
      report: "",
      mainContractor: "",
      startDate: "",
      endDate: "",
      weather: "",
      works: [{ name: "" }, { name: "" }, { name: "" }, { name: "" }],
      personnel: Array(9).fill(null).map(() => ({ role: "", number: 0 })),
      equipment: Array(9).fill(null).map(() => ({ item: "", quantity: 0 })),
      
      // Page 2
      commentary: "",
      focusArea: "",
      
      // Page 3
      activities: defaultActivities,
      hazardStats: {
        todayObs: 15,
        todayPending: 10,
        todayClosed: 5,
        yearObs: 38,
        yearPending: 16,
        yearClosed: 22,
      },
      ppeIssuance: defaultPPEIssuance,
      
      // Page 4
      cumulativeStats: defaultCumulativeStats,
      
      // Page 5
      pictorials: defaultPictorials,
      
      // Page 6
      hazards: defaultHazards,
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
  })

  const { fields: workFields, append: appendWork, remove: removeWork } = useFieldArray({ 
    control, 
    name: "works" 
  })
  
  const { fields: personnelFields, append: appendPersonnel, remove: removePersonnel } = useFieldArray({ 
    control, 
    name: "personnel" 
  })
  
  const { fields: equipmentFields, append: appendEquipment, remove: removeEquipment } = useFieldArray({ 
    control, 
    name: "equipment" 
  })
  
  const { fields: activityFields, append: appendActivity, remove: removeActivity } = useFieldArray({ 
    control, 
    name: "activities" 
  })
  
  const { fields: ppeFields, append: appendPPE, remove: removePPE } = useFieldArray({ 
    control, 
    name: "ppeIssuance" 
  })
  
  const { fields: pictorialFields, append: appendPictorial, remove: removePictorial } = useFieldArray({ 
    control, 
    name: "pictorials" 
  })
  
  const { fields: hazardFields, append: appendHazard, remove: removeHazard } = useFieldArray({ 
    control, 
    name: "hazards" 
  })

  const onSubmit = async (formData: FormData) => {
    setIsGenerating(true)
    
    try {
      // Format reporting period as "MONTH YEAR" (e.g., "MARCH 2025")
      const formattedReportingPeriod = `${formData.reportingPeriod.month.toUpperCase()} ${formData.reportingPeriod.year}`
      
      // Transform the data for PDF
      const dataForPdf = {
        ...formData,
        reportingPeriod: formattedReportingPeriod,
        works: formData.works.map(w => w.name).filter(name => name.trim() !== ""),
        personnel: formData.personnel.filter(p => p.role.trim() !== "" || p.number > 0),
        equipment: formData.equipment.filter(e => e.item.trim() !== "" || e.quantity > 0),
        activities: formData.activities,
        ppeIssuance: formData.ppeIssuance,
        cumulativeStats: formData.cumulativeStats,
        pictorials: formData.pictorials,
        hazards: formData.hazards,
      }
    
      const blob = await pdf(<HSEExactPdf data={dataForPdf} />).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `HSE-Monthly-Report-${formattedReportingPeriod.replace(/\s+/g, '-')}.pdf`
      link.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("There was an error generating the PDF. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const inputStyle = "w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black text-sm"
  const selectStyle = "w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black text-sm bg-white"
  const sectionStyle = "space-y-4 p-4 border border-gray-200 rounded-lg"
  const labelStyle = "block text-sm font-medium text-gray-700 mb-1"

  // Mobile-responsive tabs navigation
  const tabs = [
    { id: 1, name: "Project Info", icon: "📋" },
    { id: 2, name: "Personnel", icon: "👥" },
    { id: 3, name: "Commentary", icon: "📝" },
    { id: 4, name: "Activities", icon: "📊" },
    { id: 5, name: "Statistics", icon: "📈" },
    { id: 6, name: "PPE", icon: "🦺" },
    { id: 7, name: "Cumulative", icon: "📉" },
    { id: 8, name: "Pictorials", icon: "🖼️" },
    { id: 9, name: "Hazards", icon: "⚠️" },
    { id: 10, name: "Signatures", icon: "✍️" },
  ]

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 bg-white">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center">Monthly HSE Report Form</h1>
      
      {/* Mobile-friendly tab navigation - horizontal scroll on mobile */}
      <div className="mb-6 overflow-x-auto pb-2 hide-scrollbar">
        <div className="flex space-x-2 min-w-max sm:min-w-0 sm:flex-wrap sm:justify-center sm:space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-black text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <span className="mr-1">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Tab 1: Project Information */}
        {activeTab === 1 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">📋 Project Information</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className={labelStyle}>Report Number</label>
                <input {...register("reportNumber")} placeholder="e.g., 003" className={inputStyle} />
              </div>
              <div>
                <label className={labelStyle}>Reporting Period</label>
                <div className="grid grid-cols-2 gap-2">
                  <select 
                    {...register("reportingPeriod.month")} 
                    className={selectStyle}
                  >
                    {months.map((month) => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </select>
                  <select 
                    {...register("reportingPeriod.year")} 
                    className={selectStyle}
                  >
                    {years.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelStyle}>Project Name</label>
                <input {...register("projectName")} placeholder="Enter project name" className={inputStyle} />
              </div>
              <div>
                <label className={labelStyle}>Location</label>
                <input {...register("location")} placeholder="Enter location" className={inputStyle} />
              </div>
              <div>
                <label className={labelStyle}>Report</label>
                <input {...register("report")} placeholder="Report type" className={inputStyle} />
              </div>
              <div>
                <label className={labelStyle}>Main Contractor</label>
                <input {...register("mainContractor")} placeholder="Enter main contractor" className={inputStyle} />
              </div>
              <div>
                <label className={labelStyle}>Start Date</label>
                <input type="date" {...register("startDate")} className={inputStyle} />
              </div>
              <div>
                <label className={labelStyle}>End Date</label>
                <input type="date" {...register("endDate")} className={inputStyle} />
              </div>
              <div>
                <label className={labelStyle}>Weather</label>
                <input {...register("weather")} placeholder="Weather conditions" className={inputStyle} />
              </div>
            </div>

            {/* Ongoing Works */}
            <div className="mt-4">
              <label className={labelStyle}>Ongoing Works</label>
              {workFields.map((field, i) => (
                <div key={field.id} className="flex flex-col sm:flex-row gap-2 mb-2">
                  <input
                    {...register(`works.${i}.name` as const)}
                    placeholder={`Work ${i + 1}`}
                    className={inputStyle}
                  />
                  {workFields.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeWork(i)}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 w-full sm:w-auto"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => appendWork({ name: "" })}
                className="text-sm bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 mt-2 w-full sm:w-auto"
              >
                + Add Work
              </button>
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(2)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Personnel and Equipment */}
        {activeTab === 2 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">👥 Personnel & Equipment</h2>
            
            {/* Personnel - Mobile optimized */}
            <div>
              <h3 className="font-medium mb-2">Project Personnel</h3>
              {personnelFields.map((field, i) => (
                <div key={field.id} className="flex flex-col sm:flex-row gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
                  <input
                    {...register(`personnel.${i}.role` as const)}
                    placeholder="Role"
                    className={inputStyle}
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      {...register(`personnel.${i}.number` as const, { valueAsNumber: true })}
                      placeholder="Number"
                      className={`${inputStyle} flex-1`}
                    />
                    {personnelFields.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => removePersonnel(i)}
                        className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => appendPersonnel({ role: "", number: 0 })}
                className="text-sm bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 w-full sm:w-auto"
              >
                + Add Personnel
              </button>
            </div>

            {/* Equipment - Mobile optimized */}
            <div className="mt-6">
              <h3 className="font-medium mb-2">Machinery/Equipment</h3>
              {equipmentFields.map((field, i) => (
                <div key={field.id} className="flex flex-col sm:flex-row gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
                  <input
                    {...register(`equipment.${i}.item` as const)}
                    placeholder="Item"
                    className={inputStyle}
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      {...register(`equipment.${i}.quantity` as const, { valueAsNumber: true })}
                      placeholder="Qty"
                      className={`${inputStyle} flex-1`}
                    />
                    {equipmentFields.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => removeEquipment(i)}
                        className="px-3 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => appendEquipment({ item: "", quantity: 0 })}
                className="text-sm bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 w-full sm:w-auto"
              >
                + Add Equipment
              </button>
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(1)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(3)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Commentary and Focus Area */}
        {activeTab === 3 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">📝 Commentary & Focus Area</h2>
            
            <div>
              <label className={labelStyle}>Commentary</label>
              <textarea 
                {...register("commentary")} 
                placeholder="Major Incidents, Critical observations, major non-conformances, key milestones..."
                rows={6}
                className={`${inputStyle} h-32`}
              />
            </div>
            
            <div>
              <label className={labelStyle}>Focus Area</label>
              <textarea 
                {...register("focusArea")} 
                placeholder="Focus area for this period..."
                rows={4}
                className={`${inputStyle} h-24`}
              />
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(2)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(4)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: HSE Activities */}
        {activeTab === 4 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">📊 HSE Activities</h2>
            
            {/* Activities - Mobile optimized as cards */}
            <div>
              <h3 className="font-medium mb-2">HSE Activities</h3>
              <div className="space-y-4">
                {activityFields.map((field, i) => (
                  <div key={field.id} className="p-3 bg-gray-50 rounded-lg border">
                    <div className="mb-2">
                      <input
                        {...register(`activities.${i}.description` as const)}
                        className={inputStyle}
                        placeholder="Activity description"
                      />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <div>
                        <label className="text-xs text-gray-600">Today</label>
                        <input
                          type="number"
                          {...register(`activities.${i}.today` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Week</label>
                        <input
                          type="number"
                          {...register(`activities.${i}.week` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Month</label>
                        <input
                          type="number"
                          {...register(`activities.${i}.month` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Year</label>
                        <input
                          type="number"
                          {...register(`activities.${i}.year` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                    </div>
                    {activityFields.length > 8 && (
                      <button 
                        type="button" 
                        onClick={() => removeActivity(i)}
                        className="mt-2 w-full bg-red-100 text-red-600 py-1 rounded-lg text-sm hover:bg-red-200"
                      >
                        Remove Activity
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => appendActivity({ description: "", today: 0, week: 0, month: 0, year: 0 })}
                className="text-sm bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 mt-4 w-full sm:w-auto"
              >
                + Add Activity
              </button>
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(3)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(5)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 5: Hazard Statistics */}
        {activeTab === 5 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">📈 Hazard Statistics</h2>
            
            {/* Hazard Stats - Mobile optimized grid */}
            <div>
              <h3 className="font-medium mb-2">Hazard Statistics</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <label className="text-xs text-gray-600 block">Today Obs</label>
                  <input type="number" {...register("hazardStats.todayObs", { valueAsNumber: true })} className={inputStyle} />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <label className="text-xs text-gray-600 block">Today Pending</label>
                  <input type="number" {...register("hazardStats.todayPending", { valueAsNumber: true })} className={inputStyle} />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <label className="text-xs text-gray-600 block">Today Closed</label>
                  <input type="number" {...register("hazardStats.todayClosed", { valueAsNumber: true })} className={inputStyle} />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <label className="text-xs text-gray-600 block">Year Obs</label>
                  <input type="number" {...register("hazardStats.yearObs", { valueAsNumber: true })} className={inputStyle} />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <label className="text-xs text-gray-600 block">Year Pending</label>
                  <input type="number" {...register("hazardStats.yearPending", { valueAsNumber: true })} className={inputStyle} />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <label className="text-xs text-gray-600 block">Year Closed</label>
                  <input type="number" {...register("hazardStats.yearClosed", { valueAsNumber: true })} className={inputStyle} />
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(4)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(6)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 6: PPE Issuance */}
        {activeTab === 6 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">🦺 PPE Issuance</h2>
            
            {/* PPE Issuance - Mobile optimized cards */}
            <div>
              <h3 className="font-medium mb-2">PPE Issuance</h3>
              <div className="space-y-4">
                {ppeFields.map((field, i) => (
                  <div key={field.id} className="p-3 bg-gray-50 rounded-lg border">
                    <div className="mb-2">
                      <input
                        {...register(`ppeIssuance.${i}.item` as const)}
                        className={inputStyle}
                        placeholder="PPE Item"
                      />
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      <div>
                        <label className="text-xs text-gray-600">Today</label>
                        <input
                          type="number"
                          {...register(`ppeIssuance.${i}.today` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Week</label>
                        <input
                          type="number"
                          {...register(`ppeIssuance.${i}.week` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Month</label>
                        <input
                          type="number"
                          {...register(`ppeIssuance.${i}.month` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Year</label>
                        <input
                          type="number"
                          {...register(`ppeIssuance.${i}.year` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Balance</label>
                        <input
                          type="number"
                          {...register(`ppeIssuance.${i}.balance` as const, { valueAsNumber: true })}
                          className={`${inputStyle} text-center`}
                        />
                      </div>
                      <div className="flex items-end">
                        {ppeFields.length > 8 && (
                          <button 
                            type="button" 
                            onClick={() => removePPE(i)}
                            className="w-full bg-red-100 text-red-600 py-2 rounded-lg text-sm hover:bg-red-200"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => appendPPE({ item: "", today: 0, week: 0, month: 0, year: 0, balance: 0 })}
                className="text-sm bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 mt-4 w-full sm:w-auto"
              >
                + Add PPE Item
              </button>
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(5)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(7)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 7: Cumulative Statistics */}
        {activeTab === 7 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">📉 Cumulative Statistics</h2>
            
            {/* Cumulative Stats - Mobile optimized accordion */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {defaultCumulativeStats.map((stat, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-lg border">
                  <div className="font-medium text-sm mb-2">{stat.no}. {stat.title}</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div>
                      <label className="text-xs text-gray-600">Today</label>
                      <input
                        type="number"
                        {...register(`cumulativeStats.${i}.today` as const, { valueAsNumber: true })}
                        className={`${inputStyle} text-center`}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">Week</label>
                      <input
                        type="number"
                        {...register(`cumulativeStats.${i}.week` as const, { valueAsNumber: true })}
                        className={`${inputStyle} text-center`}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">Month</label>
                      <input
                        type="number"
                        {...register(`cumulativeStats.${i}.month` as const, { valueAsNumber: true })}
                        className={`${inputStyle} text-center`}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">Year</label>
                      <input
                        type="number"
                        {...register(`cumulativeStats.${i}.year` as const, { valueAsNumber: true })}
                        className={`${inputStyle} text-center`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(6)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(8)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 8: Pictorials */}
        {activeTab === 8 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">🖼️ Pictorials</h2>
            
            {pictorialFields.map((field, i) => (
              <div key={field.id} className="mb-4 p-3 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">Pictorial {i + 1}</h3>
                  {pictorialFields.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removePictorial(i)}
                      className="text-red-600 hover:text-red-800 px-3 py-1 bg-red-50 rounded-lg"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input type="hidden" {...register(`pictorials.${i}.no`)} value={i + 1} />
                <textarea
                  {...register(`pictorials.${i}.description` as const)}
                  placeholder="Description"
                  rows={4}
                  className={`${inputStyle} w-full`}
                />
              </div>
            ))}
            <button
              type="button"
              onClick={() => appendPictorial({ no: pictorialFields.length + 1, description: "" })}
              className="text-sm bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 w-full sm:w-auto"
            >
              + Add Pictorial
            </button>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(7)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(9)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 9: Hazards */}
        {activeTab === 9 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">⚠️ HSE Gaps/Observations</h2>
            
            {hazardFields.map((field, i) => (
              <div key={field.id} className="mb-4 p-3 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium">Hazard {i + 1}</h4>
                  {hazardFields.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeHazard(i)}
                      className="text-red-600 hover:text-red-800 px-3 py-1 bg-red-50 rounded-lg"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  <textarea
                    {...register(`hazards.${i}.hazard` as const)}
                    placeholder="Hazard observation"
                    rows={2}
                    className={inputStyle}
                  />
                  <textarea
                    {...register(`hazards.${i}.recommendation` as const)}
                    placeholder="Recommendations"
                    rows={2}
                    className={inputStyle}
                  />
                  <input
                    type="date"
                    {...register(`hazards.${i}.date` as const)}
                    className={inputStyle}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => appendHazard({ hazard: "", recommendation: "", date: "" })}
              className="text-sm bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 w-full sm:w-auto"
            >
              + Add Hazard
            </button>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(8)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => setActiveTab(10)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Tab 10: Signatures */}
        {activeTab === 10 && (
          <div className={sectionStyle}>
            <h2 className="text-lg sm:text-xl font-semibold border-b pb-2">✍️ Signatures</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium mb-3 text-base">Prepared By</h3>
                <div className="space-y-3">
                  <input 
                    {...register("preparedBy.name")} 
                    placeholder="Full name" 
                    className={inputStyle} 
                    required
                  />
                  <input 
                    {...register("preparedBy.title")} 
                    placeholder="Job title" 
                    className={inputStyle} 
                    required
                  />
                  <input 
                    {...register("preparedBy.email")} 
                    type="email"
                    placeholder="Email address" 
                    className={inputStyle} 
                    required
                  />
                  <input 
                    {...register("preparedBy.tel")} 
                    placeholder="Phone number" 
                    className={inputStyle} 
                    required
                  />
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium mb-3 text-base">Reviewed By</h3>
                <div className="space-y-3">
                  <input 
                    {...register("reviewedBy.name")} 
                    placeholder="Full name (optional)" 
                    className={inputStyle} 
                  />
                  <input 
                    {...register("reviewedBy.title")} 
                    placeholder="Job title (optional)" 
                    className={inputStyle} 
                  />
                  <input 
                    {...register("reviewedBy.email")} 
                    type="email"
                    placeholder="Email address (optional)" 
                    className={inputStyle} 
                  />
                  <input 
                    {...register("reviewedBy.tel")} 
                    placeholder="Phone number (optional)" 
                    className={inputStyle} 
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={() => setActiveTab(9)}
                className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
              >
                ← Previous
              </button>
            </div>
          </div>
        )}

        {/* Submit Button - Always visible */}
        <div className="text-center pt-4 sticky bottom-0 bg-white p-4 border-t shadow-lg">
          <button
            type="submit"
            disabled={isGenerating}
            className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed w-full sm:w-auto"
          >
            {isGenerating ? "Generating PDF..." : "📄 Download PDF Report"}
          </button>
        </div>
      </form>

      {/* Add this CSS for hiding scrollbar */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}