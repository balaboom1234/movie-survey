# 🎬 Movie Survey Application

A beautiful and interactive movie preference survey built with React, Vite, and Tailwind CSS.

## ✨ Features

- **User-friendly Form**: Clean and intuitive survey interface
- **Form Validation**: Real-time validation with helpful error messages
- **Movie Selection**: Radio button selection from predefined movie list
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Beautiful UI**: Modern design with gradients and animations
- **Summary Page**: Displays survey results in an attractive format

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript features

## 📁 Project Structure

```
src/
├── components/
│   ├── MovieSurveyForm.jsx      # Main survey form component
│   ├── MovieSelectionGroup.jsx  # Movie selection radio buttons
│   ├── FormInputField.jsx       # Reusable input field component
│   └── SurveyResultSummary.jsx  # Survey results display
├── constants/
│   └── movies.js                # Movie data constants
├── utils/
│   └── validation.js            # Form validation logic
├── App.jsx                      # Main application component
├── App.css                      # Component styles
└── index.css                    # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/movie-survey-app.git
   cd movie-survey-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📋 Survey Features

### Form Fields
- **Name** (required): User's full name
- **Email** (required): Valid email address with format validation
- **Movie Selection** (required): Choose from 6 popular movies
- **Comments** (optional): Additional thoughts about movies

### Validation
- Real-time form validation
- Clear error messages in Thai language
- Required field indicators
- Email format validation

### Movies Available
- Avatar (2009) - James Cameron
- Inception (2010) - Christopher Nolan
- Interstellar (2014) - Christopher Nolan
- The Shawshank Redemption (1994) - Frank Darabont
- Pulp Fiction (1994) - Quentin Tarantino
- Parasite (2019) - Bong Joon-ho

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful color transitions
- **Glass Morphism**: Modern glass-like effects
- **Smooth Animations**: Fade-in and float animations
- **Responsive Layout**: Adapts to all screen sizes
- **Interactive Elements**: Hover effects and transitions

## 🏗️ Code Quality

This project follows professional coding standards:

- **Semantic Component Names**: Clear and descriptive component names
- **BEM CSS Methodology**: Organized and maintainable CSS
- **Single Responsibility Principle**: Each component has one clear purpose
- **DRY Principle**: No code duplication
- **High Cohesion**: Related functionality grouped together
- **Loose Coupling**: Components communicate through props only

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ for movie lovers

---

**Note**: This is a demo application for learning purposes. The survey data is not stored permanently.
