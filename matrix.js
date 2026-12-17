'use strict';

const exercise = document.getElementById('exercise');
const problem = document.getElementById('problem');
const equation = document.getElementById('equation');
const answer = document.getElementById('answer');
const form = document.getElementById('practice');
const format = document.getElementById('format');
const feedback = document.getElementById('feedback');

let currentProblem;
let mathJax;
let solved = false;

function randomInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}

// A number is represented by its real and imaginary parts, including real entries.
function randomNumber(complex) {
    return complex ? [randomInt(-3, 3), randomInt(-3, 3)] : [randomInt(-5, 5), 0];
}

function randomMatrix(rows, columns, complex) {
    const matrix = Array.from({ length: rows }, () =>
        Array.from({ length: columns }, () => randomNumber(complex))
    );

    if (complex && matrix.every(row => row.every(([, imaginary]) => imaginary === 0))) {
        matrix[0][0][1] = 1;
    }
    return matrix;
}

function add([a, b], [c, d]) {
    return [a + c, b + d];
}

function subtract([a, b], [c, d]) {
    return [a - c, b - d];
}

function multiply([a, b], [c, d]) {
    return [a * c - b * d, a * d + b * c];
}

function conjugate([real, imaginary]) {
    return [real, -imaginary];
}

function multiplyMatrices(left, right) {
    return left.map(row => right[0].map((_, column) =>
        row.reduce((sum, entry, k) => add(sum, multiply(entry, right[k][column])), [0, 0])
    ));
}

function conjugateTranspose(matrix) {
    return matrix[0].map((_, column) => matrix.map(row => conjugate(row[column])));
}

function formatNumber([real, imaginary]) {
    if (imaginary === 0) return String(real);

    const magnitude = Math.abs(imaginary);
    const sign = imaginary < 0 ? '-' : real === 0 ? '' : '+';
    return (real === 0 ? '' : real) + sign + (magnitude === 1 ? '' : magnitude) + 'i';
}

function parseNumber(input, complex) {
    const value = input.trim().replace(/−/g, '-').replace(/\s*([+-])\s*/g, '$1');
    if (/^[+-]?\d+$/.test(value)) return [Number(value), 0];
    if (!complex) return null;

    const parts = /^(?:([+-]?\d+)([+-]\d*)|([+-]?\d*))i$/i.exec(value);
    if (!parts) return null;

    const [, real, signedCoefficient, pureImaginary] = parts;
    const coefficient = signedCoefficient ?? pureImaginary;
    const imaginary = coefficient === '' || coefficient === '+' ? 1 :
        coefficient === '-' ? -1 : Number(coefficient);
    return [Number(real ?? 0), imaginary];
}

function numberNotation(value) {
    const tex = formatNumber(value);
    const mathml = tex.match(/\d+|[i+-]/g).map(token => {
        if (token === 'i') return '<mi>i</mi>';
        if (token === '-') return '<mo>−</mo>';
        if (token === '+') return '<mo>+</mo>';
        return '<mn>' + token + '</mn>';
    }).join('');
    const label = tex.replaceAll('+', ' plus ').replaceAll('-', ' minus ').trim();
    return { tex, mathml, label };
}

function matrixNotation(matrix) {
    const rows = matrix.map(row => row.map(numberNotation));
    const tex = rows.map(row => row.map(cell => cell.tex).join(' & ')).join(' \\\\ ');
    const mathml = rows.map(row => '<mtr>' + row.map(cell => '<mtd>' + cell.mathml + '</mtd>').join('') + '</mtr>').join('');
    return {
        tex: '\\begin{pmatrix}' + tex + '\\end{pmatrix}',
        mathml: '<mrow><mo>(</mo><mtable>' + mathml + '</mtable><mo>)</mo></mrow>',
        label: 'Matrix. ' + rows.map((row, index) => 'Row ' + (index + 1) + ', ' + row.map(cell => cell.label).join(', ')).join('. ')
    };
}

function parenthesize({ tex, mathml, label }) {
    return { tex: '(' + tex + ')', mathml: '<mrow><mo>(</mo>' + mathml + '<mo>)</mo></mrow>', label };
}

function binaryNotation(left, right, operator) {
    const texOperator = { '×': '\\times', '−': '-', '+': '+' }[operator];
    const spokenOperator = { '×': 'times', '−': 'minus', '+': 'plus' }[operator];
    return {
        tex: left.tex + ' ' + texOperator + ' ' + right.tex,
        mathml: left.mathml + '<mo>' + operator + '</mo>' + right.mathml,
        label: left.label + '. ' + spokenOperator + '. ' + right.label
    };
}

const scalarOperations = {
    addition: { apply: add, operator: '+' },
    subtraction: { apply: subtract, operator: '−' },
    multiplication: { apply: multiply, operator: '×' }
};

function createProblem(mode) {
    if (mode === 'adjoint') {
        const rows = randomInt(2, 3);
        const matrix = randomMatrix(rows, 5 - rows, true);
        const operand = matrixNotation(matrix);
        return {
            notation: {
                tex: operand.tex + '^{*}',
                mathml: '<msup>' + operand.mathml + '<mo>*</mo></msup>',
                label: 'Conjugate transpose of ' + operand.label
            },
            result: conjugateTranspose(matrix),
            matrix: true,
            complex: true
        };
    }

    if (mode === 'real-matrix' || mode === 'complex-matrix') {
        const complex = mode === 'complex-matrix';
        const maxSize = complex ? 3 : 4;
        const shared = randomInt(1, maxSize);
        const left = randomMatrix(randomInt(1, maxSize), shared, complex);
        const right = randomMatrix(shared, randomInt(1, maxSize), complex);
        return {
            notation: binaryNotation(matrixNotation(left), matrixNotation(right), '×'),
            result: multiplyMatrices(left, right),
            matrix: true,
            complex
        };
    }

    if (mode === 'roots') {
        const root = randomNumber(true);
        if (root[0] === 0 && root[1] === 0) root[0] = 1;
        const square = numberNotation(multiply(root, root));
        return {
            notation: {
                tex: '\\{z \\in \\mathbb{C} : z^2 = ' + square.tex + '\\}',
                mathml: '<mo>{</mo><mi>z</mi><mo>∈</mo><mi>ℂ</mi><mo>:</mo><msup><mi>z</mi><mn>2</mn></msup><mo>=</mo>' + square.mathml + '<mo>}</mo>',
                label: 'The set of complex numbers z where z squared equals ' + square.label
            },
            result: [[root, subtract([0, 0], root)]],
            roots: true,
            complex: true
        };
    }

    const left = randomNumber(true);
    const right = randomNumber(true);
    if (left[1] === 0 && right[1] === 0) right[1] = 1;
    const { apply, operator } = scalarOperations[mode];
    return {
        notation: binaryNotation(parenthesize(numberNotation(left)), parenthesize(numberNotation(right)), operator),
        result: [[apply(left, right)]],
        complex: true
    };
}

function renderTeX({ tex, label }) {
    if (!mathJax) return null;

    try {
        const rendered = mathJax.tex2svg(tex, { display: true });
        const svg = rendered.querySelector('svg');
        if (!svg || svg.querySelector('[data-mml-node="merror"]')) return null;
        svg.removeAttribute('aria-hidden');
        svg.setAttribute('aria-label', label);
        return svg;
    } catch (error) {
        console.warn(error);
        return null;
    }
}

function renderEquation(notation) {
    const svg = renderTeX(notation);
    equation.dataset.tex = notation.tex;
    if (svg) equation.replaceChildren(svg);
    else equation.innerHTML = '<math display="block"><mrow>' + notation.mathml + '</mrow></math>';
    problem.scrollLeft = 0;
}

async function enableTeX() {
    const renderer = window.MathJax;
    await renderer.startup.promise;
    if (!mathJax && typeof renderer.tex2svg === 'function') {
        mathJax = renderer;
        const svg = renderTeX(currentProblem.notation);
        if (!svg) return;
        equation.replaceChildren(svg);
        if (answer.contains(document.activeElement)) {
            document.activeElement.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
    }
}

function newProblem(focusAnswer = false) {
    currentProblem = createProblem(exercise.value);
    solved = false;
    const { notation, result, matrix, roots, complex } = currentProblem;
    const grid = document.createElement('div');
    grid.className = 'answer-grid';
    grid.style.gridTemplateColumns = 'repeat(' + result[0].length + ', auto)';

    result.forEach((row, rowIndex) => row.forEach((_, columnIndex) => {
        const field = document.createElement('input');
        field.type = 'text';
        field.autocomplete = 'off';
        field.spellcheck = false;
        field.setAttribute('autocapitalize', 'off');
        const label = matrix ? 'Row ' + (rowIndex + 1) + ', column ' + (columnIndex + 1) :
            roots ? 'Root ' + (columnIndex + 1) : 'Your answer';
        field.setAttribute('aria-label', label);
        if (complex) field.setAttribute('aria-describedby', 'format');
        if (roots && columnIndex > 0) {
            const comma = document.createElement('span');
            comma.textContent = ',';
            comma.setAttribute('aria-hidden', 'true');
            grid.append(comma);
        }
        grid.append(field);
    }));

    answer.classList.toggle('matrix-answer', Boolean(matrix));
    answer.classList.toggle('root-answer', Boolean(roots));
    answer.classList.toggle('complex-answer', complex);
    answer.replaceChildren(grid);
    format.textContent = roots ? 'Enter both roots in either order using a+bi form.' :
        complex ? 'Use a+bi form, such as 2-3i, i, or -4.' : '';
    feedback.textContent = '';
    renderEquation(notation);

    if (focusAnswer) {
        const target = problem.scrollWidth > problem.clientWidth ? problem : grid.firstElementChild;
        target.focus();
    }
}

form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = Array.from(answer.querySelectorAll('input'));
    const expected = currentProblem.result.flat();
    let empty = 0;
    let invalid = 0;
    let correct = 0;

    fields.forEach((field, index) => {
        const value = parseNumber(field.value, currentProblem.complex);
        const matchesValue = ([real, imaginary]) => value && value[0] === real && value[1] === imaginary;
        const matchIndex = currentProblem.roots ? expected.findIndex(matchesValue) : index;
        const matches = matchIndex !== -1 && matchesValue(expected[matchIndex]);
        if (matches && currentProblem.roots) expected.splice(matchIndex, 1);
        if (!field.value.trim()) empty++;
        else if (!value) invalid++;
        if (matches) correct++;

        field.classList.toggle('correct', Boolean(matches));
        if (matches) field.removeAttribute('aria-invalid');
        else field.setAttribute('aria-invalid', 'true');
    });

    solved = correct === fields.length;
    if (empty) feedback.textContent = 'Fill in every answer field.';
    else if (invalid) feedback.textContent = currentProblem.complex ? 'Use a+bi form for each answer.' : 'Enter a whole number in each field.';
    else if (solved) feedback.textContent = 'Correct. Press Enter for the next problem.';
    else if (fields.length === 1) feedback.textContent = 'Try again.';
    else feedback.textContent = correct + ' of ' + fields.length + ' entries correct.';

    if (!answer.contains(document.activeElement)) {
        (fields.find(field => field.hasAttribute('aria-invalid')) ?? fields[0]).focus();
    }
});

answer.addEventListener('input', event => {
    solved = false;
    event.target.removeAttribute('aria-invalid');
    event.target.classList.remove('correct');
    feedback.textContent = '';
});

answer.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    if (event.repeat) return;
    if (solved) newProblem(true);
    else form.requestSubmit();
});

exercise.addEventListener('change', () => newProblem());
document.getElementById('next').addEventListener('click', () => newProblem(true));
document.addEventListener('keydown', event => {
    if (event.code !== 'Space' || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest('button, select, textarea, a, [contenteditable]')) return;
    event.preventDefault();
    if (!event.repeat) newProblem(true);
});

newProblem();
answer.querySelector('input').focus();
document.getElementById('mathjax').addEventListener('load', () => enableTeX().catch(console.warn));
if (window.MathJax.startup.promise) enableTeX().catch(console.warn);
