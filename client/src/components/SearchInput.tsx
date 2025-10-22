interface SearchInputProps {
  value: string;
  onChange: (val: string) => void;
}

export const SearchInput = ({ value, onChange }: SearchInputProps) => (
  <input
    type="text"
    placeholder="Пошук запчастин..."
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="w-full md:w-1/3 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
    aria-label="Пошук запчастин"
  />
);
