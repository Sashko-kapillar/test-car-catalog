interface BrandSelectProps {
  value: string;
  onChange: (val: string) => void;
  brands: string[];
}

export const BrandSelect = ({ value, onChange, brands }: BrandSelectProps) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="border rounded-lg px-4 py-2 ml-2"
    aria-label="Фільтр за брендом"
  >
    <option value="">Усі бренди</option>
    {brands.map((b) => (
      <option key={b} value={b}>
        {b}
      </option>
    ))}
  </select>
);
