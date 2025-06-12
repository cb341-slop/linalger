# Matrix Multiplication Practice

A web-based application for practicing matrix multiplication with random matrices of varying sizes (1×1 to 4×4).

## 🎮 Live Demo

Visit the live application: **[Matrix Multiplication Practice](https://yourusername.github.io/linalger)**

*(Replace `yourusername` with your GitHub username after deployment)*

## ✨ Features

- **Random Matrix Generation**: Generates two compatible random matrices for multiplication
- **Professional Math Format**: Displays problems as "Question X: What is the product of the following two matrices?"
- **LaTeX Rendering**: Beautiful mathematical notation using MathJax
- **Smart Tab Navigation**: Tab key moves to the next logical cell (next column or next row)
- **Keyboard Navigation**: Arrow keys, Enter, and Tab for easy navigation
- **Input Validation**: Only accepts numeric values
- **Automatic Answer Checking**: Check your work when all fields are filled
- **Progressive Questions**: Question numbers increment with each correct answer
- **Visual Feedback**: Correct answers highlighted in green, incorrect in red
- **Responsive Design**: Works on desktop and mobile devices

## 🚀 GitHub Pages Deployment

This application is configured for automatic deployment to GitHub Pages.

### Quick Setup:

1. **Fork or clone this repository**
2. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Set source to "GitHub Actions"
3. **Push to main branch** - deployment happens automatically!

### Manual Deployment Steps:

1. **Create a new repository** on GitHub
2. **Clone and push your code**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/linalger.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Repository Settings → Pages
   - Source: "GitHub Actions"
4. **Access your app** at: `https://yourusername.github.io/linalger`

## 🎯 How to Use

1. **View the Problem**: Each question shows two matrices A and B in mathematical notation
2. **Fill Matrix C**: Enter the result of A × B in the input fields
3. **Navigate Efficiently**: 
   - Use **Tab** to move to the next cell (wraps to next row)
   - Use **Shift+Tab** to move to the previous cell
   - Use **Arrow keys** to move in specific directions
   - Use **Enter** to move to the next cell (same as Tab)
4. **Automatic Checking**: When all fields are filled, the answer is checked automatically
5. **Next Question**: Press **Space** to generate a new problem

## 🔧 Local Development

For local development with Bun:

```bash
# Install Bun (if not already installed)
curl -fsSL https://bun.sh/install | bash

# Run development server
bun run serve

# Open http://localhost:3000
```

For simple local testing, just open `index.html` in your browser.

## 📱 Navigation Example

For a 3×2 result matrix:
```
[1] [2]
[3] [4] 
[5] [6]
```

- From cell 2: Tab moves to cell 3 (next row, first column)
- From cell 4: Tab moves to cell 5 (next row, first column)  
- From cell 6: Tab does nothing (last cell)

This makes it super easy to fill in matrices row by row!

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Math Rendering**: MathJax 3.x
- **Deployment**: GitHub Pages with GitHub Actions
- **Local Development**: Bun runtime (optional)

## 📄 File Structure

```
linalger/
├── index.html          # Main application page
├── styles.css          # Application styles
├── matrix.js           # Core functionality
├── README.md           # This file
├── .gitignore         # Git ignore rules
└── .github/
    └── workflows/
        └── deploy.yml  # GitHub Pages deployment
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy matrix multiplying! 🔢✨**
