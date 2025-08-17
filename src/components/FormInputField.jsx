const FormInputField = ({ 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  error, 
  required = false 
}) => {
  return (
    <div className="form-input-container group">
      <input
        type={type}
        placeholder={placeholder + (required ? " *" : "")}
        value={value}
        onChange={onChange}
        className={`form-input ${error ? 'form-input--error' : ''}`}
      />
      {error && (
        <div className="form-input-error">
          <svg className="error-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="error-message">{error}</span>
        </div>
      )}
    </div>
  );
};

export default FormInputField;
