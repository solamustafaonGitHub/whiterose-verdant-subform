import { useState } from "react";

import "../../../styles/a4.css";
import "../../../styles/personalinfo.css";

import PageFooter from "./PageFooter";


export default function PersonalInfo({data, updateField}) {

  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
  const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png"];

  const [passportPreview, setPassportPreview] = useState(null);
  const [passportError, setPassportError] = useState("");
  const handlePassportChange = (e) => {
  const file = e.target.files[0];
    if (!file) return;
    // Reset previous error
     setPassportError("");
    //1️⃣ Validate file type
      if (!ALLOWED_TYPES.includes(file.type)) {
      setPassportError("Only JPG or PNG images are allowed.");
      return;
    }
    //2️⃣ Validate file size
    if (file.size > MAX_FILE_SIZE) {
    setPassportError("Image must be less than 2MB.");
    return;
    }
    //Optional: minimum size check
    if (file.size < 20 * 1024) {
    setPassportError("Image file is too small.");
    return;
    }
    //✅ Valid image → preview it
    setPassportPreview(URL.createObjectURL(file));
    //Store file for later submission
    updateField("passport_file", file);
  };

  return (
    <div className="a4-page personal-info-page">

      <div className="welcome-text">
        <h2>WELCOME, LET’S GET YOU SUBSCRIBED!</h2>
        <p className="welcome-paragraph">
          We are delighted to welcome you to The Verdant Estate by Whiterose. You have made a wise investment decision, and we are here to assist you
          in any way we can to ensure your journey with us is as pleasant and rewarding as possible.</p>
        <p className="note">
          PLEASE COMPLETE THIS FORM IN CAPITAL LETTERS FOR BETTER LEGIBILITY</p>
      </div>


      <div className="section-title"><span>PERSONAL INFORMATION</span></div>
      <div className="info-grid">
        <div className="form-fields">
          <div className="form-row-2">
            <label>Title<input value={data.title || ""} onChange={e => updateField("title", e.target.value)}/></label>
            <label>First Name<input value={data.first_name || ""} onChange={e => updateField("first_name", e.target.value)}/></label>
          </div>

          <div className="form-row-2">
            <label>Middle Name<input value={data.middle_name || ""} onChange={e => updateField("middle_name", e.target.value)}/></label>
            <label>Surname<input value={data.last_name || ""} onChange={e => updateField("last_name", e.target.value)}/></label>
          </div>

          <div className="form-row-email">
            <label>Email Address<input type="email" value={data.email || ""} onChange={e => updateField("email", e.target.value)}/></label>
          </div>

          <div className="form-row-2">
            <label>Phone No. (1)<input value={data.phone_1 || ""} onChange={e => updateField("phone_1", e.target.value)}/></label>
            <label>Phone No. (2)<input value={data.phone_2 || ""} onChange={e => updateField("phone_2", e.target.value)}/></label>
          </div>

        </div>

        <div className="passport-box">
          {!passportPreview ? (<>
          <p>Affix passport photo here</p>
            <input type="file" accept="image/png,image/jpeg" onChange={handlePassportChange}/>
          {passportError && (
          <p className="passport-error">{passportError}</p>
          )} </>
            ) : (
          <div className="passport-preview">
            <img src={passportPreview} alt="Passport preview" />
            <button type="button" onClick={() => {setPassportPreview(null); 
            updateField("passport_file", null);
          }}>Change Photo</button>
          </div>
         )}
        </div>

      </div>

        <div className="inline-radio-line">
          {/* Gender */}
          <span className="inline-label">Gender:</span>{["Male", "Female"].map(g => (
          <label key={g} className="inline-radio"><input type="radio" name="gender" value={g} checked={data.gender === g} 
                onChange={e => updateField("gender", e.target.value)}/>{g}</label>
        ))}
        {/* Spacer */}
          <span className="inline-spacer" />
        {/* Marital Status */}
          <span className="inline-label">Marital:</span>{["Single", "Married", "Divorced/Separated", "Widowed"].map(m => (
        <label key={m} className="inline-radio"><input type="radio" name="marital_status" value={m} checked={data.marital_status === m}
              onChange={e => updateField("marital_status", e.target.value)}/>{m}</label>
        ))}
        </div>


        <div className="inline-field-line">
          {/* Date of Birth */}
          <label className="inline-field"><span className="inline-label">Date of Birth:</span><input type="date" value={data.dob || ""}
            onChange={e => updateField("dob", e.target.value)}/></label>
          {/* Spacer */}
          <span className="inline-spacer" />
          {/* Valid ID Type */}
          <label className="inline-field"><span className="inline-label">Valid ID Type:</span><select value={data.valid_id_type || ""}
            onChange={e => updateField("valid_id_type", e.target.value)}>
              <option value="">Select</option>
              <option value="International Passport">International Passport</option>
              <option value="National ID">National ID</option>
              <option value="Driver’s License">Driver’s License</option>
              <option value="Voter’s Card">Voter’s Card</option>
            </select>
          </label>
          {/* Spacer */}
            <span className="inline-spacer" />
          {/* Valid ID Number */}
          <label className="inline-field breakout-field"><span className="inline-label">Valid ID No:</span><input value={data.valid_id_no || ""}
            onChange={e => updateField("valid_id_no", e.target.value)}/>
          </label>
        </div>

        <div className="form-row-residential-address">
          <label>Residential Address<textarea rows={3} value={data.residential_address || ""}onChange={e => updateField("residential_address", e.target.value)}/></label>
        </div>

        <div className="form-row-block">
          <div className="two-col">
            <label>State of Residence<input value={data.state || ""} onChange={e => updateField("state", e.target.value)}/></label>
            <label>Country of Residence<input value={data.country || ""} onChange={e => updateField("country", e.target.value)}/></label>
          </div>
        </div>


        <div className="inline-radio-line contact-method-row">
          <span className="inline-label">Preferred Contact Method:</span>{["Call", "SMS", "Chat", "Email", "Other"].map(method => (
            <label key={method} className="inline-radio"><input type="radio" name="contact_method" value={method} checked={data.contact_method === method}
                onChange={e =>updateField("contact_method", e.target.value)}/>{method}</label>
          ))}
        </div>


        <div className="section-title-occupation"><span>OCCUPATION</span></div>
         <div className="inline-radio-line sector-method-row">
          <span className="inline-label">Sector</span>{["Private", "Public", "Self-Employed", "Retiree", "Other"].map(method => (
            <label key={method} className="inline-radio"><input type="radio" name="contact_method" value={method} checked={data.contact_method === method}
                onChange={e =>updateField("contact_method", e.target.value)}/>{method}</label>
          ))}
        </div>

        <div className="form-row-profession">
            <label>Profession<input value={data.profession || ""} onChange={e => updateField("profession", e.target.value)}/></label>
            <label>Employer<input value={data.employer || ""} onChange={e => updateField("employer", e.target.value)}/></label>
        </div>

         <div className="form-row-employer-address">
          <label>Employer Address<textarea rows={3} value={data.employer_address || ""}onChange={e => updateField("employer_address", e.target.value)}/></label>
        </div>

        
    <PageFooter pageNumber={1} totalPages={12} />
    </div>
    
  );
}
