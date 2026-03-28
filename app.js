// src/app.js

class FormulationGame {
    constructor() {
        // Game State
        this.score = 0;
        this.streak = 0;
        this.currentMode = null; 
        this.currentQuestion = null;
        this.questionPool = [...window.COMPUESTOS_DATA];
        
        // Session Data
        this.studentName = "";
        this.studentClass = "";
        this.sessionStartTime = null;
        this.timerInterval = null;
        this.actionLog = []; // { qType, question, answer, expected, correct }
        
        // DOM Elements
        this.els = {
            welcomeSection: document.getElementById('welcomeSection'),
            registrationForm: document.getElementById('registrationForm'),
            mainHeader: document.getElementById('mainHeader'),
            studentGreeting: document.getElementById('studentGreeting'),
            timerDisplay: document.getElementById('timerDisplay'),
            
            menuSection: document.getElementById('menuSection'),
            gameSection: document.getElementById('gameSection'),
            studySection: document.getElementById('studySection'),
            scoreDisplay: document.getElementById('scoreDisplay'),
            streakDisplay: document.getElementById('streakDisplay'),
            
            modeTitle: document.getElementById('gameModeTitle'),
            questionLabel: document.getElementById('questionTypeLabel'),
            questionDisplay: document.getElementById('questionDisplay'),
            answerInput: document.getElementById('answerInput'),
            submitBtn: document.getElementById('submitBtn'),
            nextBtn: document.getElementById('nextBtn'),
            feedbackBubble: document.getElementById('feedbackBubble'),
            formHelpers: document.getElementById('formulaHelpers'),
            solutionContainer: document.getElementById('solutionContainer'),
            solutionList: document.getElementById('solutionList'),
            studyTableBody: document.getElementById('studyTableBody'),

            // Report elements
            reportName: document.getElementById('reportName'),
            reportClass: document.getElementById('reportClass'),
            reportDate: document.getElementById('reportDate'),
            reportTime: document.getElementById('reportTime'),
            reportScore: document.getElementById('reportScore'),
            reportAccuracy: document.getElementById('reportAccuracy'),
            reportFeedbackText: document.getElementById('reportFeedbackText'),
            reportTableBody: document.getElementById('reportTableBody'),
        };
        
        this.initEventListeners();
        this.populateStudyTable();
    }

    initEventListeners() {
        this.els.submitBtn.addEventListener('click', () => this.checkAnswer());
        this.els.nextBtn.addEventListener('click', () => this.nextQuestion());
        
        this.els.answerInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (this.els.submitBtn.classList.contains('hidden')) {
                    this.nextQuestion();
                } else {
                    this.checkAnswer();
                }
            }
        });

        // Visually convert numbers to subscripts when in "nameToFormula" mode
        this.els.answerInput.addEventListener('input', (e) => {
            if (this.currentMode === 'nameToFormula') {
                const start = e.target.selectionStart;
                const oldVal = e.target.value;
                const newVal = this.convertToSubscripts(oldVal);
                if (oldVal !== newVal) {
                    e.target.value = newVal;
                    e.target.setSelectionRange(start, start);
                }
            }
        });
    }

    registerStudent(e) {
        e.preventDefault();
        const rawName = document.getElementById('studentName').value.trim();
        const rawClass = document.getElementById('studentClass').value.trim();
        
        if (!rawName || !rawClass) return;

        this.studentName = rawName;
        this.studentClass = rawClass;
        
        // Empezar sesión
        this.els.welcomeSection.classList.add('hidden');
        this.els.mainHeader.classList.remove('hidden');
        this.els.menuSection.classList.remove('hidden');
        this.els.studentGreeting.textContent = `¡Hola, Agente ${this.studentName}!`;

        this.sessionStartTime = new Date();
        this.startTimer();
    }

    startTimer() {
        this.timerInterval = setInterval(() => {
            const now = new Date();
            const diffSeconds = Math.floor((now - this.sessionStartTime) / 1000);
            
            const m = Math.floor(diffSeconds / 60).toString().padStart(2, '0');
            const s = (diffSeconds % 60).toString().padStart(2, '0');
            this.els.timerDisplay.textContent = `${m}:${s}`;
        }, 1000);
    }

    getFriendlyTime() {
        const now = new Date();
        const diffSeconds = Math.floor((now - this.sessionStartTime) / 1000);
        const m = Math.floor(diffSeconds / 60);
        const s = diffSeconds % 60;
        return `${m} min ${s} seg`;
    }

    convertToSubscripts(str) {
        const subscripts = {
            '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
            '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉'
        };
        return str.replace(/[0-9]/g, match => subscripts[match]);
    }

    convertToNormalDigits(str) {
        const normals = {
            '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
            '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9'
        };
        return str.replace(/[₀-₉]/g, match => normals[match]);
    }

    formatFormulaForDisplay(formula) {
        return this.convertToSubscripts(formula);
    }

    returnToMenu() {
        this.hideAllSections();
        this.els.menuSection.classList.remove('hidden');
    }

    hideAllSections() {
        this.els.welcomeSection.classList.add('hidden');
        this.els.menuSection.classList.add('hidden');
        this.els.gameSection.classList.add('hidden');
        this.els.studySection.classList.add('hidden');
    }

    showStudyMode() {
        this.hideAllSections();
        this.els.studySection.classList.remove('hidden');
    }

    populateStudyTable() {
        this.els.studyTableBody.innerHTML = '';
        window.COMPUESTOS_DATA.forEach(comp => {
            const tr = document.createElement('tr');
            const tdForm = document.createElement('td');
            tdForm.textContent = this.formatFormulaForDisplay(comp.formula);
            const tdName = document.createElement('td');
            const allNames = window.getAllValidAnswers(comp);
            tdName.innerHTML = allNames.map(n => `<span style="display:block; margin-bottom:4px;">• ${n}</span>`).join('');
            tr.appendChild(tdForm);
            tr.appendChild(tdName);
            this.els.studyTableBody.appendChild(tr);
        });
    }

    startGame(mode) {
        if (!this.studentName) return; // Forzar registro
        this.currentMode = mode;
        this.updateStats();
        
        this.questionPool = [...window.COMPUESTOS_DATA];
        this.shuffleArray(this.questionPool);

        this.hideAllSections();
        this.els.gameSection.classList.remove('hidden');
        
        if (mode === 'formulaToName') {
            this.els.modeTitle.textContent = '📝 Nomenclatura';
            this.els.questionLabel.textContent = 'fórmula (elige cualquiera de los nombres aceptados)';
            this.els.formHelpers.classList.add('hidden');
        } else {
            this.els.modeTitle.textContent = '🧪 Formulación';
            this.els.questionLabel.textContent = 'nombre';
            this.els.formHelpers.classList.remove('hidden');
        }

        this.nextQuestion();
    }

    nextQuestion() {
        if (this.questionPool.length === 0) {
            this.questionPool = [...window.COMPUESTOS_DATA];
            this.shuffleArray(this.questionPool);
        }

        this.currentQuestion = this.questionPool.pop();
        
        this.els.answerInput.value = '';
        this.els.answerInput.disabled = false;
        this.els.answerInput.classList.remove('shake');
        this.els.feedbackBubble.className = 'feedback-bubble hidden';
        this.els.solutionContainer.classList.add('hidden');
        this.els.submitBtn.classList.remove('hidden');
        this.els.nextBtn.classList.add('hidden');

        if (this.currentMode === 'formulaToName') {
            this.els.questionDisplay.textContent = this.formatFormulaForDisplay(this.currentQuestion.formula);
            this.els.answerInput.placeholder = "Ej: óxido de hierro (III)";
        } else {
            const names = window.getAllValidAnswers(this.currentQuestion);
            const displayName = names[Math.floor(Math.random() * names.length)];
            this.els.questionDisplay.textContent = displayName.charAt(0).toUpperCase() + displayName.slice(1);
            this.els.answerInput.placeholder = "Ej: Fe2O3";
        }

        setTimeout(() => this.els.answerInput.focus(), 100);
    }

    checkAnswer() {
        const userInputRaw = this.els.answerInput.value;
        if (!userInputRaw.trim()) return;

        let isCorrect = false;
        let expectedForLog = "";

        if (this.currentMode === 'formulaToName') {
            const normalizedInput = window.normalizeString(userInputRaw);
            const validAnswers = window.getAllValidAnswers(this.currentQuestion);
            isCorrect = validAnswers.includes(normalizedInput);
            expectedForLog = validAnswers[0]; // guardamos la principal para el reporte
        } else {
            let normalizedInput = this.convertToNormalDigits(userInputRaw).replace(/\s+/g, '').toLowerCase();
            let normalizedTarget = this.currentQuestion.formula.toLowerCase();
            isCorrect = (normalizedInput === normalizedTarget);
            expectedForLog = this.currentQuestion.formula;
        }

        // --- Agregar al Registro/Log ---
        this.actionLog.push({
            qType: this.currentMode,
            question: this.els.questionDisplay.textContent,
            answer: userInputRaw,
            expected: expectedForLog,
            correct: isCorrect
        });

        this.handleResult(isCorrect);
    }

    handleResult(isCorrect) {
        this.els.answerInput.disabled = true;
        this.els.submitBtn.classList.add('hidden');
        this.els.nextBtn.classList.remove('hidden');
        this.els.feedbackBubble.classList.remove('hidden');

        if (isCorrect) {
            this.els.feedbackBubble.textContent = "¡Correcto! 🎉";
            this.els.feedbackBubble.className = "feedback-bubble correct";
            
            this.streak++;
            const basePoints = 10;
            const streakBonus = Math.floor(this.streak / 3) * 5;
            this.score += (basePoints + streakBonus);
            this.updateStats();
            
            setTimeout(() => this.nextQuestion(), 1500);
        } else {
            this.els.feedbackBubble.textContent = "Fallaste ❌";
            this.els.feedbackBubble.className = "feedback-bubble incorrect";
            this.els.answerInput.classList.add('shake');
            
            this.streak = 0;
            this.updateStats();

            this.els.solutionContainer.classList.remove('hidden');
            this.els.solutionList.innerHTML = '';
            
            if (this.currentMode === 'formulaToName') {
                const validAnswers = window.getAllValidAnswers(this.currentQuestion);
                validAnswers.forEach(ans => {
                    const li = document.createElement('li');
                    li.textContent = ans.charAt(0).toUpperCase() + ans.slice(1);
                    this.els.solutionList.appendChild(li);
                });
            } else {
                const li = document.createElement('li');
                li.style.fontFamily = 'monospace';
                li.style.fontSize = '1.3rem';
                li.textContent = this.formatFormulaForDisplay(this.currentQuestion.formula);
                this.els.solutionList.appendChild(li);
            }
        }
    }

    updateStats() {
        this.animateValue(this.els.scoreDisplay, parseInt(this.els.scoreDisplay.textContent), this.score, 500);
        if (this.streak >= 3) {
            this.els.streakDisplay.innerHTML = `${this.streak} <span class="streak-glow">🔥</span>`;
        } else {
            this.els.streakDisplay.textContent = `${this.streak} 🔥`;
        }
    }

    animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // --- FINISH SESSION AND GENERATE PDF ---
    endSession() {
        if(this.actionLog.length === 0) {
            alert("Todavía no has respondido ninguna pregunta. ¡Intenta jugar un poco antes de salir!");
            return;
        }

        clearInterval(this.timerInterval);

        // Calculate Stats
        const totalAnswers = this.actionLog.length;
        const correctAnswers = this.actionLog.filter(log => log.correct).length;
        const accuracy = Math.round((correctAnswers / totalAnswers) * 100);

        // Populate header
        this.els.reportName.textContent = this.studentName;
        this.els.reportClass.textContent = this.studentClass;
        this.els.reportDate.textContent = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        this.els.reportTime.textContent = this.getFriendlyTime();
        this.els.reportScore.textContent = this.score;
        this.els.reportAccuracy.textContent = `${accuracy}% (${correctAnswers}/${totalAnswers})`;

        // Populate Table
        this.els.reportTableBody.innerHTML = '';
        this.actionLog.forEach((log, index) => {
            const tr = document.createElement('tr');
            if(log.correct) tr.className = 'correct-row';
            else tr.className = 'incorrect-row';

            const tdN = document.createElement('td'); tdN.textContent = index + 1;
            const tdQ = document.createElement('td'); tdQ.textContent = log.question;
            const tdA = document.createElement('td'); tdA.textContent = log.answer;
            const tdR = document.createElement('td'); tdR.textContent = log.correct ? "✅ Acierto" : "❌ Fallo";
            const tdE = document.createElement('td'); tdE.textContent = log.correct ? "-" : log.expected;

            tr.appendChild(tdN);
            tr.appendChild(tdQ);
            tr.appendChild(tdA);
            tr.appendChild(tdR);
            tr.appendChild(tdE);
            this.els.reportTableBody.appendChild(tr);
        });

        // Simple Feedback Logic based on accuracy
        let feedbackHTML = "";
        if (accuracy >= 90) {
            feedbackHTML += "<strong>¡Excelente trabajo!</strong> Tienes un dominio sobresaliente de las reglas de nomenclatura y formulación. Estás preparado/a para el examen.";
        } else if (accuracy >= 70) {
            feedbackHTML += "<strong>¡Buen nivel!</strong> Tienes una base sólida, aunque hay algunos pequeños despistes. Revisa la tabla inferior para ver dónde has fallado e intentar que no vuelva a ocurrir.";
        } else if (accuracy >= 40) {
            feedbackHTML += "<strong>Necesitas un poco más de práctica.</strong> Vas por buen camino, pero hay conceptos clave que estás cruzando. Recuerda cruzar las valencias y repasa los prefijos sistemáticos.";
        } else {
            feedbackHTML += "<strong>Es fundamental que repases la teoría.</strong> Te sugiero que revises primero la Lista de Compuestos en la app antes de jugar para asimilar los patrones fundamentales.";
        }
        this.els.reportFeedbackText.innerHTML = feedbackHTML;

        // Trigger native print. The CSS @media print will handle hiding the rest.
        window.print();

        // Optional: reload the page after printing to start a fresh user
        setTimeout(() => {
            if (confirm("El informe se ha preparado. ¿Cerrar sesión y reiniciar la app para otro Agente?")) {
                location.reload();
            }
        }, 1000);
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    window.app = new FormulationGame();
});
