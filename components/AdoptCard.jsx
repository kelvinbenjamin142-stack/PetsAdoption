'use client'

import React from "react"
import Link from "next/link"
import { usePetAdopt } from "@/context/PetFavContext" 
import { Calendar, User, Mail, FileText, XCircle, PawPrint } from "lucide-react"

/**
 * AdoptCard Component
 * Displays the details of an individual pet adoption application.
 */
const AdoptCard = ({ application, onCancel }) => {
  const { id, petName, applicantName, applicantEmail, status, date } = application

  // Define status badge styles dynamically
  const statusStyles = {
    Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
    Approved: "bg-green-100 text-green-800 border-green-200",
    Rejected: "bg-red-100 text-red-800 border-red-200",
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between gap-4 transition-all hover:shadow-md">
      <div>
        {/* Header containing Pet Name & Application Status */}
        <div className="flex justify-between items-start gap-2 mb-3">
          <h3 className="font-bold text-xl text-slate-800 flex items-center gap-2">
            <PawPrint className="w-5 h-5 text-[#617a66]" />
            {petName}
          </h3>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${statusStyles[status] || "bg-slate-100 text-slate-800"}`}>
            {status}
          </span>
        </div>

        {/* Detailed Application Metrics */}
        <div className="flex flex-col gap-2 text-sm text-slate-600 mt-4">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate"><strong>Applicant:</strong> {applicantName}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate"><strong>Email:</strong> {applicantEmail}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
            <span><strong>Submitted:</strong> {date}</span>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-400 shrink-0" />
            <span><strong>App ID:</strong> #{id.toString().slice(-6)}</span>
          </div>
        </div>
      </div>

      {/* Action Footer Button */}
      {status === 'Pending' && (
        <button
          type="button"
          onClick={() => onCancel(id)}
          className="mt-2 w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 hover:bg-rose-100 py-2.5 px-4 rounded-xl font-medium transition-colors text-sm"
        >
          <XCircle className="w-4 h-4" />
          Cancel Application
        </button>
      )}
    </div>
  )
}

export default AdoptCard