import type { InputFieldProps } from "../../types";
import type { JSX } from "react"

const TextInput = ({label, name, value, onChange, required=false}:InputFieldProps):JSX.Element => {
    return (  
          <div className="mb-4">
            <label htmlFor={name} className="block font-semibold">
              {label}
            </label>
            <input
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
 
export default TextInput;