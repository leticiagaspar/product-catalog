interface NumberInputProps {
  label: string;
  value: number | undefined;
  onChange: (value: number) => void;
}

export function NumberInput({
  label,
  value,
  onChange,
}: Readonly<NumberInputProps>) {
  return (
    <div className="flex flex-col">
      <label className="text-[0.6rem] text-zinc-600 tracking-wider uppercase block mb-1">
        {label}
      </label>
      <input
        type="number"
        className="w-full bg-transparent border-b border-zinc-800 py-2 outline-none focus:border-[#c5a059] transition-colors text-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        value={value ?? ""}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
