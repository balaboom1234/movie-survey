const RadioGroup = ({ 
  title, 
  options, 
  selectedValue, 
  onChange, 
  error, 
  required = false 
}) => {
  return (
    <div className="card p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <span className="mr-2">🎭</span>
        {title}{required && " *"}
      </h3>
      <div className="space-y-3">
        {options.map((option, index) => (
          <label 
            key={index} 
            className={`radio-option ${selectedValue === option.title ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200' : ''}`}
          >
            <div className="relative">
              <input
                type="radio"
                name="movie"
                value={option.title}
                checked={selectedValue === option.title}
                onChange={onChange}
                className="sr-only"
              />
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                selectedValue === option.title 
                  ? 'border-blue-500 bg-blue-500' 
                  : 'border-gray-300 hover:border-blue-400'
              }`}>
                {selectedValue === option.title && (
                  <div className="w-2 h-2 bg-white rounded-full animate-fade-in-up"></div>
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-800">
                {option.title}
              </div>
              <div className="text-sm text-gray-600">
                {option.year} • {option.director}
              </div>
            </div>
            {selectedValue === option.title && (
              <div className="text-blue-500 animate-fade-in-up">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </label>
        ))}
      </div>
      {error && (
        <div className="mt-3 flex items-center space-x-2 text-red-400 text-sm animate-fade-in-up">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default RadioGroup;
