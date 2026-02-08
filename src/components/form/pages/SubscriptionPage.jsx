import { useState } from "react";
import "../../../styles/a4.css";
import "../../../styles/subscription.css";
import PageFooter from "./PageFooter";
import LandSubscriptionForm from "./LandSubscriptionForm";
import HouseSubscriptionForm from "./HouseSubscriptionForm";

export default function SubscriptionDPage({ data, updateField }) {
  const [subscriptionType, setSubscriptionType] = useState("Land");

  return (
    <div className="a4-page personal-info-page">

      <div className="welcome-text">
        <h2>SUBSCRIPTION DETAILS</h2>
        <p className="welcome-paragraph">
          Please select your preferred subscription plan and payment method.
        </p>
      </div>

      {/* TYPE SELECTOR */}
      <div className="inline-radio-line">
        <span className="inline-label">Subscription Type:</span>

        {["Land", "House"].map(type => (
          <label key={type} className="inline-radio">
            <input
              type="radio"
              name="subscription_type"
              value={type}
              checked={subscriptionType === type}
              onChange={() => {
                setSubscriptionType(type);
                updateField("subscription_type", type);
              }}
            />
            {type}
          </label>
        ))}
      </div>

      {/* CONDITIONAL FORM */}
      {subscriptionType === "Land" && (
        <LandSubscriptionForm data={data} updateField={updateField} />
      )}

      {subscriptionType === "House" && (
        <HouseSubscriptionForm data={data} updateField={updateField} />
      )}

      <PageFooter pageNumber={3} totalPages={12} />
    </div>
  );
}
