import { LAND_PRICES } from "../../../data/subscriptionPrices";

/* =========================
   HELPER: IMMUTABLE TOGGLE
========================= */
const toggleArrayValue = (arr = [], value) =>
  arr.includes(value)
    ? arr.filter(v => v !== value)
    : [...arr, value];

export default function LandSubscriptionForm({ data, updateField }) {
  const selectedPlots = data.land_plot_sizes ?? [];

  const totalLandPrice = selectedPlots.reduce(
    (sum, size) => sum + (LAND_PRICES[size] || 0),
    0
  );

  return (
    <div className="subscription-section">

      {/* =========================
          PREFERRED PLOT SIZE
      ========================= */}
      <div className="section-title"><span>PREFERRED PLOT SIZE</span></div>
      <div className="option-grid">
        {["300", 
        "500", 
        "1000"].map(size => {
          const safeId = `plot-${size}`;
          return (
            <div key={size} className="option-item"><input type="checkbox" id={safeId} checked={selectedPlots.includes(size)}
                onChange={() =>updateField("land_plot_sizes", toggleArrayValue(selectedPlots, size))}/>
              <label htmlFor={safeId}>{size} sqm – ₦{LAND_PRICES[size].toLocaleString()}</label>
            </div>
          );
        })}
      </div>
      {selectedPlots.length > 0 && (
        <div className="price-box">Property Price: ₦{totalLandPrice.toLocaleString()}</div>
      )}

      {/* =========================
          PAYMENT PLAN
      ========================= */}
      <div className="section-title"><span>PAYMENT PLAN</span></div>
      <div className="option-grid">
        {["Outright", "3–6 months", "6–9 months", "9–12 months"].map(p => {
          const safeId = `land-payment-${p.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
          return (
            <div key={p} className="option-item">
              <input type="radio" id={safeId} name="land_payment_plan" checked={data.land_payment_plan === p}
                onChange={() => updateField("land_payment_plan", p)}/>
              <label htmlFor={safeId}>{p}</label>
            </div>
          );
        })}
      </div>



      {/* =========================
          PURPOSE
      ========================= */}
      <div className="section-title"><span>PURPOSE</span></div>
      <div className="option-grid">
        {[
          "Primary Residence",
          "Secondary Residence",
          "Investment Property",
          "Others"
        ].map(p => {
          const safeId = `land-purpose-${p.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
          return (
            <div key={p} className="option-item">
              <input type="radio" id={safeId} name="land_purpose" checked={data.land_purpose === p}
                onChange={() => updateField("land_purpose", p)}/>
              <label htmlFor={safeId}>{p}</label>
            </div>
          );
        })}
      </div>

      {data.land_purpose === "Others" && (
        <input type="text" className="inline-text-input-purpose" placeholder="State other purpose(s)" value={data.land_purpose_other || ""}
          onChange={e => updateField("land_purpose_other", e.target.value)}
        />
      )}




      {/* =========================
          SOURCES OF FUNDS
      ========================= */}
      <div className="section-title">
        <span>SOURCES OF FUNDS</span>
      </div>

      <div className="option-grid">
        {[
          "Salaries & Allowances","Cooperative Contribution","Sales of Personal Property","Personal Income",
          "Business Income","Mortgage","Loans","Gifts","Savings","Donations or Grants"
        ].map(src => {
          const safeId = `land-source-${src
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "-")}`;

          return (
            <div key={src} className="option-item">
              <input type="checkbox" id={safeId} checked={(data.land_funding_sources || []).includes(src)}
                onChange={() =>updateField("land_funding_sources", toggleArrayValue(data.land_funding_sources || [], src))}/>
              <label htmlFor={safeId}>{src}</label>
            </div>
          );
        })}
      </div>

      {/* =========================
          PROPOSED BUILD TIMELINE
      ========================= */}
      <div className="section-title"><span>PROPOSED BUILD TIMELINE FOR COMPLETION OF BUILDING PROJECT</span></div>
      <div className="option-grid">
        {["6 months", 
        "1 year", 
        "Preferred Timeline"].map(t => {
          const safeId = `land-build-timeline-${t.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
          return (
            <div key={t} className="option-item">
              <input type="radio" id={safeId} name="land_build_timeline" checked={data.land_build_timeline === t}
                  onChange={() => updateField("land_build_timeline", t)}/>
              <label htmlFor={safeId}>{t}</label>
            </div>
          );
        })}
      </div>

      {data.land_build_timeline === "Preferred Timeline" && (
        <input type="text" className="inline-text-input-timeline" placeholder="Specify timeline" value={data.land_build_timeline_other || ""}
          onChange={e =>updateField("land_build_timeline_other", e.target.value)}/>
      )}



      {/* =========================
      TYPE OF PROPERTY TO BE BUILT
      ========================= */}
      <div className="section-title"><span>WHAT TYPE OF PROPERTY WILL YOU BUILD ON THE LAND</span></div>
      <div className="option-grid">
        {["Terrace Duplex", "Semi-Detached Duplex", 
        "Fully Detached Duplex", "Bungalow",
        "Block of Flats (Apartment)","Others"
        ].map(p => {
          const safeId = `land-purpose-${p.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
          return (
            <div key={p} className="option-item">
              <input type="radio" id={safeId} name="property-type" checked={data.land_propertytype === p} onChange={() => updateField("land_propertytype", p)}/>
              <label htmlFor={safeId}>{p}</label>
            </div>
          );
        })}
      </div>
      {data.land_propertytype === "Others" && (
        <input type="text" className="inline-text-input-propertytype" placeholder="Specify Property Type" value={data.land_propertytype_other || ""} 
            onChange={e => updateField("land_propertytype_other", e.target.value)}/>
      )}

    

    {/* =========================
      HOW DID YOU HEAR ABOUT US
    ========================= */}
      <div className="section-title"><span>HOW DID YOU HEAR ABOUT THE VERDANT ESTATE BY WHITEROSE</span></div>
      <div className="option-grid">
        {["Social Media", "Friend/Family", "Advertisement", "Others"].map(t => {
          const safeId = `how-did-you-hear-${t.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
          return (
            <div key={t} className="option-item">
              <input type="radio" id={safeId} name="how_did_you_hear" checked={data.how_did_you_hear === t}
                onChange={() => updateField("how_did_you_hear", t)}/>
              <label htmlFor={safeId}>{t}</label>
            </div>
          );
        })}
      </div>
      {data.how_did_you_hear === "Others" && (
        <input type="text" className="inline-text-input-hearaboutus" placeholder="Specify how you heard about us" value={data.how_did_you_hear_other || ""}
          onChange={e =>updateField("how_did_you_hear_other", e.target.value)}/>
      )}


    </div>
  );
}
