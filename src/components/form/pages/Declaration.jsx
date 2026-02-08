// import "../../../styles/a4.css";
// import "../../../styles/declaration.css";

// import PageFooter from "./PageFooter";

// export default function DeclarationPage({
//   data = {},
//   updateField = () => {}
// }) {
//   return (
//     <div className="a4-page personal-info-page">

//       {/* TITLE */}
//       <div className="section-title declaration-title">
//         <span>DECLARATION</span>
//       </div>

      // {/* DECLARATION TEXT */}
      // <p className="declaration-text">
      //   I/We hereby declare and affirm that we have fully read and understand the
      //   terms and conditions regarding the purchase of any plot(s) of The Verdant
      //   by WhiteRose and I/We hereby covenant to fully abide by same. I/We make
      //   this declaration conscientiously believing all information provided to be
      //   true.
      // </p>

      // <p className="declaration-text">
      //   I/We further declare that the information given in this subscription form
      //   is true and correct to the best of my/our knowledge and nothing material
      //   has been concealed.
      // </p>

      // <p className="declaration-text">
      //   I/We acknowledge receipt of a copy of the Frequently Asked Questions
      //   (FAQs) herein attached and deemed as an integral part of the terms of
      //   purchase to which I/We now agree by the appending of my/our signature,
      //   mark and or company seal.
      // </p>

//       {/* SIGNATURE BLOCK */}
//       <div className="declaration-signature">

//         {/* FULL NAME */}
//         <div className="signature-row">
//           <label>
//             Purchaser&apos;s Full Name
//             <input
//               type="text"
//               value={data.declaration_name || ""}
//               onChange={e =>
//                 updateField("declaration_name", e.target.value)
//               }
//             />
//           </label>
//         </div>

//         {/* SIGNATURE LINE + DATE */}
//         <div className="signature-row signature-row-inline">

//           <div className="signature-line-block">
//             <span>Purchaser&apos;s Signature</span>
//             <div className="signature-line"></div>
//           </div>

//           <label>
//             Date
//             <input
//               type="date"
//               value={data.declaration_date || ""}
//               onChange={e =>
//                 updateField("declaration_date", e.target.value)
//               }
//             />
//           </label>

//         </div>
//       </div>

//       {/* CONFIRMATION */}
//   <div className="declaration-confirmation">
//   <label className="confirmation-inline">
//     <input
//       type="checkbox"
//       checked={data.declaration_confirmed || false}
//       onChange={e =>
//         updateField("declaration_confirmed", e.target.checked)
//       }
//     />
//     <span>
//       I confirm that I understand and agree to the declaration above.
//     </span>
//   </label>
// </div>


//       {/* =======================
//           FOR COMPANY USE ONLY
//          ======================= */}
//       <div className="company-use-only">

//         <div className="company-title">
//           FOR OFFICIAL USE ONLY
//         </div>

//         <div className="company-row signature-row-inline">

//           <div className="signature-line-block">
//             <span>Realtor's ID</span>
//             <div className="signature-line"></div>
//           </div>

//           <div className="signature-line-block">
//             <span>Realtor's Email</span>
//             <div className="signature-line"></div>
//           </div>

//         </div>

//         <div className="company-row signature-row-inline">

//           <div className="signature-line-block">
//             <span>Realtor's Full Name</span>
//             <div className="signature-line"></div>
//           </div>

//            <div className="signature-line-block">
//             <span>Realtor's Phone No.</span>
//             <div className="signature-line"></div>
//           </div>
//         </div>

//       </div>

//       {/* FOOTER */}
//       <PageFooter pageNumber={12} totalPages={12} />
//     </div>
//   );
// }


import { useRef, useEffect, useState } from "react";

import "../../../styles/a4.css";
import "../../../styles/declaration.css";
import PageFooter from "./PageFooter";

export default function DeclarationPage({
  data = {},
  updateField = () => {},
  onSubmitAttempt = false
}) {
  const declarationRef = useRef(null);
  const [showError, setShowError] = useState(false);

  const nameFilled = Boolean(data.declaration_name?.trim());
  const confirmed = Boolean(data.declaration_confirmed);

  /* ======================
     LEGAL TIMESTAMP
  ====================== */
  useEffect(() => {
    if (!data.declaration_timestamp) {
      updateField(
        "declaration_timestamp",
        new Date().toISOString()
      );
    }
  }, [data.declaration_timestamp, updateField]);

  /* ======================
     AUTO SCROLL ON SUBMIT
  ====================== */
  useEffect(() => {
    if (onSubmitAttempt && !confirmed) {
      setShowError(true);
      declarationRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, [onSubmitAttempt, confirmed]);

  return (
    <div
      ref={declarationRef}
      className={`a4-page personal-info-page ${
        showError && !confirmed ? "declaration-error" : ""
      }`}
    >

      {/* TITLE */}
      <div className="section-title declaration-title">
        <span>DECLARATION</span>
      </div>

      {/* DECLARATION TEXT */}
      <p className="declaration-text">
        I/We hereby declare and affirm that we have fully read and understand the
        terms and conditions regarding the purchase of any plot(s) of The Verdant
        by WhiteRose and I/We hereby covenant to fully abide by same. I/We make
        this declaration conscientiously believing all information provided to be
        true.
      </p>

      <p className="declaration-text">
        I/We further declare that the information given in this subscription form
        is true and correct to the best of my/our knowledge and nothing material
        has been concealed.
      </p>

      <p className="declaration-text">
        I/We acknowledge receipt of a copy of the Frequently Asked Questions
        (FAQs) herein attached and deemed as an integral part of the terms of
        purchase to which I/We now agree by the appending of my/our signature,
        mark and or company seal.
      </p>

      {/* SIGNATURE */}
      <div className="declaration-signature">

        <div className="signature-row">
          <label>
            Purchaser&apos;s Full Name
            <input
              type="text"
              value={data.declaration_name || ""}
              onChange={e =>
                updateField("declaration_name", e.target.value)
              }
            />
          </label>
        </div>

        <div className="signature-row signature-row-inline">

          <div className="signature-line-block">
            <span>Purchaser&apos;s Signature</span>
            <div className="signature-line"></div>
          </div>

          <label className="signature-date">
            Date
            <input
              type="date"
              value={data.declaration_date || ""}
              onChange={e =>
                updateField("declaration_date", e.target.value)
              }
            />
          </label>

        </div>
      </div>


{/* CONFIRMATION CHECKBOX */}
<div className="declaration-confirmation">
  <div className="confirmation-inline"><input type="checkbox" disabled={!nameFilled} checked={confirmed}
      onChange={e =>updateField("declaration_confirmed", e.target.checked)}/>
    <span>I confirm that I understand & agree to the declaration above.</span>
  </div>

  {!nameFilled && (
    <div className="confirmation-hint">Please enter your full name to enable confirmation.</div>
  )}
  {showError && !confirmed && (
    <div className="confirmation-error">You must confirm this declaration before submission.</div>
  )}
</div>



      {/* FOR COMPANY USE ONLY */}
      <div className="company-use-only">
        <div className="company-title">FOR COMPANY USE ONLY</div>
        <div className="company-row signature-row-inline">
          <div className="signature-line-block"><span>Realtor's ID</span>
            <div className="signature-line"></div>
          </div>

          <div className="signature-line-block">
            <span>Realtor's Name</span>
            <div className="signature-line"></div>
          </div>
        </div>

        <div className="company-row signature-row-inline">
          <div className="signature-line-block">
            <span>Realtor's Phone No.</span>
            <div className="signature-line"></div>
          </div>

          <div className="signature-line-block">
            <span>Realtor's Email</span>
            <div className="signature-line"></div>
          </div>
        </div>

      </div>

      <PageFooter pageNumber={12} totalPages={12} />
    </div>
  );
}
