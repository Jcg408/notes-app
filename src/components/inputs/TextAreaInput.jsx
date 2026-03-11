const TextAreaInput = ({label, name, value, onChange, required=false}) => {
    return (  
            <div className="mb-4">
            <label htmlFor={name} className="block font-semibold">
              {label}
            </label>
            <textarea
              type="text"
              className="w-full p-2 border rounded-lg"
              value={value}
              name={name}
              onChange={onChange}
              required={required}
            />
          </div>
    );
}
 
export default TextAreaInput;