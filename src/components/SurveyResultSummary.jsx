const SurveyResultSummary = ({ surveyData, onStartNew }) => {
  const selectedMovieData = surveyData.movies.find(movie => movie.title === surveyData.selectedMovie);

  return (
    <div className="survey-result-card">
      <div className="result-header">
        <div className="success-icon-container">
          <svg className="success-icon" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>
        <h2 className="result-title">ขอบคุณสำหรับการตอบแบบสำรวจ!</h2>
        <p className="result-subtitle">ข้อมูลของคุณได้รับการบันทึกเรียบร้อยแล้ว</p>
      </div>
      
      <div className="result-content">
        <div className="user-info-grid">
          <div className="user-info-card user-name-card">
            <div className="info-header">
              <div className="info-icon name-icon">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="info-label">ชื่อ</span>
            </div>
            <div className="info-value">{surveyData.name}</div>
          </div>
          
          <div className="user-info-card user-email-card">
            <div className="info-header">
              <div className="info-icon email-icon">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <span className="info-label">อีเมล</span>
            </div>
            <div className="info-value">{surveyData.email}</div>
          </div>
        </div>
        
        <div className="selected-movie-card">
          <div className="movie-info-header">
            <div className="movie-info-icon">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="movie-info-label">ภาพยนตร์ที่เลือก</span>
          </div>
          <div className="movie-info-content">
            <h3 className="selected-movie-title">{selectedMovieData.title}</h3>
            <p className="selected-movie-details">{selectedMovieData.year} • {selectedMovieData.director}</p>
          </div>
        </div>
        
        {surveyData.comment && (
          <div className="user-comment-card">
            <div className="comment-info-header">
              <div className="comment-info-icon">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="comment-info-label">ความคิดเห็น</span>
            </div>
            <p className="user-comment-text">"{surveyData.comment}"</p>
          </div>
        )}
      </div>
      
      <div className="result-actions">
        <button 
          onClick={onStartNew}
          className="new-survey-button"
        >
          <svg className="new-survey-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>เริ่มทำแบบสำรวจใหม่</span>
        </button>
      </div>
    </div>
  );
};

export default SurveyResultSummary;
