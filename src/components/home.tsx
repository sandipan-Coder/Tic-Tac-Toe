import React, { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import GameBoard from "./game/GameBoard";
import GameStatus from "./game/GameStatus";

type Player = "X" | "O" | null;

interface Score {
  x: number;
  o: number;
  ties: number;
}

const Home = () => {
  const [currentPlayer, setCurrentPlayer] = useState<"X" | "O">("X");
  const [winner, setWinner] = useState<"X" | "O" | null>(null);
  const [isDraw, setIsDraw] = useState<boolean>(false);
  const [score, setScore] = useState<Score>({ x: 0, o: 0, ties: 0 });
  const gameBoardRef = useRef<{ resetGame: () => void }>(null);

  const handleGameEnd = (gameWinner: Player, boardState: Player[]) => {
    if (gameWinner) {
      setWinner(gameWinner);
      setScore((prevScore) => ({
        ...prevScore,
        [gameWinner.toLowerCase()]:
          prevScore[gameWinner.toLowerCase() as keyof Score] + 1,
      }));
    } else if (boardState.every((cell) => cell !== null)) {
      // It's a draw
      setIsDraw(true);
      setScore((prevScore) => ({
        ...prevScore,
        ties: prevScore.ties + 1,
      }));
    }
  };

  const handlePlayerChange = (player: Player) => {
    if (player) {
      setCurrentPlayer(player);
    }
  };

  const handleReset = () => {
    setWinner(null);
    setIsDraw(false);
    setCurrentPlayer("X");
    if (gameBoardRef.current) {
      gameBoardRef.current.resetGame();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-4xl mx-auto shadow-2xl shadow-blue-500/30 bg-card border-border">
        <CardHeader className="text-center bg-gradient-to-r from-blue-600 to-blue-800 rounded-t-lg">
          <CardTitle className="text-4xl font-bold text-white">
            Tic-Tac-Toe
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col lg:flex-row items-center justify-center gap-8 p-8 bg-card">
          {/* Game Status */}
          <GameStatus
            currentPlayer={currentPlayer}
            winner={winner}
            isDraw={isDraw}
            xScore={score.x}
            oScore={score.o}
            tiesScore={score.ties}
            onReset={handleReset}
          />

          {/* Game Board */}
          <GameBoard
            ref={gameBoardRef}
            onGameEnd={handleGameEnd}
            onPlayerChange={handlePlayerChange}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;
