import { useEffect, useState } from "react";
import { symbols } from "../lib/symbols";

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
