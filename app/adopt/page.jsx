'use client'

import Link from "next/link"
import AdoptCard from "@/components/AdoptCard"
import { usePetAdopt } from "@/context/PetAdoptionContext"


const AdoptPage = () => {
  const { applications, cancelApplication } = usePetAdopt()
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Title Header Section */}
        <div className="border-b border-slate-200 pb-6 mb-8">
          <h1 className="text-4xl font-bold text-amber-950 tracking-tight">Your Adoption Applications</h1>
          <p className="mt-2 text-base text-amber-950">
            Track the real-time status of your submittals to welcome a new companion home.
          </p>
        </div>

        {/* Conditional Layout Switching Logic */}
        {applications.length === 0 ? (
          <div className="text-center bg-white rounded-3xl p-12 shadow-sm border border-slate-100 max-w-xl mx-auto mt-8">
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <p className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-semibold text-amber-950">No applications found</h2>
            <p className="text-amber-950 mt-2 mb-6">
              You haven&apos;t submitted any adoption requests yet. Explore our list of available animals to start!
            </p>
            <Link
              href="/pets"
              className="inline-flex items-center justify-center bg-[#617a66] hover:bg-[#4f6453] text-white font-medium py-3 px-6 rounded-xl transition-colors shadow-sm"
            >
              Browse Pets Available
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app) => (
              <AdoptCard
                key={app.id}
                application={app}
                onCancel={cancelApplication}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
export default AdoptPage

