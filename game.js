class PenaltyGame {
    constructor() {
        this.shots = 0;
        this.goals = 0;
        this.saves = 0;
        this.maxShots = 10;
        this.isAnimating = false;

        // DOM elements
        this.shotsEl = document.getElementById('shots');
        this.goalsEl = document.getElementById('goals');
        this.savesEl = document.getElementById('saves');
        this.messageEl = document.getElementById('message');
        this.ball = document.getElementById('ball');
        this.goalkeeper = document.getElementById('goalkeeper');
        this.leftBtn = document.getElementById('leftBtn');
        this.centerBtn = document.getElementById('centerBtn');
        this.rightBtn = document.getElementById('rightBtn');
        this.restartBtn = document.getElementById('restartBtn');

        this.initEventListeners();
    }

    initEventListeners() {
        this.leftBtn.addEventListener('click', () => this.shoot('left'));
        this.centerBtn.addEventListener('click', () => this.shoot('center'));
        this.rightBtn.addEventListener('click', () => this.shoot('right'));
        this.restartBtn.addEventListener('click', () => this.restart());
    }

    shoot(direction) {
        if (this.isAnimating || this.shots >= this.maxShots) return;

        this.isAnimating = true;
        this.disableButtons();
        this.shots++;
        this.updateScore();

        // Goalkeeper randomly chooses a direction
        const directions = ['left', 'center', 'right'];
        const goalkeeperDirection = directions[Math.floor(Math.random() * 3)];

        // Animate ball
        this.ball.classList.add(`shoot-${direction}`);
        
        // Animate goalkeeper
        setTimeout(() => {
            this.goalkeeper.classList.add(`jump-${goalkeeperDirection}`);
        }, 100);

        // Check result after animation
        setTimeout(() => {
            const isGoal = direction !== goalkeeperDirection;
            
            if (isGoal) {
                this.goals++;
                this.showGoalCelebration();
            } else {
                this.saves++;
                this.showSaveCelebration();
            }

            this.updateScore();

            // Reset animations
            setTimeout(() => {
                this.ball.classList.remove(`shoot-${direction}`);
                this.goalkeeper.classList.remove(`jump-${goalkeeperDirection}`);
                this.messageEl.textContent = '';
                this.messageEl.className = 'message';
                
                this.isAnimating = false;

                if (this.shots >= this.maxShots) {
                    this.endGame();
                } else {
                    this.enableButtons();
                }
            }, 1500);
        }, 700);
    }

    showMessage(text, className) {
        this.messageEl.textContent = text;
        this.messageEl.className = `message ${className}`;
    }

    showGoalCelebration() {
        const popup = document.createElement('div');
        popup.className = 'goal-popup';
        popup.textContent = '⚽';
        document.querySelector('.game-area').appendChild(popup);
        
        setTimeout(() => {
            popup.remove();
        }, 1200);
    }

    showSaveCelebration() {
        const popup = document.createElement('div');
        popup.className = 'goal-popup';
        popup.textContent = '🧤';
        document.querySelector('.game-area').appendChild(popup);
        
        setTimeout(() => {
            popup.remove();
        }, 1200);
    }

    updateScore() {
        this.shotsEl.textContent = this.shots;
        this.goalsEl.textContent = this.goals;
        this.savesEl.textContent = this.saves;
    }

    disableButtons() {
        this.leftBtn.disabled = true;
        this.centerBtn.disabled = true;
        this.rightBtn.disabled = true;
    }

    enableButtons() {
        this.leftBtn.disabled = false;
        this.centerBtn.disabled = false;
        this.rightBtn.disabled = false;
    }

    endGame() {
        const percentage = (this.goals / this.maxShots * 100).toFixed(0);
        let message = `Game Over! You scored ${this.goals} out of ${this.maxShots} shots (${percentage}%)`;
        
        if (this.goals >= 8) {
            message += ' 🏆 Amazing!';
        } else if (this.goals >= 6) {
            message += ' 👍 Great job!';
        } else if (this.goals >= 4) {
            message += ' 😊 Not bad!';
        } else {
            message += ' 💪 Keep practicing!';
        }

        message += '\n\nInvite your friends to beat your score!';

        this.showMessage(message, '');
        this.restartBtn.classList.remove('hidden');
        this.disableButtons();
    }

    restart() {
        this.shots = 0;
        this.goals = 0;
        this.saves = 0;
        this.updateScore();
        this.messageEl.textContent = '';
        this.messageEl.className = 'message';
        this.restartBtn.classList.add('hidden');
        this.enableButtons();
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PenaltyGame();
});
