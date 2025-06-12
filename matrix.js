class MatrixMultiplicationPractice {
    constructor() {
        this.matrixA = [];
        this.matrixB = [];
        this.correctResult = [];
        this.aRows = 0;
        this.aCols = 0;
        this.bRows = 0;
        this.bCols = 0;
        this.allFieldsFilled = false;
        this.questionNumber = 1;
        
        console.log('🚀 Initializing MatrixMultiplicationPractice');
        this.initializeEventListeners();
        this.generateNewProblem();
    }

    initializeEventListeners() {
        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !e.target.matches('input')) {
                e.preventDefault();
                this.generateNewProblem();
            }
        });
        console.log('✅ Event listeners initialized');
    }

    generateRandomSize() {
        return Math.floor(Math.random() * 4) + 1; // 1-4
    }

    generateRandomMatrix(rows, cols) {
        const matrix = [];
        for (let i = 0; i < rows; i++) {
            matrix[i] = [];
            for (let j = 0; j < cols; j++) {
                matrix[i][j] = Math.floor(Math.random() * 10); // 0-9
            }
        }
        return matrix;
    }

    multiplyMatrices(a, b) {
        const result = [];
        const aRows = a.length;
        const aCols = a[0].length;
        const bCols = b[0].length;

        for (let i = 0; i < aRows; i++) {
            result[i] = [];
            for (let j = 0; j < bCols; j++) {
                result[i][j] = 0;
                for (let k = 0; k < aCols; k++) {
                    result[i][j] += a[i][k] * b[k][j];
                }
            }
        }
        return result;
    }

    generateNewProblem() {
        console.log('🎲 Generating new problem...');
        
        // Update question number
        document.getElementById('questionNumber').textContent = `Question ${this.questionNumber}:`;
        
        // Generate compatible matrix dimensions
        this.aRows = this.generateRandomSize();
        this.aCols = this.generateRandomSize();
        this.bRows = this.aCols; // Must match for multiplication
        this.bCols = this.generateRandomSize();

        console.log(`📐 Matrix dimensions: A(${this.aRows}x${this.aCols}) × B(${this.bRows}x${this.bCols}) = Result(${this.aRows}x${this.bCols})`);

        // Generate random matrices
        this.matrixA = this.generateRandomMatrix(this.aRows, this.aCols);
        this.matrixB = this.generateRandomMatrix(this.bRows, this.bCols);
        this.correctResult = this.multiplyMatrices(this.matrixA, this.matrixB);

        console.log('📊 Matrix A:', this.matrixA);
        console.log('📊 Matrix B:', this.matrixB);
        console.log('🎯 Correct result:', this.correctResult);

        // Render input matrix first (most important)
        this.renderInputMatrix('resultMatrix', this.aRows, this.bCols);
        
        // Then render LaTeX matrices (nice to have)
        setTimeout(() => {
            this.renderMatrixLatex('matrixA', this.matrixA);
            this.renderMatrixLatex('matrixB', this.matrixB);
        }, 100);

        // Clear feedback and reset state
        this.clearFeedback();
        this.allFieldsFilled = false;
        
        console.log('✅ Problem generation complete');
    }

    matrixToLatex(matrix) {
        let latex = '$$\\begin{bmatrix}';
        matrix.forEach((row, rowIndex) => {
            row.forEach((value, colIndex) => {
                latex += value;
                if (colIndex < row.length - 1) {
                    latex += ' & ';
                }
            });
            if (rowIndex < matrix.length - 1) {
                latex += ' \\\\ ';
            }
        });
        latex += '\\end{bmatrix}$$';
        return latex;
    }

    renderMatrixLatex(containerId, matrix) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.error(`❌ Container ${containerId} not found`);
            return;
        }
        
        const latex = this.matrixToLatex(matrix);
        console.log(`🔢 Rendering LaTeX for ${containerId}:`, latex);
        container.innerHTML = latex;
        
        // Try to render with MathJax if available
        if (window.MathJax) {
            try {
                if (MathJax.typeset) {
                    MathJax.typeset([container]);
                    console.log(`✅ MathJax.typeset succeeded for ${containerId}`);
                } else if (MathJax.typesetPromise) {
                    MathJax.typesetPromise([container]).then(() => {
                        console.log(`✅ MathJax.typesetPromise succeeded for ${containerId}`);
                    }).catch((err) => {
                        console.log(`❌ MathJax.typesetPromise failed for ${containerId}:`, err.message);
                    });
                } else {
                    console.log(`⚠️ MathJax methods not available for ${containerId}`);
                }
            } catch (e) {
                console.log(`❌ MathJax error for ${containerId}:`, e.message);
            }
        } else {
            console.log(`⚠️ MathJax not loaded for ${containerId}`);
        }
    }

    renderInputMatrix(containerId, rows, cols) {
        console.log(`🔤 Rendering input matrix ${containerId} with dimensions ${rows}x${cols}`);
        const container = document.getElementById(containerId);
        if (!container) {
            console.error(`❌ Container ${containerId} not found`);
            return;
        }
        
        container.innerHTML = '';

        const matrixDiv = document.createElement('div');
        matrixDiv.className = 'matrix';

        for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'matrix-row';

            for (let colIndex = 0; colIndex < cols; colIndex++) {
                const input = document.createElement('input');
                input.type = 'text';
                input.className = 'matrix-cell';
                input.value = '';
                
                input.addEventListener('input', this.handleInput.bind(this));
                input.addEventListener('keydown', (e) => this.handleKeydown(e, rowIndex, colIndex, rows, cols));

                input.dataset.row = rowIndex;
                input.dataset.col = colIndex;
                input.dataset.matrixId = containerId;

                rowDiv.appendChild(input);
                console.log(`   Created input at [${rowIndex}][${colIndex}]`);
            }

            matrixDiv.appendChild(rowDiv);
        }

        container.appendChild(matrixDiv);
        console.log(`✅ Input matrix rendered with ${rows * cols} fields`);
        
        // Verify the inputs were actually added
        const verifyInputs = container.querySelectorAll('input.matrix-cell');
        console.log(`🔍 Verification: Found ${verifyInputs.length} input elements in container`);
    }

    handleInput(event) {
        const input = event.target;
        // Only allow numbers and negative sign
        const value = input.value.replace(/[^-0-9]/g, '');
        if (input.value !== value) {
            input.value = value;
        }
        
        // Check if all fields are filled
        this.checkAllFieldsFilled();
    }

    checkAllFieldsFilled() {
        const inputs = document.querySelectorAll('#resultMatrix .matrix-cell');
        const allFilled = Array.from(inputs).every(input => input.value.trim() !== '');
        
        if (allFilled && !this.allFieldsFilled) {
            this.allFieldsFilled = true;
            console.log('🎉 All fields filled, checking answer...');
            // Small delay to allow user to see they've filled everything
            setTimeout(() => {
                this.checkAnswer();
            }, 300);
        } else if (!allFilled) {
            this.allFieldsFilled = false;
        }
    }

    handleKeydown(event, row, col, totalRows, totalCols) {
        const key = event.key;
        
        if (key === 'Tab') {
            event.preventDefault();
            this.navigateToNextCell(row, col, totalRows, totalCols, event.shiftKey);
        } else if (key === 'Enter') {
            event.preventDefault();
            // Check if all fields are filled, if so check answer, otherwise navigate
            if (this.allFieldsFilled) {
                this.checkAnswer();
            } else {
                this.navigateToNextCell(row, col, totalRows, totalCols, false);
            }
        } else if (key === 'ArrowUp') {
            event.preventDefault();
            this.navigateToCell(Math.max(0, row - 1), col);
        } else if (key === 'ArrowDown') {
            event.preventDefault();
            this.navigateToCell(Math.min(totalRows - 1, row + 1), col);
        } else if (key === 'ArrowLeft') {
            event.preventDefault();
            this.navigateToCell(row, Math.max(0, col - 1));
        } else if (key === 'ArrowRight') {
            event.preventDefault();
            this.navigateToCell(row, Math.min(totalCols - 1, col + 1));
        }
    }

    navigateToNextCell(currentRow, currentCol, totalRows, totalCols, reverse = false) {
        let nextRow, nextCol;

        if (reverse) {
            // Navigate backwards
            if (currentCol > 0) {
                nextRow = currentRow;
                nextCol = currentCol - 1;
            } else if (currentRow > 0) {
                nextRow = currentRow - 1;
                nextCol = totalCols - 1;
            } else {
                return; // Already at first cell
            }
        } else {
            // Navigate forwards
            if (currentCol < totalCols - 1) {
                nextRow = currentRow;
                nextCol = currentCol + 1;
            } else if (currentRow < totalRows - 1) {
                nextRow = currentRow + 1;
                nextCol = 0;
            } else {
                return; // Already at last cell
            }
        }

        this.navigateToCell(nextRow, nextCol);
    }

    navigateToCell(row, col) {
        const cell = document.querySelector(`input[data-matrix-id="resultMatrix"][data-row="${row}"][data-col="${col}"]`);
        if (cell) {
            cell.focus();
            cell.select();
        }
    }

    getUserMatrix() {
        const inputs = document.querySelectorAll('#resultMatrix .matrix-cell');
        const matrix = [];
        
        inputs.forEach(input => {
            const row = parseInt(input.dataset.row);
            const col = parseInt(input.dataset.col);
            
            if (!matrix[row]) {
                matrix[row] = [];
            }
            
            const value = input.value.trim();
            matrix[row][col] = value === '' ? null : parseInt(value);
        });
        
        return matrix;
    }

    checkAnswer() {
        console.log('🔍 Checking answer...');
        const userMatrix = this.getUserMatrix();
        console.log('👤 User matrix:', userMatrix);
        let isCorrect = true;
        let hasEmpty = false;

        // Check each cell
        const inputs = document.querySelectorAll('#resultMatrix .matrix-cell');
        inputs.forEach(input => {
            const row = parseInt(input.dataset.row);
            const col = parseInt(input.dataset.col);
            const userValue = userMatrix[row][col];
            const correctValue = this.correctResult[row][col];

            // Reset classes
            input.classList.remove('correct', 'incorrect');

            if (userValue === null) {
                hasEmpty = true;
                input.classList.add('incorrect');
                isCorrect = false;
            } else if (userValue === correctValue) {
                input.classList.add('correct');
            } else {
                input.classList.add('incorrect');
                isCorrect = false;
            }
        });

        // Show feedback
        if (hasEmpty) {
            this.showFeedback('Please fill in all cells.', 'error');
        } else if (isCorrect) {
            this.showFeedback('🎉 Correct! Press Space for the next question.', 'success');
            // Increment question number for next problem
            this.questionNumber++;
        } else {
            this.showFeedback('Some answers are incorrect. Try again!', 'error');
        }
    }

    showFeedback(message, type) {
        const feedback = document.getElementById('feedback');
        feedback.textContent = message;
        feedback.className = `feedback ${type}`;
        feedback.style.display = 'block';
    }

    clearFeedback() {
        const feedback = document.getElementById('feedback');
        feedback.style.display = 'none';
        feedback.className = 'feedback';
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM loaded, starting application...');
    new MatrixMultiplicationPractice();
}); 
