interface FormGroupProps {
  label: string;
  children: React.ReactNode;
}

export const FormGroup = ({ label, children }: FormGroupProps) => (
  <div>
    <label className="text-[0.6rem] text-zinc-600 tracking-wider uppercase block mb-1">
      {label}
    </label>
    {children}
  </div>
);
