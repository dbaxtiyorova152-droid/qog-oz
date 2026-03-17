(function() {
 
  const wrapper = document.getElementById('gameWrapper');
  const toggleCheckbox = document.getElementById('dayNightToggle');
  const playerScoreSpan = document.getElementById('playerScore');
  const botScoreSpan = document.getElementById('botScore');
  const rockBtn = document.getElementById('rock');
  const paperBtn = document.getElementById('paper');
  const scissorsBtn = document.getElementById('scissors');
  const restartBtn = document.getElementById('restartBtn');
  const spinner = document.getElementById('spinner');
  const resultContent = document.getElementById('resultContent');
  const playerChoiceIcon = document.getElementById('playerChoiceIcon').querySelector('i');
  const computerChoiceIcon = document.getElementById('computerChoiceIcon').querySelector('i');
  const winnerMessage = document.getElementById('winnerMessage');

  const choiceButtons = [rockBtn, paperBtn, scissorsBtn];

  let playerScore = 0;
  let computerScore = 0;
  let timeoutId = null;

  const iconMap = {
    rock: 'fa-hand-back-fist',
    paper: 'fa-hand-paper',
    scissors: 'fa-hand-scissors'
  };

  
  const starsSmall = document.querySelector('.stars-small');
  const starsMedium = document.querySelector('.stars-medium');
  const starsLarge = document.querySelector('.stars-large');

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    starsSmall.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
    starsMedium.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
    starsLarge.style.transform = `translate(${x * 80}px, ${y * 80}px)`;
  });

  
  function updateScoreUI() {
    playerScoreSpan.textContent = playerScore;
    botScoreSpan.textContent = computerScore;
  }

  function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3)];
  }

  function determineWinner(player, computer) {
    if (player === computer) return 'draw';
    if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      return 'player';
    } else {
      return 'computer';
    }
  }

  function displayResult(playerChoice, computerChoice, winner) {
    playerChoiceIcon.className = `fas ${iconMap[playerChoice]}`;
    computerChoiceIcon.className = `fas ${iconMap[computerChoice]}`;

    let message = '';
    if (winner === 'player') {
      message = '⭐ СЕН ЮТДИНГ! ⭐';
    } else if (winner === 'computer') {
      message = '🌑 БОТ ЮТДИ... 🌑';
    } else {
      message = '🤝 ДУРАНГ 🤝';
    }
    winnerMessage.textContent = message;
  }

  function showSpinner() {
    spinner.classList.remove('hidden');
    resultContent.classList.add('hidden');
  }

  function hideSpinner() {
    spinner.classList.add('hidden');
    resultContent.classList.remove('hidden');
  }

  function setButtonsDisabled(disabled) {
    choiceButtons.forEach(btn => btn.disabled = disabled);
  }

  
  function checkForTenWins() {
    if (playerScore >= 10) {
     
      winnerMessage.textContent = '🎉 URAAA SEN YUTDING! 🎉';
       
      playerScore = 0;
      computerScore = 0;
      updateScoreUI();
      
      playerChoiceIcon.className = 'fas fa-hand-back-fist';
      computerChoiceIcon.className = 'fas fa-hand-back-fist';
     
      setTimeout(() => {
        winnerMessage.textContent = 'БОШЛАШ УЧУН ТАНЛА';
      }, 2000);
    } else if (computerScore >= 10) {
      
      winnerMessage.textContent = '🤖 BOT YUTDI! 🤖';
      playerScore = 0;
      computerScore = 0;
      updateScoreUI();
      playerChoiceIcon.className = 'fas fa-hand-back-fist';
      computerChoiceIcon.className = 'fas fa-hand-back-fist';
      setTimeout(() => {
        winnerMessage.textContent = 'БОШЛАШ УЧУН ТАНЛА';
      }, 2000);
    }
  }

  function playRound(playerChoice) {
    if (timeoutId) return;

    setButtonsDisabled(true);
    showSpinner();

    timeoutId = setTimeout(() => {
      const computerChoice = getComputerChoice();
      const winner = determineWinner(playerChoice, computerChoice);

      if (winner === 'player') {
        playerScore += 1;
      } else if (winner === 'computer') {
        computerScore += 1;
      }
      updateScoreUI();

      displayResult(playerChoice, computerChoice, winner);
      hideSpinner();
      setButtonsDisabled(false);

      
      checkForTenWins();

      timeoutId = null;
    }, 500);
  }

  function resetGame() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    playerScore = 0;
    computerScore = 0;
    updateScoreUI();
    playerChoiceIcon.className = 'fas fa-hand-back-fist';
    computerChoiceIcon.className = 'fas fa-hand-back-fist';
    winnerMessage.textContent = 'БОШЛАШ УЧУН ТАНЛА';
    hideSpinner();
    setButtonsDisabled(false);
  }

  
  rockBtn.addEventListener('click', () => playRound('rock'));
  paperBtn.addEventListener('click', () => playRound('paper'));
  scissorsBtn.addEventListener('click', () => playRound('scissors'));

  restartBtn.addEventListener('click', resetGame);

  toggleCheckbox.addEventListener('change', (e) => {
    wrapper.classList.toggle('light-theme', e.target.checked);
  });

  resetGame();
})();