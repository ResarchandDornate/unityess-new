"use client";
import { useState } from "react";

const rows = [
  { variant: "mini", inverter: "0.6 / 0.8 / 2.4 kW", battery: "2.64 / 5.28 / 7.92 kWh", backup: "1–8 hrs", bestFor: "Small homes, apartments" },
  { variant: "plus", inverter: "3–6 kW", battery: "10.24 kWh", backup: "1–10 hrs", bestFor: "Large apartments, villas" },
  { variant: "pro", inverter: "7–10 kW", battery: "10.24 kWh", backup: "1–10 hrs", bestFor: "Villas, offices, resorts, multi-storey apartments" },
  { variant: "max", inverter: "5–10 kW", battery: "15.36 kWh", backup: "1–15 hrs", bestFor: "Large homes, offices, clinics, campuses" },
];

export default function ModelSelector() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <div className={`selector-selected ${selected ? "visible" : ""}`} id="terraSel">
        <div><div className="ss-lbl">Variant</div><div className="ss-val">{selected ? `Terra ${selected.variant}` : "—"}</div></div>
        <div className="ss-div"></div>
        <div><div className="ss-lbl">Inverter</div><div className="ss-val">{selected ? selected.inverter : "—"}</div></div>
        <div className="ss-div"></div>
        <div><div className="ss-lbl">Battery</div><div className="ss-val">{selected ? selected.battery : "—"}</div></div>
        <div className="ss-div"></div>
        <div><div className="ss-lbl">Backup</div><div className="ss-val">{selected ? selected.backup : "—"}</div></div>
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
              <th>Backup</th>
              <th>Best for</th>
              <th>Enquire</th>
            </tr>
          </thead>
          <tbody id="terraTbody">
            {rows.map((row) => (
              <tr
                key={row.variant}
                onClick={() => setSelected(row)}
                className={selected?.variant === row.variant ? "selected" : ""}
              >
                <td>{row.variant}</td>
                <td className="st-bc">{row.inverter}</td>
                <td className="st-bc">{row.battery}</td>
                <td>{row.backup}</td>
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
