import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

interface GameStatusProps {
  currentPlayer: "X" | "O";
  winner: "X" | "O" | null;
  isDraw: boolean;
  xScore: number;
  oScore: number;
  tiesScore: number;
  onReset: () => void;
}

const GameStatus = ({
  currentPlayer = "X",
  winner = null,
  isDraw = false,
  xScore = 0,
  oScore = 0,
  tiesScore = 0,
  onReset = () => {},
}: GameStatusProps) => {
  return (
    <Card className="w-full max-w-md bg-card border-border">
      <CardContent className="pt-6">
        <div className="flex flex-col items-center space-y-6">
          {/* Game Status Message */}
          <div className="text-center mb-2">
            {winner ? (
              <h2 className="text-2xl font-bold text-primary">
                Player {winner} Wins!
              </h2>
            ) : isDraw ? (
              <h2 className="text-2xl font-bold text-yellow-400">Game Draw!</h2>
            ) : (
              <h2 className="text-xl font-medium text-foreground">
                Player{" "}
                <span className="font-bold text-primary">{currentPlayer}</span>
                's Turn
              </h2>
            )}
          </div>

          {/* Scoreboard */}
          <div className="grid grid-cols-3 gap-4 w-full">
            <div className="text-center bg-secondary/20 rounded-lg p-3 border border-border">
              <Badge
                variant="outline"
                className="mb-2 text-sm px-2 py-1 border-primary text-primary bg-primary/10"
              >
                Player X
              </Badge>
              <p className="text-2xl font-bold text-foreground">{xScore}</p>
              <p className="text-xs text-muted-foreground">Wins</p>
            </div>
            <div className="text-center bg-secondary/20 rounded-lg p-3 border border-border">
              <Badge
                variant="outline"
                className="mb-2 text-sm px-2 py-1 border-yellow-400 text-yellow-400 bg-yellow-400/10"
              >
                Draws
              </Badge>
              <p className="text-2xl font-bold text-foreground">{tiesScore}</p>
              <p className="text-xs text-muted-foreground">Games</p>
            </div>
            <div className="text-center bg-secondary/20 rounded-lg p-3 border border-border">
              <Badge
                variant="outline"
                className="mb-2 text-sm px-2 py-1 border-red-400 text-red-400 bg-red-400/10"
              >
                Player O
              </Badge>
              <p className="text-2xl font-bold text-foreground">{oScore}</p>
              <p className="text-xs text-muted-foreground">Wins</p>
            </div>
          </div>

          {/* Reset Button */}
          <Button
            onClick={onReset}
            variant="outline"
            className="mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            New Game
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default GameStatus;
