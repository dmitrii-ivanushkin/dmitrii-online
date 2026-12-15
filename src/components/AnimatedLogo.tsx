import { useEffect, useState } from "react";

export default function AnimatedLogo() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (i + 2 < symbols.length) {
        setI(i + 2);
      } else {
        setI(0);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [i]);

  return (
    <>
      <span className="font-symbols w-8 text-center text-yellow-600 dark:text-yellow-400">
        {symbols[i]}
      </span>
      <span className="font-pixel tracking-widest text-yellow-600 dark:text-yellow-400">
        Dmitrii Ivanushkin
      </span>
      <span className="font-symbols w-8 text-center text-yellow-600 dark:text-yellow-400">
        {symbols[symbols.length - i - 1]}
      </span>
    </>
  );
}

const symbols = [
  "!",
  '"',
  "#",
  "'",
  "(",
  ")",
  "*",
  "+",
  ",",
  "-",
  ".",
  "/",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  ":",
  ";",
  "<",
  "=",
  ">",
  "?",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "[",
  "\\",
  "]",
  "_",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "{",
  "}",
  "·",
  "–",
  "—",
  "•",
  "]",
];
