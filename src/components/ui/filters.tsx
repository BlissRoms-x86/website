type FiltersProps = Readonly<{
  name: string;
  legend: string;
  allLabel?: string;
  options: Readonly<Record<string, string>>;
}>;

export function Filters({ name, legend, allLabel = "All", options }: FiltersProps) {
  return (
    <fieldset className="flex min-w-0 flex-wrap gap-x-5 gap-y-1 max-sm:gap-x-3">
      <legend className="sr-only">{legend}</legend>
      {Object.entries({ all: allLabel, ...options }).map(([value, label]) => (
        <label key={value} className="cursor-pointer">
          <input
            type="radio"
            className="peer sr-only"
            data-filter=""
            name={name}
            value={value}
            defaultChecked={value === "all"}
          />
          <span className="inline-block border-b-2 border-transparent py-2 text-sm font-semibold peer-checked:border-brand peer-checked:text-brand peer-focus-visible:outline-2 pointer-coarse:py-3">
            {label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
