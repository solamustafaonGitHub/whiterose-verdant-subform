import { useState } from "react";
import PersonalInfo from "./pages/PersonalInfo";
import Occupation from "./pages/Occupation";
import Declaration from "./pages/Declaration";

const steps = [
  PersonalInfo,
  Occupation,
  Declaration
];

const initialFormData = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  profession: "",
  declaration: false
};

export default function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState(initialFormData);

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const CurrentStep = steps[step];

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <CurrentStep data={formData} updateField={updateField} />

      <div style={{ marginTop: 20 }}>
        {step > 0 && (
          <button onClick={() => setStep(step - 1)}>Back</button>
        )}
        {step < steps.length - 1 ? (
          <button onClick={() => setStep(step + 1)}>Next</button>
        ) : (
          <button onClick={() => alert(JSON.stringify(formData, null, 2))}>
            Submit
          </button>
        )}
      </div>
    </div>
  );
}
