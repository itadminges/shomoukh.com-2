"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  FileText,
  User,
  GraduationCap,
  Users,
  HelpCircle,
  PhoneCall,
  Truck,
  Stethoscope,
  AlertTriangle,
  HeartPulse,
  ShieldAlert,
  FileCheck,
  Calendar,
  Check,
  Sparkles
} from "lucide-react"

export default function ApplyOnlinePage() {
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    // 1. ACADEMIC YEAR & CAMPUS
    academicYear: "2026/2027",
    campus: "Shomoukh Campus Al Mouj",

    // 2. CHILD INFORMATION
    childFullName: "",
    preferredName: "",
    nationality: "",
    childDob: "",
    childGender: "Female",
    nativeLanguage: "",
    otherLanguages: "",
    religion: "",
    address: "",

    // 3. PREVIOUS NURSERIES/SCHOOLS INFORMATION
    prevSchool1Name: "",
    prevSchool1Country: "",
    prevSchool1Years: "",
    prevSchool2Name: "",
    prevSchool2Country: "",
    prevSchool2Years: "",

    // 4. SIBLINGS INFORMATION
    sibling1Name: "",
    sibling1Class: "",
    sibling1Status: "Enrolled at Shomoukh",
    sibling2Name: "",
    sibling2Class: "",
    sibling2Status: "Enrolled at Shomoukh",

    // 5. ADDITIONAL INFORMATION
    giftedTalented: "No",
    medicationLearning: "No",
    smallGroupSupport: "No",
    adhdAddInterventions: "No",
    individualSupport: "No",
    occupationalTherapy: "No",
    speechTherapy: "No",
    physicalDisabilities: "No",
    behaviourManagement: "No",
    specialServicesDetails: "",
    otherInterventions: "",

    fullWeekAttendance: "Nursery",
    attendanceDaysCount: "5 Days a week",
    preferredDays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],

    retainedGrade: "No",
    retainedGradeDetails: "",
    askedToLeave: "No",
    askedToLeaveDetails: "",

    // 6. PARENTS/GUARDIAN INFORMATION
    fatherFullName: "",
    fatherMobile: "",
    fatherOccupation: "",
    fatherEmail: "",
    fatherOtherPhone: "",
    fatherOfficePhone: "",

    motherFullName: "",
    motherMobile: "",
    motherOccupation: "",
    motherEmail: "",
    motherOtherPhone: "",

    guardianFullName: "",
    guardianMobile: "",
    guardianEmail: "",
    guardianRelationship: "",

    // 7. TRANSPORTATION DETAILS
    dropOffName: "",
    dropOffRelationship: "",
    dropOffMobile: "",
    pickUpName: "",
    pickUpRelationship: "",
    pickUpMobile: "",

    // 8. MEDICAL FORM
    doctorName: "",
    clinicName: "",
    doctorEmail: "",
    doctorMobile: "",

    // 9. ALLERGIES
    hasAllergies: "No",
    allergen1: "",
    reaction1: "",
    treatment1: "",
    allergen2: "",
    reaction2: "",
    treatment2: "",

    // 10. HEALTH HISTORY
    chickenPox: "No",
    asthma: "No",
    measles: "No",
    kidneyDifficulties: "No",
    eczema: "No",
    speechDifficulties: "No",
    rubella: "No",
    visualDifficulties: "No",
    malaria: "No",
    epilepsy: "No",
    orthopaedicalDifficulties: "No",
    whoopingCough: "No",
    tuberculosis: "No",
    hearingDifficulties: "No",
    diabetes: "No",
    otherHealthDifficulties: "No",
    otherHealthDetails: "",

    hasMedicalConditions: "No",
    medicalConditionsDetails: "",

    administerMedsPermission: "Yes",

    // 11. EMERGENCIES
    emergency1Name: "",
    emergency1Relationship: "",
    emergency1Mobile: "",
    emergency2Name: "",
    emergency2Relationship: "",
    emergency2Mobile: "",

    // 12. REQUIRED DOCUMENTS & ACKNOWLEDGEMENT
    acknowledged: false
  })

  const handleDayToggle = (day: string) => {
    setFormData((prev) => {
      const exists = prev.preferredDays.includes(day)
      const updated = exists
        ? prev.preferredDays.filter((d) => d !== day)
        : [...prev.preferredDays, day]
      return { ...prev, preferredDays: updated }
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const requiredDocuments = [
    "Copy of child's valid passport (for Omani & non Omani)",
    "Copy of the child's Omani resident card (both sides)",
    "Copy of father's valid passport (for Omani and non-Omani)",
    "Copy of mother's valid passport (for Omani and non-Omani)",
    "Copy of the parents' Omani resident cards (both sides)",
    "Recent passport-size photographs of the child and parents",
    "Copy of birth certificate, attested and translated into Arabic or English",
    "Copy of the vaccination certificate/records",
    "Copies of valid passports or Omani resident cards of the person who will drop off and pickup the child",
    "If the child has any medical or health condition, a copy of the doctor's report must be submitted.",
    "If the child is coming from outside Oman, the report must be attested by the Ministry of Education, the Ministry of Foreign Affairs, and the Embassy of Oman in that country or relevant ministry for GCC countries.",
    "If transferring from another school in Oman, the educational portal transfer number/letter issued by the previous school is required. Registration is considered provisional until the transfer is completed."
  ]

  const healthHistoryFields = [
    { key: "chickenPox", label: "Chicken Pox" },
    { key: "asthma", label: "Asthma" },
    { key: "measles", label: "Measles" },
    { key: "kidneyDifficulties", label: "Kidney Difficulties" },
    { key: "eczema", label: "Eczema / Skin Conditions" },
    { key: "speechDifficulties", label: "Speech Difficulties" },
    { key: "rubella", label: "Rubella" },
    { key: "visualDifficulties", label: "Visual Difficulties" },
    { key: "malaria", label: "Malaria" },
    { key: "epilepsy", label: "Epilepsy" },
    { key: "orthopaedicalDifficulties", label: "Orthopaedical Difficulties" },
    { key: "whoopingCough", label: "Whooping cough" },
    { key: "tuberculosis", label: "Tuberculosis" },
    { key: "hearingDifficulties", label: "Hearing Related Difficulties" },
    { key: "diabetes", label: "Diabetes" },
    { key: "otherHealthDifficulties", label: "Other Health Difficulties" }
  ]

  const specialServicesFields = [
    { key: "giftedTalented", label: "Gifted and Talented" },
    { key: "medicationLearning", label: "Medication to Aid the Learning Process" },
    { key: "smallGroupSupport", label: "Small Group Learning Support" },
    { key: "adhdAddInterventions", label: "ADHD/ADD Interventions" },
    { key: "individualSupport", label: "Individual Learning Support" },
    { key: "occupationalTherapy", label: "Occupational Therapy" },
    { key: "speechTherapy", label: "Speech Language Therapy" },
    { key: "physicalDisabilities", label: "Physical Disabilities" },
    { key: "behaviourManagement", label: "Behaviour Management" }
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20 pb-20">
      {/* 01. Page Hero Banner */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              OFFICIAL ENROLLMENT PORTAL
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Student Registration Form
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Please fill out all required sections below to submit your official application for Shomoukh Early Childhood Education.
          </p>
        </div>
      </section>

      {/* Main Form Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-12">
        <div className="bg-white p-6 sm:p-10 lg:p-14 rounded-3xl border border-[#E2E6E7] shadow-xl">
          {submitted ? (
            <div className="py-20 text-center space-y-6">
              <div className="w-20 h-20 bg-[#123B43] text-[#F0A080] rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-heading text-[#123B43]">
                  Enrolment Form Submitted Successfully
                </h2>
                <p className="text-sm text-[#385E65] max-w-xl mx-auto leading-relaxed">
                  Thank you. Your enrolment application for <span className="font-bold text-[#123B43]">{formData.childFullName || "your child"}</span> has been logged for the <span className="font-bold text-[#123B43]">{formData.academicYear}</span> academic year at <span className="font-bold text-[#123B43]">{formData.campus}</span>. Our admissions department will review your form and contact you shortly.
                </p>
              </div>
              <Button
                onClick={() => setSubmitted(false)}
                className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3 rounded-md transition-all shadow-sm"
              >
                Submit Another Application
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* SECTION 1: ACADEMIC YEAR & CAMPUS */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    1. Academic Year & Campus Selection
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider block">
                      APPLYING FOR ACADEMIC YEAR *
                    </label>
                    <select
                      value={formData.academicYear}
                      onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-3 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080] font-medium"
                    >
                      <option value="2026/2027">2026 / 2027 Academic Year</option>
                      <option value="2025/2026">2025 / 2026 Academic Year</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider block">
                      Please Choose Your Campus *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                      {[
                        "Shomoukh Campus Al Mouj",
                        "Shomoukh Campus Al Qurum"
                      ].map((camp) => (
                        <label
                          key={camp}
                          className={`flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-all ${
                            formData.campus === camp
                              ? "border-[#F0A080] bg-[#FBE8DF] text-[#123B43] font-bold"
                              : "border-[#E2E6E7] bg-white text-[#385E65] hover:border-[#F0A080]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="campus"
                            checked={formData.campus === camp}
                            onChange={() => setFormData({ ...formData, campus: camp })}
                            className="accent-[#F0A080]"
                          />
                          <span>{camp}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: CHILD INFORMATION */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    2. CHILD INFORMATION
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Child's Full Name (as per passport) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Alex"
                      value={formData.childFullName}
                      onChange={(e) => setFormData({ ...formData, childFullName: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Preferred Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Alex"
                      value={formData.preferredName}
                      onChange={(e) => setFormData({ ...formData, preferredName: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Nationality (as per passport) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. British"
                      value={formData.nationality}
                      onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Date of Birth (dd/mm/yy) *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.childDob}
                      onChange={(e) => setFormData({ ...formData, childDob: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Gender *
                    </label>
                    <div className="flex gap-4 pt-1">
                      {["Male", "Female"].map((g) => (
                        <label key={g} className="flex items-center gap-2 text-xs font-medium text-[#123B43] cursor-pointer">
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={formData.childGender === g}
                            onChange={() => setFormData({ ...formData, childGender: g })}
                            className="accent-[#F0A080]"
                          />
                          {g}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Native Language *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Native Language"
                      value={formData.nativeLanguage}
                      onChange={(e) => setFormData({ ...formData, nativeLanguage: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Other Languages
                    </label>
                    <input
                      type="text"
                      placeholder="Other Languages"
                      value={formData.otherLanguages}
                      onChange={(e) => setFormData({ ...formData, otherLanguages: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Religion *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Religion"
                      value={formData.religion}
                      onChange={(e) => setFormData({ ...formData, religion: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="space-y-1.5 lg:col-span-3">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Address *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 3: PREVIOUS NURSERIES/SCHOOLS INFORMATION */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    3. PREVIOUS NURSERIES/SCHOOLS INFORMATION
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Nursery/School Name 1</label>
                      <input
                        type="text"
                        placeholder="Nursery Name"
                        value={formData.prevSchool1Name}
                        onChange={(e) => setFormData({ ...formData, prevSchool1Name: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Country</label>
                      <input
                        type="text"
                        placeholder="Country"
                        value={formData.prevSchool1Country}
                        onChange={(e) => setFormData({ ...formData, prevSchool1Country: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Academic Years</label>
                      <input
                        type="text"
                        placeholder="Academic Years"
                        value={formData.prevSchool1Years}
                        onChange={(e) => setFormData({ ...formData, prevSchool1Years: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Nursery/School Name 2</label>
                      <input
                        type="text"
                        placeholder="Nursery Name"
                        value={formData.prevSchool2Name}
                        onChange={(e) => setFormData({ ...formData, prevSchool2Name: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Country</label>
                      <input
                        type="text"
                        placeholder="Country"
                        value={formData.prevSchool2Country}
                        onChange={(e) => setFormData({ ...formData, prevSchool2Country: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Academic Years</label>
                      <input
                        type="text"
                        placeholder="Academic Years"
                        value={formData.prevSchool2Years}
                        onChange={(e) => setFormData({ ...formData, prevSchool2Years: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 4: SIBLINGS INFORMATION */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    4. SIBLINGS INFORMATION
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Sibling 1 */}
                  <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Sibling 1 Name</label>
                      <input
                        type="text"
                        placeholder="E.g. John Doe"
                        value={formData.sibling1Name}
                        onChange={(e) => setFormData({ ...formData, sibling1Name: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Class</label>
                      <input
                        type="text"
                        placeholder="Class"
                        value={formData.sibling1Class}
                        onChange={(e) => setFormData({ ...formData, sibling1Class: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43] block mb-2">Status</label>
                      <div className="flex gap-4">
                        {["New", "Enrolled at Shomoukh"].map((st) => (
                          <label key={st} className="flex items-center gap-1.5 text-xs text-[#123B43] font-medium cursor-pointer">
                            <input
                              type="radio"
                              name="sibling1Status"
                              checked={formData.sibling1Status === st}
                              onChange={() => setFormData({ ...formData, sibling1Status: st })}
                              className="accent-[#F0A080]"
                            />
                            {st}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sibling 2 */}
                  <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Sibling 2 Name</label>
                      <input
                        type="text"
                        placeholder="E.g. John Doe"
                        value={formData.sibling2Name}
                        onChange={(e) => setFormData({ ...formData, sibling2Name: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">Class</label>
                      <input
                        type="text"
                        placeholder="Class"
                        value={formData.sibling2Class}
                        onChange={(e) => setFormData({ ...formData, sibling2Class: e.target.value })}
                        className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43] block mb-2">Status</label>
                      <div className="flex gap-4">
                        {["New", "Enrolled at Shomoukh"].map((st) => (
                          <label key={st} className="flex items-center gap-1.5 text-xs text-[#123B43] font-medium cursor-pointer">
                            <input
                              type="radio"
                              name="sibling2Status"
                              checked={formData.sibling2Status === st}
                              onChange={() => setFormData({ ...formData, sibling2Status: st })}
                              className="accent-[#F0A080]"
                            />
                            {st}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 5: ADDITIONAL INFORMATION */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    5. ADDITIONAL INFORMATION
                  </h2>
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-bold text-[#123B43]">
                    Has your child been identified with or received services in any of the following?
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {specialServicesFields.map((field) => (
                      <div key={field.key} className="p-3 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] flex items-center justify-between gap-2">
                        <span className="text-xs text-[#123B43] font-medium">{field.label} *</span>
                        <div className="flex gap-2 shrink-0">
                          {["Yes", "No"].map((opt) => (
                            <label key={opt} className="flex items-center gap-1 text-[11px] font-bold text-[#123B43] cursor-pointer">
                              <input
                                type="radio"
                                name={field.key}
                                checked={(formData as any)[field.key] === opt}
                                onChange={() => setFormData({ ...formData, [field.key]: opt })}
                                className="accent-[#F0A080]"
                              />
                              {opt}
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">If yes please provide details</label>
                      <textarea
                        rows={2}
                        placeholder="Provide details"
                        value={formData.specialServicesDetails}
                        onChange={(e) => setFormData({ ...formData, specialServicesDetails: e.target.value })}
                        className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#123B43]">List other Interventions here (Please provide documents):</label>
                      <textarea
                        rows={2}
                        placeholder="Other Interventions"
                        value={formData.otherInterventions}
                        onChange={(e) => setFormData({ ...formData, otherInterventions: e.target.value })}
                        className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                      />
                    </div>
                  </div>

                  {/* Attendance Schedule & Days */}
                  <div className="p-5 bg-[#FBE8DF] rounded-md border border-[#F0A080]/30 space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider block">
                        For Nursery/School: Full-week attendance (Sunday to Thursday) *
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {["Nursery", "KG1", "KG2", "Grade 1", "Grade 2"].map((lvl) => (
                          <label key={lvl} className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-md border border-[#E2E6E7] text-xs font-bold text-[#123B43] cursor-pointer">
                            <input
                              type="radio"
                              name="fullWeekAttendance"
                              checked={formData.fullWeekAttendance === lvl}
                              onChange={() => setFormData({ ...formData, fullWeekAttendance: lvl })}
                              className="accent-[#F0A080]"
                            />
                            {lvl}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[#F0A080]/20">
                      <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider block">
                        Choose the attendance schedule for your child ( Please select the option that applies to your child's program for nursery) *
                      </label>
                      <div className="flex flex-wrap gap-4">
                        {["3 Days a week", "4 Days a week", "5 Days a week"].map((sch) => (
                          <label key={sch} className="flex items-center gap-1.5 text-xs font-bold text-[#123B43] cursor-pointer">
                            <input
                              type="radio"
                              name="attendanceDaysCount"
                              checked={formData.attendanceDaysCount === sch}
                              onChange={() => setFormData({ ...formData, attendanceDaysCount: sch })}
                              className="accent-[#F0A080]"
                            />
                            {sch}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[#F0A080]/20">
                      <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider block">
                        Select your preferred days of attendance: days must be consecutive. (The chosen days will be confirmed by the admission team in the final step of enrollment) *
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"].map((day) => (
                          <label
                            key={day}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-bold cursor-pointer transition-all ${
                              formData.preferredDays.includes(day)
                                ? "bg-[#123B43] text-white border-[#123B43]"
                                : "bg-white text-[#123B43] border-[#E2E6E7]"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={formData.preferredDays.includes(day)}
                              onChange={() => handleDayToggle(day)}
                              className="accent-[#F0A080]"
                            />
                            {day}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Retained or asked to leave questions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-2">
                      <label className="text-xs font-bold text-[#123B43] block">
                        Has your child ever been retained or repeated a grade? *
                      </label>
                      <div className="flex gap-4">
                        {["Yes", "No"].map((opt) => (
                          <label key={opt} className="flex items-center gap-1 text-xs font-bold text-[#123B43] cursor-pointer">
                            <input
                              type="radio"
                              name="retainedGrade"
                              checked={formData.retainedGrade === opt}
                              onChange={() => setFormData({ ...formData, retainedGrade: opt })}
                              className="accent-[#F0A080]"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                      {formData.retainedGrade === "Yes" && (
                        <div className="pt-2 space-y-1">
                          <label className="text-[11px] font-bold text-[#123B43]">If yes, which grade?</label>
                          <input
                            type="text"
                            placeholder="Provide details"
                            value={formData.retainedGradeDetails}
                            onChange={(e) => setFormData({ ...formData, retainedGradeDetails: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-1.5 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                      )}
                    </div>

                    <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-2">
                      <label className="text-xs font-bold text-[#123B43] block">
                        Has your child ever been asked to leave a nursery/school ? *
                      </label>
                      <div className="flex gap-4">
                        {["Yes", "No"].map((opt) => (
                          <label key={opt} className="flex items-center gap-1 text-xs font-bold text-[#123B43] cursor-pointer">
                            <input
                              type="radio"
                              name="askedToLeave"
                              checked={formData.askedToLeave === opt}
                              onChange={() => setFormData({ ...formData, askedToLeave: opt })}
                              className="accent-[#F0A080]"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                      {formData.askedToLeave === "Yes" && (
                        <div className="pt-2 space-y-1">
                          <label className="text-[11px] font-bold text-[#123B43]">If yes, please indicate the reason</label>
                          <input
                            type="text"
                            placeholder="Provide details"
                            value={formData.askedToLeaveDetails}
                            onChange={(e) => setFormData({ ...formData, askedToLeaveDetails: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-1.5 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 6: PARENTS/GUARDIAN INFORMATION */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    6. PARENTS/GUARDIAN INFORMATION
                  </h2>
                </div>

                <div className="space-y-6">
                  {/* Father's Info */}
                  <div className="p-5 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-4">
                    <h3 className="text-sm font-bold text-[#123B43] uppercase tracking-wider">Father's Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Father's Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="E.g. John Doe"
                          value={formData.fatherFullName}
                          onChange={(e) => setFormData({ ...formData, fatherFullName: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Mobile No. *</label>
                        <input
                          type="tel"
                          required
                          placeholder="E.g. +1 300 400 5000"
                          value={formData.fatherMobile}
                          onChange={(e) => setFormData({ ...formData, fatherMobile: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Occupation *</label>
                        <input
                          type="text"
                          required
                          placeholder="Occupation"
                          value={formData.fatherOccupation}
                          onChange={(e) => setFormData({ ...formData, fatherOccupation: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="E.g. john@doe.com"
                          value={formData.fatherEmail}
                          onChange={(e) => setFormData({ ...formData, fatherEmail: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Other Phone No.</label>
                        <input
                          type="tel"
                          placeholder="E.g. +1 300 400 5000"
                          value={formData.fatherOtherPhone}
                          onChange={(e) => setFormData({ ...formData, fatherOtherPhone: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Office Phone No.</label>
                        <input
                          type="tel"
                          placeholder="E.g. +1 300 400 5000"
                          value={formData.fatherOfficePhone}
                          onChange={(e) => setFormData({ ...formData, fatherOfficePhone: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mother's Info */}
                  <div className="p-5 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-4">
                    <h3 className="text-sm font-bold text-[#123B43] uppercase tracking-wider">Mother's Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Mother's Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="E.g. Emi Deo"
                          value={formData.motherFullName}
                          onChange={(e) => setFormData({ ...formData, motherFullName: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Mobile No. *</label>
                        <input
                          type="tel"
                          required
                          placeholder="E.g. +1 300 400 5000"
                          value={formData.motherMobile}
                          onChange={(e) => setFormData({ ...formData, motherMobile: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Occupation *</label>
                        <input
                          type="text"
                          required
                          placeholder="Occupation"
                          value={formData.motherOccupation}
                          onChange={(e) => setFormData({ ...formData, motherOccupation: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder="E.g. john@doe.com"
                          value={formData.motherEmail}
                          onChange={(e) => setFormData({ ...formData, motherEmail: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1 md:col-span-2">
                        <label className="text-xs font-bold text-[#123B43]">Other Phone No.</label>
                        <input
                          type="tel"
                          placeholder="E.g. +1 300 400 5000"
                          value={formData.motherOtherPhone}
                          onChange={(e) => setFormData({ ...formData, motherOtherPhone: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Guardian's Info */}
                  <div className="p-5 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-4">
                    <h3 className="text-sm font-bold text-[#123B43] uppercase tracking-wider">Guardian's Information (Optional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Guardian's Full Name</label>
                        <input
                          type="text"
                          placeholder="E.g. Emi Deo"
                          value={formData.guardianFullName}
                          onChange={(e) => setFormData({ ...formData, guardianFullName: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Mobile No.</label>
                        <input
                          type="tel"
                          placeholder="E.g. +1 300 400 5000"
                          value={formData.guardianMobile}
                          onChange={(e) => setFormData({ ...formData, guardianMobile: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Email Address</label>
                        <input
                          type="email"
                          placeholder="E.g. john@doe.com"
                          value={formData.guardianEmail}
                          onChange={(e) => setFormData({ ...formData, guardianEmail: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Relationship</label>
                        <input
                          type="text"
                          placeholder="Relationship"
                          value={formData.guardianRelationship}
                          onChange={(e) => setFormData({ ...formData, guardianRelationship: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3.5 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 7: TRANSPORTATION DETAILS */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    7. TRANSPORTATION DETAILS
                  </h2>
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-bold text-[#123B43]">
                    Name and phone number of the persons who will drop off and pick up the child:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Drop Off Person */}
                    <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-3">
                      <h4 className="text-xs font-bold text-[#123B43] uppercase">Drop Off Person</h4>
                      <div className="space-y-2">
                        <div>
                          <label className="text-xs font-bold text-[#123B43]">Name of the person who will drop off the child *</label>
                          <input
                            type="text"
                            required
                            placeholder="E.g. John Doe"
                            value={formData.dropOffName}
                            onChange={(e) => setFormData({ ...formData, dropOffName: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-bold text-[#123B43]">Relationship *</label>
                            <input
                              type="text"
                              required
                              placeholder="Relationship"
                              value={formData.dropOffRelationship}
                              onChange={(e) => setFormData({ ...formData, dropOffRelationship: e.target.value })}
                              className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-[#123B43]">Mobile No *</label>
                            <input
                              type="tel"
                              required
                              placeholder="E.g. +1 300 400 5000"
                              value={formData.dropOffMobile}
                              onChange={(e) => setFormData({ ...formData, dropOffMobile: e.target.value })}
                              className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Pick Up Person */}
                    <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-3">
                      <h4 className="text-xs font-bold text-[#123B43] uppercase">Pick Up Person</h4>
                      <div className="space-y-2">
                        <div>
                          <label className="text-xs font-bold text-[#123B43]">Name of the person who will pick up the child: *</label>
                          <input
                            type="text"
                            required
                            placeholder="E.g. John Doe"
                            value={formData.pickUpName}
                            onChange={(e) => setFormData({ ...formData, pickUpName: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-bold text-[#123B43]">Relationship *</label>
                            <input
                              type="text"
                              required
                              placeholder="Relationship"
                              value={formData.pickUpRelationship}
                              onChange={(e) => setFormData({ ...formData, pickUpRelationship: e.target.value })}
                              className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-[#123B43]">Mobile No *</label>
                            <input
                              type="tel"
                              required
                              placeholder="E.g. +1 300 400 5000"
                              value={formData.pickUpMobile}
                              onChange={(e) => setFormData({ ...formData, pickUpMobile: e.target.value })}
                              className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 8: MEDICAL FORM */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-heading text-[#123B43]">
                      8. MEDICAL FORM
                    </h2>
                    <p className="text-xs text-[#385E65]">
                      To be completed prior to admission. The information will greatly assist us when dealing with any emergencies during nursery/school hours.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#123B43]">Doctor's Name</label>
                    <input
                      type="text"
                      placeholder="E.g. Dr. Joseph"
                      value={formData.doctorName}
                      onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#123B43]">Clinic/Hospital</label>
                    <input
                      type="text"
                      placeholder="Clinic's Name"
                      value={formData.clinicName}
                      onChange={(e) => setFormData({ ...formData, clinicName: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#123B43]">Email address</label>
                    <input
                      type="email"
                      placeholder="Email address"
                      value={formData.doctorEmail}
                      onChange={(e) => setFormData({ ...formData, doctorEmail: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#123B43]">Mobile No.</label>
                    <input
                      type="tel"
                      placeholder="E.g. +1 300 400 5000"
                      value={formData.doctorMobile}
                      onChange={(e) => setFormData({ ...formData, doctorMobile: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 9: ALLERGIES */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold font-heading text-[#123B43]">
                    9. ALLERGIES
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7]">
                    <span className="text-xs font-bold text-[#123B43]">Does your child have any known allergies? *</span>
                    <div className="flex gap-4">
                      {["Yes", "No"].map((opt) => (
                        <label key={opt} className="flex items-center gap-1 text-xs font-bold text-[#123B43] cursor-pointer">
                          <input
                            type="radio"
                            name="hasAllergies"
                            checked={formData.hasAllergies === opt}
                            onChange={() => setFormData({ ...formData, hasAllergies: opt })}
                            className="accent-[#F0A080]"
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] text-[#385E65] italic">
                    Please complete the following. Non-completion is taken as indicating no known allergies.
                  </p>

                  <div className="space-y-3">
                    <div className="p-4 bg-white border border-[#E2E6E7] rounded-md grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Allergen 1</label>
                        <input
                          type="text"
                          placeholder="Allergen"
                          value={formData.allergen1}
                          onChange={(e) => setFormData({ ...formData, allergen1: e.target.value })}
                          className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Reaction</label>
                        <input
                          type="text"
                          placeholder="Reaction"
                          value={formData.reaction1}
                          onChange={(e) => setFormData({ ...formData, reaction1: e.target.value })}
                          className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Treatment</label>
                        <input
                          type="text"
                          placeholder="Treatment"
                          value={formData.treatment1}
                          onChange={(e) => setFormData({ ...formData, treatment1: e.target.value })}
                          className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#E2E6E7] rounded-md grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Allergen 2</label>
                        <input
                          type="text"
                          placeholder="Allergen"
                          value={formData.allergen2}
                          onChange={(e) => setFormData({ ...formData, allergen2: e.target.value })}
                          className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Reaction</label>
                        <input
                          type="text"
                          placeholder="Reaction"
                          value={formData.reaction2}
                          onChange={(e) => setFormData({ ...formData, reaction2: e.target.value })}
                          className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#123B43]">Treatment</label>
                        <input
                          type="text"
                          placeholder="Treatment"
                          value={formData.treatment2}
                          onChange={(e) => setFormData({ ...formData, treatment2: e.target.value })}
                          className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 10: HEALTH HISTORY */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-heading text-[#123B43]">
                      10. HEALTH HISTORY
                    </h2>
                    <p className="text-xs text-[#385E65]">
                      Please indicate with a ✓ if your child has experienced any of the following:
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {healthHistoryFields.map((h) => (
                    <div key={h.key} className="p-3 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] flex items-center justify-between gap-1">
                      <span className="text-xs font-medium text-[#123B43]">{h.label} *</span>
                      <div className="flex gap-2 shrink-0">
                        {["Yes", "No"].map((opt) => (
                          <label key={opt} className="flex items-center gap-1 text-[11px] font-bold text-[#123B43] cursor-pointer">
                            <input
                              type="radio"
                              name={h.key}
                              checked={(formData as any)[h.key] === opt}
                              onChange={() => setFormData({ ...formData, [h.key]: opt })}
                              className="accent-[#F0A080]"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#123B43]">Please provide details of other health difficulties if any</label>
                    <input
                      type="text"
                      placeholder="Eg. Please specify any other health difficulties"
                      value={formData.otherHealthDetails}
                      onChange={(e) => setFormData({ ...formData, otherHealthDetails: e.target.value })}
                      className="w-full bg-[#F5F6F6] border border-[#E2E6E7] rounded-md px-3.5 py-2.5 text-xs text-[#123B43] focus:outline-none focus:border-[#F0A080]"
                    />
                  </div>

                  <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#123B43]">Does the child have any medical conditions? *</span>
                      <div className="flex gap-4">
                        {["Yes", "No"].map((opt) => (
                          <label key={opt} className="flex items-center gap-1 text-xs font-bold text-[#123B43] cursor-pointer">
                            <input
                              type="radio"
                              name="hasMedicalConditions"
                              checked={formData.hasMedicalConditions === opt}
                              onChange={() => setFormData({ ...formData, hasMedicalConditions: opt })}
                              className="accent-[#F0A080]"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>

                    {formData.hasMedicalConditions === "Yes" && (
                      <div className="pt-2 space-y-1">
                        <label className="text-[11px] font-bold text-[#123B43]">If yes please specify medical conditions?</label>
                        <input
                          type="text"
                          placeholder="Eg. Please specify medical conditions?"
                          value={formData.medicalConditionsDetails}
                          onChange={(e) => setFormData({ ...formData, medicalConditionsDetails: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                    )}
                  </div>

                  <div className="p-4 bg-[#FBE8DF] rounded-md border border-[#F0A080]/30 flex items-center justify-between gap-4">
                    <span className="text-xs font-bold text-[#123B43]">
                      Permission to administer non-prescriptive medicines such as Ibuprofen, Paracetamol and Insect bite cream. *
                    </span>
                    <div className="flex gap-4 shrink-0">
                      {["Yes", "No"].map((opt) => (
                        <label key={opt} className="flex items-center gap-1 text-xs font-bold text-[#123B43] cursor-pointer">
                          <input
                            type="radio"
                            name="administerMedsPermission"
                            checked={formData.administerMedsPermission === opt}
                            onChange={() => setFormData({ ...formData, administerMedsPermission: opt })}
                            className="accent-[#F0A080]"
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 11: EMERGENCIES */}
              <div className="space-y-6 pb-8 border-b border-[#E2E6E7]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-heading text-[#123B43]">
                      11. EMERGENCIES
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-[#385E65] leading-relaxed bg-[#F5F6F6] p-4 rounded-md border border-[#E2E6E7]">
                  In the event of your child having any illness or an accidental injury whilst at the nursery/school, we reserve the right to administer First Aid and emergency treatment. If the Parent/Guardian cannot be reached, it is at discretion of the nursery/school to take the child to the hospital of their choice if deemed necessary. Parent/Guardian will be asked to pay all costs incurred and take full responsibility for the treatment required. Please list two people that can be contacted in case of emergencies.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contact 1 */}
                  <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-3">
                    <h4 className="text-xs font-bold text-[#123B43] uppercase">Emergency Contact 1</h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs font-bold text-[#123B43]">Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="E.g. John Doe"
                          value={formData.emergency1Name}
                          onChange={(e) => setFormData({ ...formData, emergency1Name: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-bold text-[#123B43]">Relationship</label>
                          <input
                            type="text"
                            placeholder="Eg: Mother/Father"
                            value={formData.emergency1Relationship}
                            onChange={(e) => setFormData({ ...formData, emergency1Relationship: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-[#123B43]">Mobile No. *</label>
                          <input
                            type="tel"
                            required
                            placeholder="E.g. +1 300 400 5000"
                            value={formData.emergency1Mobile}
                            onChange={(e) => setFormData({ ...formData, emergency1Mobile: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact 2 */}
                  <div className="p-4 bg-[#F5F6F6] rounded-md border border-[#E2E6E7] space-y-3">
                    <h4 className="text-xs font-bold text-[#123B43] uppercase">Emergency Contact 2</h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs font-bold text-[#123B43]">Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="E.g. John Doe"
                          value={formData.emergency2Name}
                          onChange={(e) => setFormData({ ...formData, emergency2Name: e.target.value })}
                          className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-bold text-[#123B43]">Relationship</label>
                          <input
                            type="text"
                            placeholder="Eg: Mother/Father"
                            value={formData.emergency2Relationship}
                            onChange={(e) => setFormData({ ...formData, emergency2Relationship: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-[#123B43]">Mobile No. *</label>
                          <input
                            type="tel"
                            required
                            placeholder="E.g. +1 300 400 5000"
                            value={formData.emergency2Mobile}
                            onChange={(e) => setFormData({ ...formData, emergency2Mobile: e.target.value })}
                            className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 12: REQUIRED DOCUMENTS & ACKNOWLEDGEMENT */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-heading text-[#123B43]">
                      12. REQUIRED DOCUMENTS
                    </h2>
                    <p className="text-xs text-[#385E65]">
                      Kindly submit the following documents to the admission department:
                    </p>
                  </div>
                </div>

                <div className="bg-[#F5F6F6] p-6 rounded-md border border-[#E2E6E7] space-y-3">
                  {requiredDocuments.map((doc, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-[#123B43]">
                      <span className="font-bold text-[#F0A080] shrink-0">{idx + 1}.</span>
                      <span className="font-medium leading-relaxed">{doc}</span>
                    </div>
                  ))}
                </div>

                {/* Acknowledgement Checkbox */}
                <div className="p-5 bg-[#FBE8DF] rounded-md border border-[#F0A080]/30 space-y-3">
                  <label className="flex items-start gap-3 text-xs text-[#123B43] cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.acknowledged}
                      onChange={(e) => setFormData({ ...formData, acknowledged: e.target.checked })}
                      className="w-4 h-4 text-[#F0A080] rounded accent-[#F0A080] shrink-0 mt-0.5"
                    />
                    <span className="leading-relaxed font-bold">
                      Acknowledgement * <br />
                      <span className="font-normal text-[#385E65]">
                        I hereby certify that the information provided on this form is true. I am responsible for any liability arising from any false or missing information. I have read and understood all the information on the Shomoukh enrolment form and I fully agree to be bound by it.
                      </span>
                    </span>
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm uppercase tracking-wider font-bold py-4 rounded-md shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Submit Complete Enrolment Application
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
