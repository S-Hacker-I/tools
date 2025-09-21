"use client";

import { useState } from "react";

export default function Page() {
  // State for user inputs
  const [visitors, setVisitors] = useState<number>(0);
  const [pageViews, setPageViews] = useState<number>(0);
  const [adsPerPage, setAdsPerPage] = useState<number>(0);
  const [averageCPM, setAverageCPM] = useState<number>(0);

  // Calculate total impressions & ad revenue
  const totalImpressions = visitors * pageViews * adsPerPage;
  const adRevenue = (totalImpressions * averageCPM) / 1000;

  // Format currency for better display
  const formattedRevenue = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(adRevenue);

  return (
    <section className="flex flex-col md:flex-row gap-10 py-10 px-6">
      {/* ===== Left: Calculator Card ===== */}
      <div className="card w-full md:w-1/2 bg-base-300 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-2xl">Ad Revenue Calculator</h1>

          {/* Visitors */}
          <label className="form-control w-full">
            <div className="label">
              <span className="label-text font-semibold">Visitors Per Month</span>
            </div>
            <input
              type="number"
              value={visitors || ""}
              onChange={(e) => setVisitors(Number(e.target.value))}
              placeholder="Enter monthly visitors"
              className="input input-bordered w-full"
            />
          </label>

          {/* Page Views */}
          <label className="form-control w-full">
            <div className="label">
              <span className="label-text font-semibold">Page Views Per Visit</span>
            </div>
            <input
              type="number"
              value={pageViews || ""}
              onChange={(e) => setPageViews(Number(e.target.value))}
              placeholder="Enter page views per visit"
              className="input input-bordered w-full"
            />
          </label>

          {/* Ads Per Page */}
          <label className="form-control w-full">
            <div className="label">
              <span className="label-text font-semibold">Ads Per Page</span>
            </div>
            <input
              type="number"
              value={adsPerPage || ""}
              onChange={(e) => setAdsPerPage(Number(e.target.value))}
              placeholder="Enter ads per page"
              className="input input-bordered w-full"
            />
          </label>

          {/* CPM */}
          <label className="form-control w-full">
            <div className="label">
              <span className="label-text font-semibold">Average CPM ($)</span>
            </div>
            <input
              type="number"
              value={averageCPM || ""}
              onChange={(e) => setAverageCPM(Number(e.target.value))}
              placeholder="Enter average CPM"
              className="input input-bordered w-full"
            />
          </label>

          {/* Result */}
          <div className="alert alert-primary mt-4">
            <div>
              <h4 className="font-semibold text-lg">Your Ad Revenue:</h4>
              <p className="text-3xl font-bold">{formattedRevenue}</p>
              <p className="text-xs opacity-80">
                Based on {totalImpressions.toLocaleString()} impressions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Right: Info Section ===== */}
      <div className="card w-full md:w-1/2 bg-base-200 shadow-md">
        <div className="card-body">
          {/* Breadcrumb */}
          <div className="text-sm breadcrumbs mb-2">
            <ul>
              <li>Calculators</li>
              <li className="font-semibold">RevCal</li>
            </ul>
          </div>

          <h4 className="text-2xl font-bold">Ad Revenue Calculator</h4>

          <h5 className="mt-3 font-semibold">What is Ad Revenue?</h5>
          <p className="text-sm leading-relaxed">
            Ad revenue refers to the earnings you generate from displaying ads
            on your website, app, or content platform. This metric helps you
            measure the effectiveness of your ad networks and decide whether you
            need to improve your monetization strategies.
          </p>

          <div className="mt-3">
            <h5 className="font-semibold">Relevant Channels:</h5>
            <p className="text-sm">
              Websites, blogs, mobile apps, YouTube channels, and social media
              platforms.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
