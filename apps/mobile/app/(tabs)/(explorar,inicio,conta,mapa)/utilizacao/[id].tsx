import { useCallback, useEffect, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { Alert, StyleSheet, View } from "react-native";
import { noReview, ReviewFields } from "../../../../components/review-fields";
import {
  noAmounts,
  readAmounts,
  SavingsFields,
} from "../../../../components/savings-fields";
import { SignIn } from "../../../../components/sign-in";
import {
  Button,
  Card,
  Icon,
  LoadingScreen,
  Message,
  Screen,
  Skeleton,
  Text,
  goBack,
} from "../../../../components/ui";
import { apiFetch } from "../../../../lib/api";
import { useAuth } from "../../../../lib/auth";
import { euros, shortDate } from "../../../../lib/format";
import type { Redemption } from "../../../../lib/savings";
import { radius, space } from "../../../../lib/theme";
import { saveSavings, sendReview } from "../../../../lib/visit";

const home = "/(tabs)/(inicio)/inicio";

// What a member fills in after the partner confirms the code. Also opens from
// the notification, so it only asks for what is still missing.
export default function VisitFeedbackScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!session) return <SignIn />;
  return <Feedback key={id} id={id} />;
}

function Feedback({ id }: { id: string }) {
  // Null when the visit does not exist.
  const [visit, setVisit] = useState<Redemption | null>();
  const [failed, setFailed] = useState(false);
  const [amounts, setAmounts] = useState(noAmounts);
  const [review, setReview] = useState(noReview);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      const { data } = await apiFetch<{ data: Redemption[] }>(
        "/api/me/redemptions",
      );
      setVisit(data.find((item) => item.id === id) ?? null);
    } catch {
      setFailed(true);
    }
  }, [id]);
  useEffect(() => {
    void load();
  }, [load]);

  if (failed)
    return (
      <Screen centered>
        <Message
          title="Sem ligação"
          body="Não foi possível carregar a sua visita."
          action={{ title: "Tentar novamente", onPress: () => void load() }}
        />
      </Screen>
    );
  if (visit === undefined)
    return (
      <Screen contentContainerStyle={styles.content}>
        <Skeleton style={styles.header} />
        <Skeleton style={styles.form} />
      </Screen>
    );
  if (visit === null)
    return (
      <Screen centered>
        <Message
          title="Visita não encontrada"
          body="Veja as suas visitas em Utilizações e poupanças."
          action={{ title: "Voltar", onPress: () => goBack(home) }}
        />
      </Screen>
    );

  const saved = visit.financial?.discountAmount;
  if (done || (visit.financial && visit.hasReview))
    return (
      <Screen centered>
        <Message
          title={done ? "Obrigado!" : "Visita registada"}
          body={[
            saved !== undefined &&
              `Poupou ${euros(saved)} em ${visit.businessName}.`,
            review.rating > 0 &&
              "A sua avaliação fica visível depois de ser aprovada.",
          ]
            .filter(Boolean)
            .join(" ")}
          action={{ title: "Concluir", onPress: () => goBack(home) }}
        />
      </Screen>
    );

  async function submit(current: Redemption) {
    const values = current.financial ? undefined : readAmounts(amounts);
    if (values?.error !== undefined) {
      Alert.alert("Valores inválidos", values.error);
      return;
    }
    if (!current.hasReview && review.rating === 0) {
      Alert.alert("Falta a avaliação", "Escolha de 1 a 5 estrelas.");
      return;
    }
    setSaving(true);
    try {
      if (values) {
        await saveSavings(id, values.total, values.discount);
        // If the review fails, trying again does not ask for the amounts.
        setVisit({
          ...current,
          financial: { discountAmount: values.discount },
        });
      }
      if (!current.hasReview)
        await sendReview(id, review.rating, review.comment);
      setDone(true);
    } catch {
      Alert.alert(
        "Não foi possível guardar",
        "Verifique a ligação e tente novamente.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.confirmed}>
        <Icon name="check" color="action" size={28} />
        <Text variant="title" style={styles.grow}>
          Benefício confirmado
        </Text>
      </View>
      <View>
        <Text variant="subheading">{visit.businessName}</Text>
        <Text variant="small" color="textMuted">
          {visit.benefitTitle} · {shortDate(visit.redeemedAt)}
        </Text>
      </View>
      {saved === undefined ? (
        <Card style={styles.card}>
          <Text variant="heading">Quanto poupou?</Text>
          <SavingsFields value={amounts} onChange={setAmounts} />
        </Card>
      ) : (
        <Text>Poupou {euros(saved)} nesta visita.</Text>
      )}
      {!visit.hasReview && (
        <Card style={styles.card}>
          <View>
            <Text variant="heading">Como foi a visita?</Text>
            <Text variant="small" color="textMuted">
              Escolha de 1 a 5 estrelas. A sua opinião ajuda outros membros.
            </Text>
          </View>
          <ReviewFields value={review} onChange={setReview} />
        </Card>
      )}
      <View style={styles.actions}>
        <Button
          title="Enviar"
          loading={saving}
          onPress={() => void submit(visit)}
        />
        <Button
          title="Agora não"
          variant="plain"
          disabled={saving}
          onPress={() => goBack(home)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.lg },
  confirmed: { flexDirection: "row", alignItems: "center", gap: space.md },
  grow: { flex: 1 },
  card: { gap: space.lg },
  actions: { gap: space.xs },
  header: { height: 90, borderRadius: radius.md },
  form: { height: 260, borderRadius: radius.md },
});
