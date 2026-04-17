const Input = ({
  type,
  text,
  name,
  placeholder,
  handleOnChange,
  value,
  multiple,
}) => {
  return (
    <div className="flex flex-col mb-4 w-full">
      <label
        htmlFor={name}
        className="mb-2 font-bold text-sm text-gray-700 font-['Quicksand']"
      >
        {text}:
      </label>
      <input
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
        onChange={handleOnChange}
        value={value}
        {...(multiple ? { multiple } : {})}
        className="px-4 py-2 border-2 border-gray-200 rounded-lg outline-none focus:border-orange-500 transition-colors placeholder:text-gray-300 text-gray-600"
      />
    </div>
  );
};

export default Input;
