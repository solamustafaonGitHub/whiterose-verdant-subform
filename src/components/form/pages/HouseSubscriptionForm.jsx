import { useEffect } from "react";
import { HOUSE_PRICES } from "../../../data/subscriptionPrices";

export default function HouseSubscriptionForm({ data, updateField }) {

  const selectedHouseType = data.house_type ?? "";
  const selectedVariant = data.house_variant ?? "";

  /* =========================
   HELPER: IMMUTABLE TOGGLE
========================= */
const toggleArrayValue = (arr = [], value) =>
  arr.includes(value)
    ? arr.filter(v => v !== value)
    : [...arr, value];


  /* =========================
     RESET VARIANT WHEN TYPE CHANGES
  ========================= */
  useEffect(() => {
    if (
      selectedHouseType &&
      selectedVariant &&
      !HOUSE_PRICES[selectedHouseType]?.[selectedVariant]
    ) {
      updateField("house_variant", "");
    }
  }, [selectedHouseType]); // eslint-disable-line

  /* =========================
     PRICE RESOLVER
  ========================= */
  const totalHousePrice =
    selectedHouseType && selectedVariant
      ? HOUSE_PRICES[selectedHouseType][selectedVariant]
      : 0;

  return (
    <div className="subscription-section">

      {/* =========================
          PREFERRED HOUSE TYPE
      ========================= */}
      <div className="section-title">
        <span>PREFERRED HOUSE TYPE</span>
      </div>

      <div className="option-grid">
        {Object.keys(HOUSE_PRICES).map(type => {
          const safeId = `house-type-${type.toLowerCase()}`;

          return (
            <div key={type} className="option-item">
              <input
                type="radio"
                id={safeId}
                name="house_type"
                checked={selectedHouseType === type}
                onChange={() => updateField("house_type", type)}
              />
              <label htmlFor={safeId}>{type}</label>
            </div>
          );
        })}
      </div>

      {/* =========================
          HOUSE VARIANTS (ALL TYPES)
      ========================= */}
      {selectedHouseType && HOUSE_PRICES[selectedHouseType] && (
        <>
          <div className="section-title">
            <span>{selectedHouseType.toUpperCase()} TYPE</span>
          </div>

          <div className="option-grid">
            {Object.entries(HOUSE_PRICES[selectedHouseType]).map(
              ([variant, price]) => {
                const safeId = `house-variant-${variant
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, "-")}`;

                return (
                  <div key={variant} className="option-item">
                    <input
                      type="radio"
                      id={safeId}
                      name="house_variant"
                      checked={selectedVariant === variant}
                      onChange={() =>
                        updateField("house_variant", variant)
                      }
                    />
                    <label htmlFor={safeId}>
                      {variant} – ₦{price.toLocaleString()}
                    </label>
                  </div>
                );
              }
            )}
          </div>
        </>
      )}

      {/* =========================
          PRICE SUMMARY
      ========================= */}
      {totalHousePrice > 0 && (
        <div className="price-box">
          Total House Price: ₦{totalHousePrice.toLocaleString()}
        </div>
      )}



     {/* PAYMENT PLAN */}
<div className="section-title">
  <span>PAYMENT PLAN</span>
</div>

<div className="option-grid">
  {["Outright", "3–6 months", "6–9 months", "9–12 months"].map(p => (
    <div key={p} className="option-item">
      <input
        type="radio"
        id={`house-payment-${p}`}
        name="house_payment_plan"
        checked={data.house_payment_plan === p}
        onChange={() => updateField("house_payment_plan", p)}
      />
      <label htmlFor={`house-payment-${p}`}>
        {p}
      </label>
    </div>
  ))}
</div>


{/* SOURCES OF FUNDS */}
<div className="section-title">
  <span>SOURCES OF FUNDS</span>
</div>

<div className="option-grid">
  {[
    "Salaries & Allowances",
    "Cooperative Contribution",
    "Sales of Personal Property",
    "Personal Income",
    "Business Income",
    "Mortgage",
    "Loans",
    "Gifts",
    "Savings",
    "Donations or Grants"
  ].map(src => {
    const safeId = `house-source-${src
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")}`;

    return (
      <div key={src} className="option-item">
        <input
          type="checkbox"
          id={safeId}
          checked={(data.house_funding_sources || []).includes(src)}
          onChange={() =>
            updateField(
              "house_funding_sources",
              toggleArrayValue(data.house_funding_sources || [], src)
            )
          }
        />
        <label htmlFor={safeId}>{src}</label>
      </div>
    );
  })}
</div>



{/* HOW DID YOU HEAR ABOUT THE VERDANT ESTATE BY WHITEROSE */}
<div className="section-title">
  <span>HOW DID YOU HEAR ABOUT THE VERDANT ESTATE BY WHITEROSE</span>
</div>

<div className="option-grid">
  {[
    "Through a Sales Agent",
    "Through Social Media",
    "Through Friends or Family",
    "Through Advertisement",
    "Newspaper / Magazine"
  ].map(source => {
    const safeId = `land-referral-source-${source
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")}`;

    return (
      <div key={source} className="option-item">
        <input
          type="radio"
          id={safeId}
          name="land_referral_source"
          checked={data.land_referral_source === source}
          onChange={() =>
          updateField("land_referral_source", source)
        }
      />
      <label htmlFor={safeId}>{source}</label>
    </div>
  );
})}
</div>

    </div>
  );
}
















