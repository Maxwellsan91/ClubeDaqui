import { useCallback, useState } from "react";
import { router, useFocusEffect, useSegments } from "expo-router";
import { RefreshControl, StyleSheet, View } from "react-native";
import { SavingsFigure } from "../../../components/savings-figure";
import { SignIn } from "../../../components/sign-in";
import { MemberCardSkeleton } from "../../../components/skeletons";
import {
  BackButton,
  Button,
  Card,
  Icon,
  LoadingScreen,
  Logo,
  Message,
  ProgressBar,
  Screen,
  Text,
  type IconName,
} from "../../../components/ui";
import { apiFetch } from "../../../lib/api";
import { useAuth } from "../../../lib/auth";
import { euros } from "../../../lib/format";
import {
  membership,
  membershipPrice,
  type Summary,
} from "../../../lib/membership";
import { useGrow } from "../../../lib/use-grow";
import { space, useStyles, useTheme, type Theme } from "../../../lib/theme";

type Data = { summary: Summary; saved: number };

export default function MembershipScreen() {
  const { session, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (!session) return <SignIn />;
  return <Membership />;
}

function Membership() {
  const inAccount = useSegments().some((segment) => segment === "(conta)");
  const { colors } = useTheme();
  const styles = useStyles(createStyles);
  const [data, setData] = useState<Data>();
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const [summary, savings] = await Promise.all([
        apiFetch<{ data: Summary }>("/api/me/summary"),
        apiFetch<{ data: { totalSavings: number } }>("/api/me/savings"),
      ]);
      setData({ summary: summary.data, saved: savings.data.totalSavings });
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setRefreshing(false);
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  return (
    <Screen
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          tintColor={colors.accent}
          onRefresh={() => {
            setRefreshing(true);
            void load();
          }}
        />
      }
    >
      <View>
        <BackButton
          fallback={
            inAccount ? "/(tabs)/(conta)/conta" : "/(tabs)/(inicio)/inicio"
          }
        />
        <Text variant="title">A sua adesão</Text>
        {failed && data && (
          <Text variant="small" color="accent">
            Não foi possível atualizar. Puxe para baixo para tentar novamente.
          </Text>
        )}
      </View>
      {data ? (
        <Details {...data} />
      ) : failed ? (
        <Message
          title="Sem ligação"
          body="Não foi possível carregar a sua adesão."
          action={{
            title: "Tentar novamente",
            onPress: () => {
              setFailed(false);
              void load();
            },
          }}
        />
      ) : (
        <MemberCardSkeleton />
      )}
    </Screen>
  );
}

function Details({ summary, saved }: Data) {
  const styles = useStyles(createStyles);
  const { active, daysLeft } = membership(summary);
  const { availableBenefits, usedBenefits, validUntil } = summary;
  const price = summary.subscriptionPrice ?? membershipPrice;
  const until =
    validUntil &&
    new Date(validUntil).toLocaleDateString("pt-PT", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  const missing = price - saved;

  return (
    <>
      <Card tone="inverse" style={styles.card}>
        <View style={styles.cardHeader}>
          <Logo onPhoto />
          <View style={styles.status}>
            <Icon
              name={active ? "check" : "clock"}
              color={active ? "onInverseAccent" : "onInverseMuted"}
              size={16}
            />
            <Text
              variant="label"
              color={active ? "onInverseAccent" : "onInverseMuted"}
            >
              {active ? "Ativa" : "Sem adesão ativa"}
            </Text>
          </View>
        </View>
        <View>
          <Text variant="heading" color="onInverse">
            {summary.fullName?.trim() || "Membro do Clube"}
          </Text>
          {until && (
            <Text color="onInverseMuted">
              {active ? "Válida até" : "Terminou a"} {until}
            </Text>
          )}
        </View>
        {active && daysLeft !== undefined && <TimeLeft days={daysLeft} />}
      </Card>

      {active ? (
        <View style={styles.section}>
          <Text variant="heading">Já compensou?</Text>
          <Card tone="inverse" style={styles.savings}>
            <Text variant="label" color="onInverseAccent">
              Poupança acumulada
            </Text>
            <SavingsFigure saved={saved} price={price} />
          </Card>
          <Text color="textMuted">
            {missing > 0
              ? `Faltam ${euros(missing)} para recuperar o valor da adesão.`
              : missing < 0
                ? `Já recuperou a adesão e poupou mais ${euros(-missing)}.`
                : "Já recuperou o valor da adesão."}
          </Text>
        </View>
      ) : (
        <View style={styles.section}>
          <Text variant="heading">Adesão anual</Text>
          <Text>
            Custa {euros(membershipPrice)}, num pagamento único, e dá-lhe acesso
            aos benefícios dos parceiros durante 12 meses.
          </Text>
          <Text color="textMuted">
            A adesão faz-se no site do Clube Daqui, com esta mesma conta.
          </Text>
        </View>
      )}

      <View style={styles.section}>
        <Text variant="heading">O que inclui</Text>
        <Card style={styles.list}>
          <Row
            icon="offer"
            title={
              availableBenefits === 1
                ? "1 benefício em parceiros locais"
                : `${availableBenefits} benefícios em parceiros locais`
            }
            detail={
              active
                ? usedBenefits === 1
                  ? "Já usou 1 vez nesta adesão"
                  : `Já usou ${usedBenefits} vezes nesta adesão`
                : undefined
            }
          />
          <Row
            divided
            icon="calendar"
            title="12 meses de acesso"
            detail="A contar do dia da adesão"
          />
          <Row
            divided
            icon="repeat"
            title="Sem renovação automática"
            detail="Só paga outra vez se quiser voltar a aderir"
          />
        </Card>
      </View>
      <Button
        title="Ver benefícios"
        onPress={() => router.navigate("/(tabs)/(explorar)/explorar")}
      />
    </>
  );
}

function TimeLeft({ days }: { days: number }) {
  const styles = useStyles(createStyles);
  const grow = useGrow();
  const text = days === 1 ? "Falta 1 dia" : `Faltam ${days} dias`;
  return (
    <View style={styles.time}>
      <ProgressBar
        label={`${text} de adesão`}
        onDark
        value={days / 365}
        grow={grow}
      />
      <Text variant="small" color="onInverseMuted">
        {text}
      </Text>
    </View>
  );
}

type RowProps = {
  icon: IconName;
  title: string;
  detail?: string;
  divided?: boolean;
};

function Row({ icon, title, detail, divided = false }: RowProps) {
  const styles = useStyles(createStyles);
  return (
    <View accessible style={[styles.row, divided && styles.divided]}>
      <Icon name={icon} color="accent" />
      <View style={styles.grow}>
        <Text variant="subheading">{title}</Text>
        {detail && (
          <Text variant="small" color="textMuted">
            {detail}
          </Text>
        )}
      </View>
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    content: { gap: space.xl },
    card: { gap: space.xl },
    cardHeader: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space.sm,
    },
    status: { flexDirection: "row", alignItems: "center", gap: space.xs },
    time: { gap: space.sm },
    section: { gap: space.md },
    savings: { gap: space.xs, padding: space.lg },
    list: { paddingVertical: 0 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: space.md,
      paddingVertical: space.md,
    },
    divided: { borderTopWidth: 1, borderTopColor: colors.border },
    grow: { flex: 1 },
  });
