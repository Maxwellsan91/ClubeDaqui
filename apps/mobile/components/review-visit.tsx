import { useState } from "react";
import { Alert, Pressable, StyleSheet, View } from "react-native";
import { ApiError, apiFetch } from "../lib/api";
import { space, touch } from "../lib/theme";
import { Button, Icon, TextField } from "./ui";

type Props = { redemptionId: string; onSaved: () => void };

export function ReviewVisit({ redemptionId, onSaved }: Props) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await apiFetch(`/api/me/redemptions/${redemptionId}/review`, {
        method: "POST",
        body: JSON.stringify({ rating, comment: comment.trim() || undefined }),
      });
      Alert.alert(
        "Obrigado pela avaliação",
        "Fica visível na ficha do parceiro depois de ser aprovada.",
      );
      onSaved();
    } catch (error) {
      // 409 means this visit was already reviewed, so just refresh.
      if (error instanceof ApiError && error.status === 409) onSaved();
      else
        Alert.alert(
          "Não foi possível enviar",
          "Verifique a ligação e tente novamente.",
        );
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.form}>
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Pressable
            key={star}
            accessibilityLabel={`${star} ${star === 1 ? "estrela" : "estrelas"}`}
            accessibilityRole="button"
            accessibilityState={{ selected: rating === star }}
            onPress={() => setRating(star)}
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
        onChangeText={setComment}
        value={comment}
      />
      <Button
        title="Enviar avaliação"
        disabled={rating === 0}
        loading={saving}
        onPress={() => void save()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: space.md, paddingBottom: space.lg },
  stars: { flexDirection: "row" },
  star: {
    width: touch,
    height: touch,
    alignItems: "center",
    justifyContent: "center",
  },
});
