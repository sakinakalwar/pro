import React from 'react'
import { PricingTable } from '@clerk/clerk-react'

function Plane() {
  return (
    <div className="max-w-3xl mx-auto z-10 my-24 px-4">
      <div className="text-center">
        <h1 className="text-slate-700 text-[42px] font-semibold">
          Choose Your Plan
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto mt-4">
          Start for free and scale up as you grow.
          Find the perfect plan for your content creation needs.
        </p>
      </div>

      <div className="mt-12">
        <PricingTable />
      </div>
    </div>
  )
}

export default Plane
