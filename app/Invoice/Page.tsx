"use client";

import { useState } from "react";

export default function InvoicePage() {
  // --- State ---
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [items, setItems] = useState<{ description: string; price: number }[]>([
    { description: "", price: 0 },
  ]);
  const [selectedTheme, setSelectedTheme] = useState("theme1");

  // --- Add new line item ---
  const addItem = () => {
    setItems([...items, { description: "", price: 0 }]);
  };

  // --- Update line item ---
  const updateItem = (index: number, field: "description" | "price", value: string | number) => {
    const updated = [...items];
    // @ts-ignore
    updated[index][field] = field === "price" ? Number(value) : value;
    setItems(updated);
  };

  // --- Total ---
  const total = items.reduce((acc, item) => acc + (item.price || 0), 0);

  return (
    <section className="flex flex-col md:flex-row gap-10 py-10 px-6">
      {/* === Left: Invoice Form === */}
      <div className="card w-full md:w-1/2 bg-base-100 shadow-xl">
        <div className="card-body">
          <h1 className="card-title text-2xl">Invoice Generator</h1>

          {/* Client Details */}
          <label className="form-control">
            <div className="label">
              <span className="label-text font-semibold">Client Name</span>
            </div>
            <input
              type="text"
              placeholder="Enter client name"
              className="input input-bordered"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </label>

          <label className="form-control">
            <div className="label">
              <span className="label-text font-semibold">Client Email</span>
            </div>
            <input
              type="email"
              placeholder="Enter client email"
              className="input input-bordered"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
            />
          </label>

          {/* Items */}
          <div className="divider">Invoice Items</div>
          {items.map((item, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                placeholder="Description"
                className="input input-bordered flex-1"
                value={item.description}
                onChange={(e) => updateItem(index, "description", e.target.value)}
              />
              <input
                type="number"
                placeholder="Price"
                className="input input-bordered w-28"
                value={item.price || ""}
                onChange={(e) => updateItem(index, "price", e.target.value)}
              />
            </div>
          ))}
          <button onClick={addItem} className="btn btn-outline btn-primary w-fit">
            + Add Item
          </button>

          {/* Theme Selector */}
          <div className="divider">Theme</div>
          <select
            value={selectedTheme}
            onChange={(e) => setSelectedTheme(e.target.value)}
            className="select select-bordered"
          >
            <option value="theme1">Classic</option>
            <option value="theme2">Modern</option>
            <option value="theme3">Minimal</option>
            <option value="theme4">Bold</option>
          </select>

          {/* Total */}
          <div className="alert alert-primary mt-4">
            <span className="text-lg font-semibold">Total: </span>
            <span className="text-2xl font-bold">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* === Right: Invoice Preview === */}
      <div className="card w-full md:w-1/2 bg-base-200 shadow-md">
        <div className="card-body">
          <div className="text-sm breadcrumbs mb-2">
            <ul>
              <li>Tools</li>
              <li className="font-semibold">Invoice Generator</li>
            </ul>
          </div>

          <h4 className="text-2xl font-bold mb-4">Preview</h4>

          {/* --- Theme Preview --- */}
          <div
            className={`border rounded-lg p-4 ${
              selectedTheme === "theme1"
                ? "bg-white"
                : selectedTheme === "theme2"
                ? "bg-blue-50"
                : selectedTheme === "theme3"
                ? "bg-gray-50"
                : "bg-yellow-50"
            }`}
          >
            <h2 className="text-xl font-bold mb-2">{clientName || "Client Name"}</h2>
            <p className="text-sm mb-4">{clientEmail || "client@example.com"}</p>
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Description</th>
                  <th className="text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={i}>
                    <td>{item.description || "Item"}</td>
                    <td className="text-right">${item.price.toFixed(2)}</td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <td>Total</td>
                  <td className="text-right">${total.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <button className="btn btn-primary mt-4 w-full">Download Invoice</button>
        </div>
      </div>
    </section>
  );
}
