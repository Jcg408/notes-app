const SelectInput = ({ label, name, value, onChange, options }) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block font-semibold">
        {label}
      </label>
      <select
        className="w-full p-2 border rounded-lg"
        value={value}
        name={name}
        onChange={onChange}
      >
       {options.map((option)=> (
        <option key={option} value={option}>{option}</option>
       ))}
      </select>
    </div>
  );
};

export default SelectInput;
