import { StyleSheet } from "react-native";
import { euros } from "../lib/format";
import { useGrow } from "../lib/use-grow";
import { SavingsChart } from "./savings-chart";
import { Text } from "./ui";

type Props = {
  saved: number;
  // Pass what the membership costs to compare the savings with it.
  price?: number;
};

// The amount counts up while the chart fills.
export function SavingsFigure({ saved, price = 0 }: Props) {
  const grow = useGrow();
  return (
    <>
      <Text
        variant="figure"
        color="onInverse"
        accessibilityLabel={euros(saved)}
        style={styles.figure}
      >
        {euros(grow < 1 ? Math.round(saved * grow) : saved)}
      </Text>
      {price > 0 && <SavingsChart saved={saved} price={price} grow={grow} />}
    </>
  );
}

const styles = StyleSheet.create({
  // Keeps the digits still while they change.
  figure: { fontVariant: ["tabular-nums"] },
});
