"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

interface BookATourModalProps {
  isOpen: boolean
  onClose: () => void
}

export function BookATourModal({ isOpen, onClose }: BookATourModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    parentFullName: "",
    childFullName: "",
    email: "",
    childGender: "Female",
    childDob: "",
    preferredVisitDateTime: "",
    phone: "",
    campus: "Al Mouj Campus",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl bg-white border-[#E2E6E7] p-6 md:p-8 rounded-xl text-[#123B43] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-3">
          <div className="flex items-center justify-between">
            <Image
              src="/Shomoukh-01.png"
              alt="Shomoukh Nursery School Logo"
              width={160}
              height={50}
              className="h-10 w-auto object-contain"
            />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080]">
              BOOK A VISIT
            </span>
          </div>
          <DialogTitle className="text-2xl md:text-3xl font-bold font-heading text-[#123B43]">
            Our Shomoukh Team is Eager to Welcome You
          </DialogTitle>
          <DialogDescription className="text-xs text-[#385E65]">
            Schedule a tour at your convenience. Please provide your information below:
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-[#123B43]/10 text-[#123B43] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-[#123B43]" />
            </div>
            <h3 className="text-2xl font-bold text-[#123B43] font-heading">Visit Request Submitted!</h3>
            <p className="text-xs text-[#385E65] max-w-md mx-auto">
              Thank you, <span className="font-semibold text-[#123B43]">{formData.parentFullName}</span>. Our admissions coordinator at <span className="font-semibold text-[#123B43]">{formData.campus}</span> will contact you at <span className="font-semibold text-[#123B43]">{formData.email}</span> to confirm your tour date.
            </p>
            <Button
              onClick={handleReset}
              className="bg-[#123B43] hover:bg-[#0E2E35] text-white font-bold px-8 py-3 rounded-md mt-4 transition-all text-xs uppercase tracking-wider"
            >
              Close Window
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Parent Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Parent Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={formData.parentFullName}
                  onChange={(e) => setFormData({ ...formData, parentFullName: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                />
              </div>

              {/* Child Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Child Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Child's full name"
                  value={formData.childFullName}
                  onChange={(e) => setFormData({ ...formData, childFullName: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                />
              </div>

              {/* Child Gender */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Child Gender *</label>
                <select
                  value={formData.childGender}
                  onChange={(e) => setFormData({ ...formData, childGender: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>

              {/* Child's Date of Birth */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Child's Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={formData.childDob}
                  onChange={(e) => setFormData({ ...formData, childDob: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                />
              </div>

              {/* Preferred Visit Date & Time */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Preferred Visit Date & Time *</label>
                <input
                  type="datetime-local"
                  required
                  value={formData.preferredVisitDateTime}
                  onChange={(e) => setFormData({ ...formData, preferredVisitDateTime: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+968 9123 4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                />
              </div>

              {/* Campus Selection */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Campus Selection *</label>
                <select
                  value={formData.campus}
                  onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
                >
                  <option value="Al Mouj Campus">Al Mouj Campus</option>
                  <option value="Al Qurm Campus">Al Qurm Campus</option>
                </select>
              </div>
            </div>

            {/* Additional Message */}
            <div className="space-y-1 pt-1">
              <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Additional Message</label>
              <textarea
                rows={2}
                placeholder="Share any special questions or requests..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white border border-[#E2E6E7] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#F0A080]"
              />
            </div>

            <div className="pt-3 flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="border-[#E2E6E7] text-[#385E65] text-xs uppercase tracking-wider"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#F0A080] hover:bg-[#E08E6E] text-white font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-md transition-all shadow-sm"
              >
                Submit Visit Request
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
