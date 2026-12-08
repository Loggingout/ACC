import { useState } from "react";
import CaterInformation from "../features/catering/components/caterInformation";
import CaterRequestForm from "../features/catering/components/CaterRequestForm";
import CateringPackages from "../features/catering/components/CateringPackages";

export default function CaterPage() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const handleSelectPackage = (cateringPackage) => {
    if (cateringPackage.name !== selectedPackage?.name) setSelectedAddOns([]);
    setSelectedPackage(cateringPackage);
  };

  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="grid lg:grid-cols-[1fr_0.85fr]">
        <CaterInformation />
        <div id="catering-request" className="flex justify-center lg:items-center">
          <div className="w-full max-w-xl">
            <CaterRequestForm selectedPackage={selectedPackage} selectedAddOns={selectedAddOns} />
          </div>
        </div>
      </div>
      <CateringPackages selectedPackage={selectedPackage} onSelect={handleSelectPackage} selectedAddOns={selectedAddOns} onAddOnsChange={setSelectedAddOns} />
    </section>
  );
}