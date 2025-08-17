import { useState } from "react";
import "./App.css";
import { MOVIES } from "./constants/movies";
import { validateForm } from "./utils/validation";
import SurveyForm from "./components/SurveyForm";
import SummaryPage from "./components/SummaryPage";

function App() {
  // Form data state (related data grouped together)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    selectedMovie: "",
    comment: ""
  });

  // UI state (separated from data state)
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleMovieSelect = (movieTitle) => {
    setFormData(prev => ({ ...prev, selectedMovie: movieTitle }));
    if (errors.movie) {
      setErrors(prev => ({ ...prev, movie: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm(formData);
    
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitted(true);
    } else {
      setErrors(validationErrors);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      selectedMovie: "",
      comment: ""
    });
    setErrors({});
  };

  const handleStartNew = () => {
    setIsSubmitted(false);
    handleReset();
  };

  // Survey data for summary page
  const surveyData = {
    ...formData,
    movies: MOVIES
  };

  return (
    <div className="min-h-screen gradient-bg-dark flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center mb-8 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            🎬 แบบสำรวจความชอบหนัง
          </h1>
          <p className="text-xl text-white/80 font-light">
            แบ่งปันความคิดเห็นของคุณเกี่ยวกับภาพยนตร์ที่คุณชื่นชอบ
          </p>
        </div>
        
        {!isSubmitted ? (
          <div className="animate-slide-in-left">
            <SurveyForm
              formData={formData}
              errors={errors}
              movies={MOVIES}
              onInputChange={handleInputChange}
              onMovieSelect={handleMovieSelect}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <SummaryPage
              surveyData={surveyData}
              onStartNew={handleStartNew}
            />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/60 text-sm">
        Made with ❤️ for movie lovers
      </div>
    </div>
  );
}

export default App;