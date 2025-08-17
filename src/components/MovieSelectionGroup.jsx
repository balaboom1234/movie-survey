const MovieSelectionGroup = ({ 
  title, 
  options, 
  selectedValue, 
  onChange, 
  error, 
  required = false 
}) => {
  return (
    <div className="movie-selection-card">
      <h3 className="movie-selection-title">
        <span className="movie-icon">🎭</span>
        {title}{required && " *"}
      </h3>
      <div className="movie-options-list">
        {options.map((movie, index) => (
          <label 
            key={index} 
            className={`movie-option ${selectedValue === movie.title ? 'movie-option--selected' : ''}`}
          >
            <input
              type="radio"
              name="movie"
              value={movie.title}
              checked={selectedValue === movie.title}
              onChange={onChange}
              className="movie-radio-input"
            />
            <div className="movie-option-content">
              <div className="movie-title">
                {movie.title}
              </div>
              <div className="movie-details">
                {movie.year} • {movie.director}
              </div>
            </div>
            {selectedValue === movie.title && (
              <div className="movie-selection-indicator">
                <svg className="check-icon" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </label>
        ))}
      </div>
      {error && (
        <div className="movie-selection-error">
          <svg className="error-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default MovieSelectionGroup;
