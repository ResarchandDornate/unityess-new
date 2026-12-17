"use client";
import { useState } from "react";

const rows = [
  { variant: "Dura 7", inverter: "5–50 kW", battery: "90.48–292.32 kWh", bestFor: "Small offices, small plants" },
  { variant: "Dura 10", inverter: "5–50 kW", battery: "129.48–430.32 kWh", bestFor: "Micro industries, hotels, clinics" },
  { variant: "Dura 16", inverter: "50–125 kW", battery: "80.35–674.94 kWh", bestFor: "EV chargers, factories, hospitals" },
  { variant: "Dura 20", inverter: "50–125 kW", battery: "79.84–674.94 kWh", bestFor: "Large industries, warehouses" },
];

export default function ModelSelector() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className={`selector-selected ${selected ? "visible" : ""}`} id="duraSel">
        <div><div className="ss-lbl">Variant</div><div className="ss-val">{selected ? selected.variant : "—"}</div></div>
        <div className="ss-div"></div>
        <div><div className="ss-lbl">Inverter</div><div className="ss-val">{selected ? selected.inverter : "—"}</div></div>
        <div className="ss-div"></div>
        <div><div className="ss-lbl">Battery</div><div className="ss-val">{selected ? selected.battery : "—"}</div></div>
        <div className="ss-div"></div>
        <div><div className="ss-lbl">Best for</div><div className="ss-val" style={{ fontSize: 15 }}>{selected ? selected.bestFor : "—"}</div></div>
        <a className="ss-dl" href="/contact" data-hot>
          Request Consultation →
        </a>
      </div>

      <div className="selector-table-wrap" style={{ marginTop: "1.25rem" }}>
        <table className="selector-table">
          <thead>
            <tr className="st-h2">
              <th>Variant</th>
              <th>Inverter</th>
              <th>Battery</th>
              <th>Best for</th>
              <th>Enquire</th>
            </tr>
          </thead>
          <tbody id="duraTbody">
            {rows.map((row) => (
              <tr
                key={row.variant}
                onClick={() => setSelected(row)}
                className={selected?.variant === row.variant ? "selected" : ""}
              >
                <td>{row.variant}</td>
                <td className="st-bc">{row.inverter}</td>
                <td className="st-bc">{row.battery}</td>
                <td>{row.bestFor}</td>
                <td>
                  <a className="st-dl" href="/contact" data-hot onClick={(e) => e.stopPropagation()}>
                    Get Quote
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
