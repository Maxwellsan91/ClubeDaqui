import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { AccessibilityInfo } from "react-native";
import { opened } from "./opening";

const duration = 1100;

// Goes from 0 to 1, slowing down at the end, each time the screen is opened.
export function useGrow() {
  const [grow, setGrow] = useState(0);
  useFocusEffect(
    useCallback(() => {
      let frame: number | undefined;
      let stopped = false;
      setGrow(0);
      function run() {
        const start = performance.now();
        const step = () => {
          const time = Math.min((performance.now() - start) / duration, 1);
          setGrow(1 - (1 - time) ** 3);
          if (time < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      }
      AccessibilityInfo.isReduceMotionEnabled()
        .catch(() => false)
        .then(async (reduced) => {
          await opened;
          if (stopped) return;
          if (reduced) setGrow(1);
          else run();
        });
      return () => {
        stopped = true;
        if (frame !== undefined) cancelAnimationFrame(frame);
      };
    }, []),
  );
  return grow;
}
