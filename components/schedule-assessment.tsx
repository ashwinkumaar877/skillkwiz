"use client";

import { useState } from "react";
import { Info, Calendar, Clock } from "lucide-react";
import ThankYouModal from "@/components/thank-you-modal";

const companySkills: Record<string, string> = {
  microsoft: "C#, SQL Server, Web2.0, and React",
  google: "Python, Data Structures, Cloud, and Go",
  amazon: "Java, AWS, System Design, and SQL",
  facebook: "React, GraphQL, TypeScript, and Node.js",
  linkedin: "Java, Kafka, Distributed Systems, and SQL",
};

const companyLabels: Record<string, string> = {
  microsoft: "Microsoft",
  google: "Google",
  amazon: "Amazon",
  facebook: "Facebook",
  linkedin: "LinkedIn",
};

export default function ScheduleAssessment() {
  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-gray-200 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Message */}
        <p className="text-center text-base sm:text-lg">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one. You can revisit this page to
          schedule for others.
        </p>

        {/* Company Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(["microsoft", "google", "amazon"] as const).map((key) => (
            <button
              type="button"
              key={key}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === key ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(key)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === key ? "bg-green-500" : "bg-gray-500"
                }`}
              />
              {companyLabels[key]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(["facebook", "linkedin"] as const).map((key) => (
            <button
              type="button"
              key={key}
              className={`flex items-center justify-center gap-2 bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] ${
                selectedCompany === key ? "border-2 border-green-500" : ""
              }`}
              onClick={() => setSelectedCompany(key)}
            >
              <span
                className={`w-4 h-4 rounded-full ${
                  selectedCompany === key ? "bg-green-500" : "bg-gray-500"
                }`}
              />
              {companyLabels[key]}
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex items-start gap-3">
          <Info className="w-6 h-6 text-white mt-0.5 shrink-0" />
          <p>
            {companyLabels[selectedCompany]} has authorized you to take an
            assessment for {companySkills[selectedCompany]}.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-2">Select Country</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Select Zip Code</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>Enter your area&apos;s Zip code</option>
              <option>560041</option>
              <option>110001</option>
              <option>110002</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Select Testing Centre</label>
            <select className="w-full bg-[#333333] rounded px-4 py-3 text-white focus:outline-none">
              <option>Enter your Centre</option>
              <option>Centre 1 — Jayanagar, Bangalore</option>
              <option>Centre 2 — Indiranagar, Bangalore</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-2">Select a Date</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  placeholder="MM"
                  aria-label="Month"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="DD"
                  aria-label="Day"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="YYYY"
                  aria-label="Year"
                  className="w-16 bg-transparent focus:outline-none text-center"
                />
                <Calendar className="ml-auto w-5 h-5" />
              </div>
            </div>

            <div>
              <label className="block mb-2">Select Time</label>
              <div className="flex items-center bg-[#333333] rounded px-4 py-3 text-white">
                <input
                  type="text"
                  placeholder="03"
                  aria-label="Hour"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="35"
                  aria-label="Minute"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <span className="mx-1">|</span>
                <input
                  type="text"
                  placeholder="AM"
                  aria-label="AM or PM"
                  className="w-12 bg-transparent focus:outline-none text-center"
                />
                <Clock className="ml-auto w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-20 py-2.5 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-medium hover:opacity-90 transition-opacity"
          >
            Submit
          </button>
        </div>
      </form>

      <ThankYouModal
        isOpen={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank You!"
        message={`Your assessment request for ${companyLabels[selectedCompany]} has been scheduled successfully. You will receive confirmation details shortly.`}
      />
    </div>
  );
}
