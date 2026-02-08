import { useState } from "react";

import "../../../styles/a4.css";
import "../../../styles/legalAndNOK.css";

import PageFooter from "./PageFooter";


export default function LegalAndNOKPage({
    data, 
    updateLegalName, 
    addLegalName, 
    removeLegalName, 
    addNextOfKin, 
    updateNextOfKin, 
    removeNextOfKin 
}) {

    const LEGAL_NAMES_PER_PAGE = 9;
    const NEXT_OF_KIN_PER_PAGE = 2;

    const legalNamePages = [];
        for (let i = 0; i < data.preferred_legal_names.length; i += LEGAL_NAMES_PER_PAGE) {
        legalNamePages.push(
        data.preferred_legal_names.slice(i, i + LEGAL_NAMES_PER_PAGE)
        );
    }
    const nextOfKinPages = [];
        for (let i = 0; i < data.next_of_kin.length; i += NEXT_OF_KIN_PER_PAGE) {
        nextOfKinPages.push(
        data.next_of_kin.slice(i, i + NEXT_OF_KIN_PER_PAGE)
        );
    }

    const pages = [];
    // 1️⃣ Add all Legal Name pages first
    legalNamePages.forEach((legalPage, index) => {
    pages.push({legalNames: legalPage, nextOfKin: []});
    });
    // 2️⃣ Try to place Next of Kin on the LAST legal-name page
    if (nextOfKinPages.length > 0) {
    const lastLegalPage = pages[pages.length - 1];

    if (lastLegalPage.legalNames.length < LEGAL_NAMES_PER_PAGE) {
    // This case technically won’t happen with slicing,
    // but left here for safety
        lastLegalPage.nextOfKin = nextOfKinPages.shift();
        }
    }
    // 3️⃣ Any remaining Next of Kin get their own pages
    nextOfKinPages.forEach(nokPage => {
        pages.push({legalNames: [], nextOfKin: nokPage});
    });

return (
  <>
    {pages.map((page, pageIndex) => (
      <div key={pageIndex} className="a4-page personal-info-page">
        {/* =========================
            PREFERRED LEGAL NAMES
           ========================= */}
        {page.legalNames.length > 0 && (
          <>
            <div className="section-title-preferred-legal-name"><span>
                {pageIndex === 0 ? "PREFERRED NAME(S) ON LEGAL DOCUMENT": "PREFERRED NAME(S) ON LEGAL DOCUMENT (CONTINUED)"}</span>
            </div>

            {page.legalNames.map((name, index) => {
              const actualIndex = pageIndex * LEGAL_NAMES_PER_PAGE + index;

            return (
                <div key={actualIndex} className="legal-name-block">
                <div className="form-row-3">
                    <label className="nok-fullname">First Name<input value={name.first_name} onChange={e =>updateLegalName(actualIndex, "first_name", e.target.value)}/></label>
                    <label className="nok-fullname">Middle Name<input value={name.middle_name} onChange={e =>updateLegalName(actualIndex, "middle_name", e.target.value)}/></label>
                    <label className="nok-fullname">Surname<input value={name.last_name} onChange={e =>updateLegalName(actualIndex, "last_name", e.target.value)}/></label>
                </div>
                

                {data.preferred_legal_names.length > 1 && (
                    <button type="button" className="remove-name-btn" onClick={() => removeLegalName(actualIndex)}>Remove</button>
                )}
                </div>
              );
            })}
                    <button type="button" className="add-name-btn" onClick={addLegalName}>+ Add another name</button>
          </>
        )}
        {/* =========================
            NEXT OF KIN
           ========================= */}
        {page.nextOfKin.length > 0 && (
          <>
            <div className="section-title-next-of-kin">
              <span>{pageIndex === pages.findIndex(p => p.nextOfKin.length > 0) ? "NEXT OF KIN" : "NEXT OF KIN (CONTINUED)"}</span>
            </div>

              {page.nextOfKin.map((kin, index) => {
              const actualIndex = pages.slice(0, pageIndex).reduce((sum, p) => sum + p.nextOfKin.length, 0) + index;
              return (
                <div key={actualIndex} className="next-of-kin-block">
                  
                  <div className="form-row-3">
                    <label className="nok-fullname">First Name<input value={kin.first_name} onChange={e =>updateNextOfKin(actualIndex, "first_name", e.target.value)}/></label>
                    <label className="nok-fullname">Middle Name<input value={kin.middle_name} onChange={e =>updateNextOfKin(actualIndex, "middle_name", e.target.value)}/></label>
                    <label className="nok-fullname">Surname<input value={kin.surname} onChange={e =>updateNextOfKin(actualIndex, "surname", e.target.value)}/></label>
                  </div>

                  {/* rest of NOK fields stay exactly as you already wrote */}
                    <div className="form-row-2">
                    <label className="dob-email">Date of Birth<input type="date" value={kin.dob} onChange={e =>updateNextOfKin(actualIndex, "dob", e.target.value)}/></label>
                    <label className="dob-email">Email<input type="email" value={kin.email}onChange={e =>updateNextOfKin(actualIndex, "email", e.target.value)}/></label>
                </div>

                <div className="form-row-2">
                    <label className="phoneno-1-2">Phone No. (1)<input value={kin.phone_1} onChange={e =>updateNextOfKin(actualIndex, "phone_1", e.target.value)}/></label>
                    <label className="phoneno-1-2">Phone No. (2)<input value={kin.phone_2} onChange={e =>updateNextOfKin(actualIndex, "phone_2", e.target.value)}/></label>
                </div>

                <div className="form-row-nokresidentialaddress">
                     <label>Residential Address<textarea rows={2} value={kin.residential_address} 
                        onChange={e =>updateNextOfKin(actualIndex, "residential_address", e.target.value)}/></label>
                </div>

                <div className="form-row-2">
                    <label className="valid-id">Valid ID<select value={kin.valid_id_type} onChange={e =>updateNextOfKin(actualIndex, "valid_id_type", e.target.value)}>
                        <option value="">Select</option>
                        <option value="National ID">National ID</option>
                        <option value="Passport">Passport</option>
                        <option value="Driver’s License">Driver’s License</option>
                        </select>
                    </label>
                    <label className="valid-id">Valid ID No<input value={kin.valid_id_no} onChange={e =>updateNextOfKin(actualIndex, "valid_id_no", e.target.value)}/></label>
                </div>
                  

                  {data.next_of_kin.length > 1 && (
                    <button type="button" className="remove-kin-btn" onClick={() => removeNextOfKin(actualIndex)}>Remove Next of Kin</button>
                  )}
                </div>
              );
            })}
                    <button type="button" className="add-kin-btn" onClick={addNextOfKin}>+ Add another Next of Kin</button>
          </>
        )}

        {/* FOOTER */}
        <PageFooter
          pageNumber={2 + pageIndex}
          totalPages={12}
        />

      </div>
    ))}
  </>
);
}
    
    // <div className="a4-page personal-info-page">

    //     <div className="section-title-preffered-legal-name"><span>PREFFERED NAME(S) ON LEGAL DOCUMENT</span></div>
    //         {data.preferred_legal_names.map((name, index) => (
    //         <div key={index} className="legal-name-block">
    //         <div className="form-row-3">
    //             <label>First Name<input value={name.first_name} onChange={e =>updateLegalName(index, "first_name", e.target.value)}/></label>
    //             <label>Middle Name<input value={name.middle_name} onChange={e =>updateLegalName(index, "middle_name", e.target.value)}/></label>
    //             <label>Surname<input value={name.last_name} onChange={e =>updateLegalName(index, "last_name", e.target.value)}/></label>
    //         </div>

    //         {/* ✅ REMOVE BUTTON — MUST BE INSIDE THE MAP */}
    //         {data.preferred_legal_names.length > 1 && (
    //         <button type="button" className="remove-name-btn" onClick={() => removeLegalName(index)}>Remove</button>)}
    //         <button type="button" className="add-name-btn" onClick={addLegalName}>+ Add another name</button>
    //         </div>
    //         ))}

    //     <div className="section-title-next-of-kin"><span>NEXT OF KIN</span></div>
    //         {data.next_of_kin.map((kin, index) => (
    //         <div key={index} className="next-of-kin-block">
    //             <div className="form-row-3">
    //                 <label>First Name<input value={kin.first_name}onChange={e =>updateNextOfKin(index, "first_name", e.target.value)}/></label>
    //                 <label>Middle Name<input value={kin.middle_name}onChange={e =>updateNextOfKin(index, "middle_name", e.target.value)}/></label>
    //                 <label>Surname<input value={kin.surname} onChange={e =>updateNextOfKin(index, "surname", e.target.value)}/></label>
    //             </div>

                // <div className="form-row-2">
                //     <label>Date of Birth<input type="date" value={kin.dob} onChange={e =>updateNextOfKin(index, "dob", e.target.value)}/></label>
                //     <label>Email<input type="email" value={kin.email}onChange={e =>updateNextOfKin(index, "email", e.target.value)}/></label>
                // </div>

                // <div className="form-row-2">
                //     <label>Phone No. (1)<input value={kin.phone_1} onChange={e =>updateNextOfKin(index, "phone_1", e.target.value)}/></label>
                //     <label>Phone No. (2)<input value={kin.phone_2} onChange={e =>updateNextOfKin(index, "phone_2", e.target.value)}/></label>
                // </div>

                //     <label>Residential Address<textarea
                //     rows={2} value={kin.residential_address} onChange={e =>updateNextOfKin(index, "residential_address", e.target.value)}/></label>


                // <div className="form-row-2">
                //     <label>Valid ID<select value={kin.valid_id_type} onChange={e =>updateNextOfKin(index, "valid_id_type", e.target.value)}>
                //         <option value="">Select</option>
                //         <option value="National ID">National ID</option>
                //         <option value="Passport">Passport</option>
                //         <option value="Driver’s License">Driver’s License</option>
                //         </select>
                //     </label>
                //     <label>Valid ID No<input value={kin.valid_id_no} onChange={e =>updateNextOfKin(index, "valid_id_no", e.target.value)}/></label>
                // </div>

    //         {data.next_of_kin.length > 1 && (
    //         <button type="button" className="remove-kin-btn" onClick={() => removeNextOfKin(index)}>Remove Next of Kin</button>)}
    //         <button type="button" className="add-kin-btn" onClick={addNextOfKin}>+ Add another Next of Kin</button>
    //     </div>
    //     ))}
    //   <PageFooter pageNumber={2} totalPages={12} />

    //   <>
    //   {pages.map((page, pageIndex) => (
    //     <div key={pageIndex} className="a4-page personal-info-page">
            
    //     </div>
        
    //   ))}
    //   </>
      
    // </div>




