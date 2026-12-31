import { Pressable, StyleSheet, View } from "react-native";
import { space, touch } from "../lib/theme";
import { Icon, TextField } from "./ui";

export type Review = { rating: number; comment: string };
export const noReview: Review = { rating: 0, comment: "" };

type Props = { value: Review; onChange: (value: Review) => void };

export function ReviewFields({ value, onChange }: Props) {
  const { rating, comment } = value;
  return (
    <View style={styles.form}>
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Pressable
            key={star}
            accessibilityLabel={`${star} ${star === 1 ? "estrela" : "estrelas"}`}
            accessibilityRole="button"
            accessibilityState={{ selected: rating === star }}
            onPress={() => onChange({ ...value, rating: star })}
            style={styles.star}
          >
            <Icon
              name={star <= rating ? "star" : "starEmpty"}
              color={star <= rating ? "action" : "textMuted"}
              size={30}
            />
          </Pressable>
        ))}
      </View>
      <TextField
        label="Comentário (opcional)"
        maxLength={2000}
        multiline
        onChangeText={(text) => onChange({ ...value, comment: text })}
        value={comment}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: space.md },
  stars: { flexDirection: "row" },
  star: {
    width: touch,
    height: touch,
    alignItems: "center",
    justifyContent: "center",
  },
});
