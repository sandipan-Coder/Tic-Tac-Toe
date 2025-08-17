import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from "react";
import GameCell from "./GameCell";

type Player = "X" | "O" | null;
type BoardState = Player[];

interface GameBoardProps {
  onGameEnd?: (winner: Player, boardState: BoardState) => void;
  onPlayerChange?: (player: Player) => void;
}

export interface GameBoardRef {
  resetGame: () => void;
}

const GameBoard = forwardRef<GameBoardRef, GameBoardProps>(
  ({ onGameEnd = () => {}, onPlayerChange = () => {} }, ref) => {
    const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
    const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
    const [gameOver, setGameOver] = useState<boolean>(false);
    const [winningCells, setWinningCells] = useState<number[]>([]);

    // Winning combinations: rows, columns, diagonals
    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // columns
      [0, 4, 8],
      [2, 4, 6], // diagonals
    ];

    // Check for winner and return winning combination
    const checkWinner = (
      boardState: BoardState,
    ): { winner: Player; winningCombo: number[] } => {
      for (const combo of winningCombinations) {
        const [a, b, c] = combo;
        if (
          boardState[a] &&
          boardState[a] === boardState[b] &&
          boardState[a] === boardState[c]
        ) {
          return { winner: boardState[a], winningCombo: combo };
        }
      }
      return { winner: null, winningCombo: [] };
    };

    // Handle cell click
    const handleCellClick = (index: number) => {
      if (board[index] || gameOver) return;

      const newBoard = [...board];
      newBoard[index] = currentPlayer;
      setBoard(newBoard);

      const { winner, winningCombo } = checkWinner(newBoard);

      if (winner) {
        setGameOver(true);
        setWinningCells(winningCombo);
        onGameEnd(winner, newBoard);
      } else if (newBoard.every((cell) => cell !== null)) {
        // It's a draw
        setGameOver(true);
        onGameEnd(null, newBoard);
      } else {
        const nextPlayer = currentPlayer === "X" ? "O" : "X";
        setCurrentPlayer(nextPlayer);
        onPlayerChange(nextPlayer);
      }
    };

    // Reset the game
    const resetGame = () => {
      setBoard(Array(9).fill(null));
      setCurrentPlayer("X");
      setGameOver(false);
      setWinningCells([]);
      onPlayerChange("X");
    };

    // Expose resetGame method to parent component
    useImperativeHandle(ref, () => ({
      resetGame,
    }));

    // Notify parent component about initial player
    useEffect(() => {
      onPlayerChange(currentPlayer);
    }, []);

    return (
      <div className="flex flex-col items-center bg-card p-6 rounded-xl shadow-lg border border-border">
        <div className="grid grid-cols-3 gap-3 w-80 h-80">
          {board.map((cell, index) => (
            <GameCell
              key={index}
              value={cell}
              onClick={() => handleCellClick(index)}
              isWinningCell={winningCells.includes(index)}
            />
          ))}
        </div>
      </div>
    );
  },
);

GameBoard.displayName = "GameBoard";

export default GameBoard;
