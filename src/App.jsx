//import MultiStepForm from "./components/form/MultiStepForm";
import {useState} from "react";
import CoverPage from "./components/form/pages/CoverPage";
import PersonalInfo from "./components/form/pages/PersonalInfo";
import LegalAndNOKPage from "./components/form/pages/LegalAndNOKPage";
import SubscriptionPage from "./components/form/pages/SubscriptionPage";
import TermsFAQCoverPage from "./components/form/pages/TermsFAQCoverPage";
import TermsFAQBody from "./components/form/pages/TermsFAQBody";
import Declaration from "./components/form/pages/Declaration";

export default function App() {
  
  const [formData, setFormData] = useState({
    preferred_legal_names: [{first_name:"",middle_name:"", last_name:""}],
    next_of_kin: [{first_name:"", middle_name:"", surname:"", dob:"", email:"", phone_1:"", phone_2:"", residential_address:"", valid_id_type:"", valid_id_no:""}],
  });

    //LEGAL NAMES HANDLERS
    const addLegalName = () => {setFormData(prev => ({
      ...prev, preferred_legal_names: [...prev.preferred_legal_names, {first_name:"", middle_name:"", last_name: ""}]}));
    };
    const updateLegalName = (index, field, value) => {
    const updated = [...formData.preferred_legal_names];
    updated[index][field] = value;
    setFormData(prev => ({...prev, preferred_legal_names: updated}));
    };
    const removeLegalName = (index) => {setFormData(prev => {
    if (prev.preferred_legal_names.length === 1) {
      return prev;
    }
    return {...prev, preferred_legal_names: prev.preferred_legal_names.filter((_, i) => i !== index)};
    });
  };

    //NEXT OF KIN HANDLERS
    const addNextOfKin = () => {setFormData(prev => ({
      ...prev, next_of_kin: [...(prev.next_of_kin || []), {
        first_name:"", middle_name:"", surname:"", dob:"", email:"", phone_1:"", phone_2:"", residential_address:"", valid_id_type:"", valid_id_no:""}]}));
    };
    const updateNextOfKin = (index, field, value) => {
    const updated = [...(formData.next_of_kin || [])];
    updated[index][field] = value;
    setFormData(prev => ({...prev, next_of_kin: updated}));
    };
    const removeNextOfKin = (index) => {setFormData(prev => {
    if (!prev.next_of_kin || prev.next_of_kin.length === 1) {
      return prev;
    }
    return {...prev, next_of_kin: prev.next_of_kin.filter((_, i) => i !== index)};
    });
  };


  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]:value }));
  };

  //SUBSCRIPTION FORM RENDERING


return (
    <div className="document-wrapper">
        <CoverPage />
        <PersonalInfo 
          data={formData} 
          updateField={updateField} />
        <LegalAndNOKPage 
          data={formData} 
          updateLegalName={updateLegalName} 
          addLegalName={addLegalName} 
          removeLegalName={removeLegalName}
          updateField={updateField}
          addNextOfKin={addNextOfKin}
          updateNextOfKin={updateNextOfKin}
          removeNextOfKin={removeNextOfKin}
        />
        <SubscriptionPage 
          data={formData} 
          updateField={updateField}
        />
        <TermsFAQCoverPage />
        <TermsFAQBody />
        <Declaration />
    </div>
  );
}