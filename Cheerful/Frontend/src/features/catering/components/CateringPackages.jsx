import { Check } from "lucide-react";
import { PACKAGES, formatPrice, getPackageTotals } from "../constants/cateringPackages";

// Add catering requirements as strings.
const REQUIREMENTS = [
    { requirement: "Client must provide 1 or 2 folding tables for service setup" }.requirement,
    { requirement: "Access to a standard electrical outlet within 25 feet of the service area is required." }.requirement,
    { requirement: "Setup/Teardown time is included the package and varies by optional add-ons" }.requirement,
    { requirement: "When adding optional add-ons, requesting service 2 days ahead of desired catering day is mandatory so we can have enough to time prep your request correctly. If 2 days notice is not provided, we may not be able to fulfill your request." }.requirement,
    { requirement: "Service area should be clear and accessible upon arrival." }.requirement,
    { requirement: "Outdoor events require adequate weather protection for equipment and staff." }.requirement,
    { requirement: "Final guest counts should be provided prior to the event date." }.requirement,
];

function PackageCard({ cateringPackage, index, isSelected, selectedAddOns, onSelect, onAddOnsChange }) {
  const addOnNames = cateringPackage.addOns?.map((addOn) => addOn.name) ?? [];
  const allSelected = addOnNames.length > 0 && addOnNames.every((name) => selectedAddOns.includes(name));
  const someSelected = addOnNames.some((name) => selectedAddOns.includes(name));
  const totals = getPackageTotals(cateringPackage, selectedAddOns);

  const toggleAddOn = (name) => {
    onAddOnsChange(selectedAddOns.includes(name) ? selectedAddOns.filter((item) => item !== name) : [...selectedAddOns, name]);
  };

  return (
    <article className={`flex min-w-0 flex-col rounded-lg bg-white p-6 sm:p-8 ${isSelected ? "ring-2 ring-orange-600" : ""}`}>
      <p className="text-xs font-bold text-orange-600">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="mt-3 font-serif text-2xl text-gray-950">{cateringPackage.name}</h3>
      {cateringPackage.includes.length ? (
        <ul className="mt-5 flex flex-col gap-3 text-sm text-gray-600">
          {cateringPackage.includes.map((item) => (
            <li key={item} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-orange-600" />{item}</li>
          ))}
          <p className="mt-5 text-sm text-gray-600">Target: {cateringPackage.target}</p>
          <p className="text-sm text-gray-600">Setup time: {cateringPackage.setup}</p>
          <p className="text-sm text-gray-600">Tear down time: {cateringPackage.tearDown}</p>
        </ul>
      ) : (
        <p className="mt-5 text-sm text-gray-600">Catering packages comming soon.</p>
      )}
      {cateringPackage.addOns !== null && (
        <>
          <hr className="my-5 border-gray-200" />
          <p className="text-xs font-bold uppercase text-gray-900">Optional Add-ons</p>
          {cateringPackage.addOns.length ? (
            <>
              {isSelected && (
                <label className="mt-3 flex items-center gap-3 text-sm font-semibold text-gray-900">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-orange-600"
                    checked={allSelected}
                    ref={(element) => { if (element) element.indeterminate = someSelected && !allSelected; }}
                    onChange={(event) => onAddOnsChange(event.target.checked ? addOnNames : [])}
                  />
                  Select all add-ons
                </label>
              )}
              <ul className="mt-3 flex flex-col gap-2 text-sm text-gray-600">
                {cateringPackage.addOns.map((addOn) => (
                  <li key={addOn.name} className="flex items-start justify-between gap-4">
                    {isSelected ? (
                      <label className="flex min-w-0 items-start gap-3">
                        <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-orange-600" checked={selectedAddOns.includes(addOn.name)} onChange={() => toggleAddOn(addOn.name)} />
                        <span>{addOn.name}</span>
                      </label>
                    ) : (
                      <span className="min-w-0">{addOn.name}</span>
                    )}
                    <span className="shrink-0 font-semibold text-gray-900">{addOn.price}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-3 text-sm text-gray-600">Add-ons coming soon.</p>
          )}
        </>
      )}
      <hr className="my-5 border-gray-200" />
      <p className="text-center text-sm font-semibold text-gray-900">{cateringPackage.price}</p>
      {isSelected && (
        <p className="mt-2 text-center text-lg font-bold text-orange-600" aria-live="polite">
          Total: {formatPrice(totals.total)} · {totals.hours} hours
          {totals.hasMarketPrice && <span className="block text-xs font-normal text-gray-600">Plus market-priced add-ons, quoted separately</span>}
        </p>
      )}
      <button type="button" onClick={() => onSelect(cateringPackage)} aria-pressed={isSelected} className="mt-4 rounded-full bg-gray-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600">
        {isSelected ? "Selected" : "Select package"}
      </button>
      <p className="mt-3 text-center text-xs text-gray-500">Please read the catering requirements carefully before selecting a package.</p>
    </article>
  );
}

export default function CateringPackages({ selectedPackage, onSelect, selectedAddOns, onAddOnsChange }) {
  return (
    <section aria-labelledby="catering-packages-heading" className="bg-sky-50 px-6 py-14 sm:px-10 sm:py-20 lg:px-14">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase text-orange-600">A Cheerful Cup / Catering</p>
          <h2 id="catering-packages-heading" className="mt-3 font-serif text-3xl text-gray-950 sm:text-4xl">Catering package</h2>
          <div className="mt-8 grid gap-4">
            {PACKAGES.map((cateringPackage, index) => (
              <PackageCard
                key={cateringPackage.name}
                cateringPackage={cateringPackage}
                index={index}
                isSelected={selectedPackage?.name === cateringPackage.name}
                selectedAddOns={selectedAddOns}
                onSelect={onSelect}
                onAddOnsChange={onAddOnsChange}
              />
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-serif text-2xl text-gray-950">Catering requirements</h3>
          {REQUIREMENTS.length ? (
            <ul className="mt-6 grid gap-3 text-sm text-gray-600">
              {REQUIREMENTS.map((requirement) => (
                <li key={requirement} className="flex items-start gap-2 rounded-lg bg-white p-4"><Check size={16} className="mt-0.5 shrink-0 text-orange-600" />{requirement}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-sm text-gray-600">Catering requirements coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}