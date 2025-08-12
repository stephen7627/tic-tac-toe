// Game state variables
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// Get DOM elements
const cells = document.querySelectorAll('.cell');
const messageElement = document.getElementById('message');
const resetButton = document.getElementById('resetBtn');

// Winning combinations (indices of cells that form a line)
const winningCombinations = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6]  // Diagonal top-right to bottom-left
];

// Initialize the game
function initializeGame() {
    // Add click event listeners to all cells
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
    });
    
    // Add click event listener to reset button
    resetButton.addEventListener('click', resetGame);
    
    // Update the message display
    updateMessage(`Player ${currentPlayer}'s Turn`);
}

// Handle cell click events
function handleCellClick(index) {
    // Check if the cell is already taken or game is not active
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }
    
    // Make the move
    makeMove(index);
    
    // Check for winner or draw
    checkGameStatus();
}

// Make a move on the board
function makeMove(index) {
    // Update the game board array
    gameBoard[index] = currentPlayer;
    
    // Update the visual cell
    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.classList.add('taken');
    
    // Switch to the other player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    
    // Update message for next player's turn
    if (gameActive) {
        updateMessage(`Player ${currentPlayer}'s Turn`);
    }
}

// Check if there's a winner or draw
function checkGameStatus() {
    let winner = null;
    let winningCells = [];
    
    // Check all winning combinations
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        
        // If all three cells in a combination have the same non-empty value
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            winner = gameBoard[a];
            winningCells = combination;
            break;
        }
    }
    
    // Handle winner
    if (winner) {
        handleWin(winner, winningCells);
        return;
    }
    
    // Check for draw (all cells filled, no winner)
    if (!gameBoard.includes('')) {
        handleDraw();
        return;
    }
}

// Handle win scenario
function handleWin(winner, winningCells) {
    gameActive = false;
    
    // Highlight winning cells
    winningCells.forEach(index => {
        cells[index].classList.add('winning');
    });
    
    // Update message
    updateMessage(`Player ${winner} Wins!`, 'winner');
}

// Handle draw scenario
function handleDraw() {
    gameActive = false;
    updateMessage("It's a Draw!", 'draw');
}

// Update the message display
function updateMessage(message, className = '') {
    messageElement.textContent = message;
    
    // Remove previous message classes
    messageElement.classList.remove('winner', 'draw');
    
    // Add new class if provided
    if (className) {
        messageElement.classList.add(className);
    }
}

// Reset the game to initial state
function resetGame() {
    // Reset game state
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    
    // Reset all cells
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'taken', 'winning');
    });
    
    // Reset message
    updateMessage(`Player ${currentPlayer}'s Turn`);
}

// Start the game when the page loads
document.addEventListener('DOMContentLoaded', initializeGame);
