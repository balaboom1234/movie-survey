import TextField from './TextField';
import RadioGroup from './RadioGroup';

const SurveyForm = ({
  formData,
  errors,
  movies,
  onInputChange,
  onMovieSelect,
  onSubmit,
  onReset
}) => {
  return (
    <div className="card p-8 animate-fade-in-up">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-4">
          <TextField
            type="text"
            placeholder="ชื่อของคุณ"
            value={formData.name}
            onChange={(e) => onInputChange('name', e.target.value)}
            error={errors.name}
            required={true}
          />

          <TextField
            type="email"
            placeholder="อีเมลของคุณ"
            value={formData.email}
            onChange={(e) => onInputChange('email', e.target.value)}
            error={errors.email}
            required={true}
          />
        </div>

        <RadioGroup
          title="เลือกภาพยนตร์ที่คุณชอบ"
          options={movies}
          selectedValue={formData.selectedMovie}
          onChange={(e) => onMovieSelect(e.target.value)}
          error={errors.movie}
          required={true}
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            💭 ความคิดเห็น (ไม่บังคับ)
          </label>
          <TextField
            type="text"
            placeholder="แบ่งปันความคิดเห็นของคุณเกี่ยวกับภาพยนตร์..."
            value={formData.comment}
            onChange={(e) => onInputChange('comment', e.target.value)}
            error={errors.comment}
            required={false}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button 
            type="submit" 
            className="btn-success flex-1 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <span>ส่งแบบสำรวจ</span>
          </button>
          <button 
            type="button" 
            onClick={onReset}
            className="btn-secondary flex items-center justify-center space-x-2 px-6"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>รีเซ็ต</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SurveyForm;
