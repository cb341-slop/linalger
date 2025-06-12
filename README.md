# Matrix Multiplication Practice

A web-based application for practicing matrix multiplication with random matrices of varying sizes (1×1 to 4×4).

## Features

- **Random Matrix Generation**: Generates two compatible random matrices for multiplication
- **Smart Tab Navigation**: Tab key moves to the next logical cell (next column or next row)
- **Keyboard Navigation**: Arrow keys, Enter, and Tab for easy navigation
- **Input Validation**: Only accepts numeric values
- **Answer Checking**: Check your work and get immediate feedback
- **Answer Reveal**: Show the correct answer if you're stuck
- **Visual Feedback**: Correct answers highlighted in green, incorrect in red

## How to Run

1. Make sure you have [Bun](https://bun.sh) installed
2. Run the development server:
   ```bash
   bun run serve
   ```
3. Open your browser and navigate to `http://localhost:3000`

## How to Use

1. **Generate Problem**: Click "Generate New Problem" to create two random matrices
2. **Enter Answer**: Fill in the result matrix by clicking on cells or using keyboard navigation
3. **Navigate**: 
   - Use **Tab** to move to the next cell (wraps to next row)
   - Use **Shift+Tab** to move to the previous cell
   - Use **Arrow keys** to move in specific directions
   - Use **Enter** to move to the next cell (same as Tab)
4. **Check Work**: Click "Check Answer" to verify your solution
5. **Get Help**: Click "Show Answer" to reveal the correct solution

## Navigation Example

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

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Bun runtime with TypeScript
- **Styling**: Modern CSS with gradients and animations
- **Responsive**: Works on desktop and mobile devices
