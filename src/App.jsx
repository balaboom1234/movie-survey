import { useState } from "react";
import "./App.css";
import { MOVIES } from "./constants/movies";
import { validateForm } from "./utils/validation";
import MovieSurveyForm from "./components/MovieSurveyForm";
import SurveyResultSummary from "./components/SurveyResultSummary";

function MovieSurveyApp() {
  // Form data state (related data grouped together)
  const [surveyFormData, setSurveyFormData] = useState({
    name: "",
    email: "",
    selectedMovie: "",
    comment: ""
  });

  // UI state (separated from data state)
  const [validationErrors, setValidationErrors] = useState({});
  const [isSurveySubmitted, setIsSurveySubmitted] = useState(false);

  const handleFormFieldChange = (fieldName, fieldValue) => {
    setSurveyFormData(prevData => ({ ...prevData, [fieldName]: fieldValue }));
    // Clear error when user starts typing
    if (validationErrors[fieldName]) {
      setValidationErrors(prevErrors => ({ ...prevErrors, [fieldName]: "" }));
    }
  };

  const handleMovieSelection = (selectedMovieTitle) => {
    setSurveyFormData(prevData => ({ ...prevData, selectedMovie: selectedMovieTitle }));
    if (validationErrors.movie) {
      setValidationErrors(prevErrors => ({ ...prevErrors, movie: "" }));
    }
  };

  const handleSurveySubmission = (event) => {
    event.preventDefault();
    
    const formValidationErrors = validateForm(surveyFormData);
    
    if (Object.keys(formValidationErrors).length === 0) {
      setIsSurveySubmitted(true);
    } else {
      setValidationErrors(formValidationErrors);
    }
  };

  const handleFormReset = () => {
    setSurveyFormData({
      name: "",
      email: "",
      selectedMovie: "",
      comment: ""
    });
    setValidationErrors({});
  };

  const handleStartNewSurvey = () => {
    setIsSurveySubmitted(false);
    handleFormReset();
  };

  // Survey data for summary page
  const surveyResultData = {
    ...surveyFormData,
    movies: MOVIES
  };

  return (
    <div className="w-full max-w-2xl relative">
      {/* Decorative elements */}
      <div className="absolute -top-8 -left-8 w-16 h-16 bg-white/10 rounded-full animate-float"></div>
      <div className="absolute -bottom-8 -right-8 w-12 h-12 bg-white/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="survey-title mb-4">
          🎬 แบบสำรวจความชอบหนัง
        </h1>
        <p className="survey-subtitle">
          แบ่งปันความคิดเห็นของคุณเกี่ยวกับภาพยนตร์ที่คุณชื่นชอบ
        </p>
      </div>
      
      {!isSurveySubmitted ? (
        <div className="animate-fade-in">
          <MovieSurveyForm
            formData={surveyFormData}
            errors={validationErrors}
            movies={MOVIES}
            onInputChange={handleFormFieldChange}
            onMovieSelect={handleMovieSelection}
            onSubmit={handleSurveySubmission}
            onReset={handleFormReset}
          />
        </div>
      ) : (
        <div className="animate-fade-in">
          <SurveyResultSummary
            surveyData={surveyResultData}
            onStartNew={handleStartNewSurvey}
          />
        </div>
      )}
    </div>
  );
}

export default MovieSurveyApp;