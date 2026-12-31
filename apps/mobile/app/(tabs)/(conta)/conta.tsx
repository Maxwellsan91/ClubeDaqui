import { useCallback, useState } from "react";
import { router, useFocusEffect, type Href } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { SignIn } from "../../../components/sign-in";
import { MemberCardSkeleton } from "../../../components/skeletons";
import {
  Button,
  Card,
  Icon,
  Logo,
  Message,
  Screen,
  Text,
  type IconName,
} from "../../../components/ui";
import { apiFetch } from "../../../lib/api";
import { useAuth } from "../../../lib/auth";
import { euros, shortDate } from "../../../lib/format";
import { membership, type Summary } from "../../../lib/membership";
import { space, touch, useStyles, type Theme } from "../../../lib/theme";

type Data = { summary: Summary; saved: number };

const links: { title: string; icon: IconName; href: Href }[] = [
  { title: "A minha adesão", icon: "calendar", href: "/adesao" },
  { title: "Utilizações e poupanças", icon: "offer", href: "/poupancas" },
  { title: "Dados pessoais", icon: "person", href: "/dados" },
  { title: "Alterar palavra-passe", icon: "lock", href: "/palavra-passe" },
];

export default function AccountTab() {
  const { session } = useAuth();
  if (!session) return <SignIn />;
  return <Account />;
}

function Account() {
  const { session, signOut } = useAuth();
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
  // Reload on every visit, so changes made on other screens show up here.
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  return (
    <Screen
      contentContainerStyle={styles.content}
      refreshing={refreshing}
      onRefresh={() => {
        setRefreshing(true);
        void load();
      }}
    >
      <View>
        <Text variant="title">A sua conta</Text>
        <Text color="textMuted">{session?.user.email}</Text>
        {failed && data && (
          <Text variant="small" color="accent">
            Não foi possível atualizar. Puxe para baixo para tentar novamente.
          </Text>
        )}
      </View>
      {data ? (
        <MemberCard {...data} />
      ) : !failed ? (
        <MemberCardSkeleton />
      ) : (
        <Message
          title="Sem ligação"
          body="Não foi possível carregar a sua adesão."
          action={{ title: "Tentar novamente", onPress: () => void load() }}
        />
      )}
      <Card style={styles.menu}>
        {links.map(({ title, icon, href }, index) => (
          <Pressable
            key={title}
            accessibilityRole="button"
            onPress={() => router.push(href)}
            style={({ pressed }) => [
              styles.row,
              index > 0 && styles.divided,
              pressed && styles.pressed,
            ]}
          >
            <Icon name={icon} color="accent" />
            <Text style={styles.grow}>{title}</Text>
            <Icon name="forward" color="textMuted" size={14} />
          </Pressable>
        ))}
      </Card>
      <Button
        title="Terminar sessão"
        variant="secondary"
        onPress={() => void signOut()}
      />
    </Screen>
  );
}

function MemberCard({ summary, saved }: Data) {
  const styles = useStyles(createStyles);
  const { validUntil, usedBenefits } = summary;
  const { active, daysLeft } = membership(summary);
  return (
    <Card tone="inverse" style={styles.card}>
      <Logo onPhoto />
      <View>
        <Text variant="heading" color="onInverse">
          {summary.fullName?.trim() || "Membro do Clube"}
        </Text>
        <Text variant="small" color="onInverseMuted">
          {!active
            ? "Sem adesão ativa"
            : validUntil
              ? `Adesão ativa até ${shortDate(validUntil)}`
              : "Adesão ativa"}
        </Text>
      </View>
      <View style={styles.figures}>
        <Figure label="Poupado" value={euros(saved)} />
        <Figure
          label={usedBenefits === 1 ? "Benefício usado" : "Benefícios usados"}
          value={String(usedBenefits)}
        />
        {active && daysLeft !== undefined && (
          <Figure
            label={daysLeft === 1 ? "Dia restante" : "Dias restantes"}
            value={String(daysLeft)}
          />
        )}
      </View>
    </Card>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  const styles = useStyles(createStyles);
  return (
    <View accessible style={styles.grow}>
      <Text variant="heading" color="onInverse">
        {value}
      </Text>
      <Text variant="small" color="onInverseMuted">
        {label}
      </Text>
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    content: { gap: space.xl },
    card: { gap: space.xl, padding: space.xl },
    figures: { flexDirection: "row", gap: space.md },
    grow: { flex: 1 },
    menu: { paddingVertical: 0 },
    row: {
      minHeight: touch + space.md,
      flexDirection: "row",
      alignItems: "center",
      gap: space.md,
    },
    divided: { borderTopWidth: 1, borderTopColor: colors.border },
    pressed: { opacity: 0.75 },
  });
