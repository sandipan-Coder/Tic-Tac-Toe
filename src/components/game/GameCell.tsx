import React from "react";

interface GameCellProps {
  value: string | null;
  onClick: () => void;
  isWinningCell?: boolean;
}

const GameCell = ({
  value = null,
  onClick = () => {},
  isWinningCell = false,
}: GameCellProps) => {
  return (
    <button
      className={`w-full h-full border-2 border-border flex items-center justify-center text-2xl font-bold transition-all duration-200 bg-secondary/30 rounded-lg ${!value ? "hover:bg-primary/20 hover:border-primary cursor-pointer" : "cursor-not-allowed"} ${isWinningCell ? "bg-primary/30 border-primary shadow-lg" : ""}`}
      onClick={onClick}
      disabled={!!value}
      aria-label={value ? `Cell marked with ${value}` : "Empty cell"}
    >
      {value === "X" && <span className="text-primary drop-shadow-lg">X</span>}
      {value === "O" && <span className="text-red-400 drop-shadow-lg">O</span>}
    </button>
  );
};

export default GameCell;
