import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { radius, space, touch, useTheme } from "../lib/theme";
import {
  BackButton,
  Card,
  LightStatusBar,
  Logo,
  PhotoBanner,
  Screen,
  Skeleton,
  Text,
} from "./ui";

// The outline of each screen, shown while its data loads. What is already
// known, such as titles and the back button, is there from the start.

function Loading({ children }: { children: ReactNode }) {
  return (
    <View accessible accessibilityLabel="A carregar" style={styles.group}>
      {children}
    </View>
  );
}

function repeat(count: number, item: (index: number) => ReactNode) {
  return Array.from({ length: count }, (_, index) => item(index));
}

export function HomeSkeleton() {
  const insets = useSafeAreaInsets();
  return (
    <Screen scrollEnabled={false} contentContainerStyle={styles.bleedTop}>
      <LightStatusBar />
      <Loading>
        <View>
          <PhotoBanner
            style={[styles.homeBanner, { paddingTop: insets.top + space.md }]}
          >
            <Logo onPhoto />
            <View style={styles.lines}>
              <Skeleton onDark width="60%" height={32} />
              <Skeleton onDark width="75%" />
            </View>
          </PhotoBanner>
          <Card tone="inverse" style={styles.homeCard}>
            <Skeleton onDark width="45%" />
            <Skeleton onDark width="35%" height={38} />
            <Skeleton onDark height={8} style={styles.bar} />
            <Skeleton onDark width="80%" />
          </Card>
        </View>
        <Skeleton width="45%" height={28} />
        <View style={styles.row}>
          {repeat(4, (index) => (
            <Skeleton
              key={index}
              width={72}
              height={touch}
              round={radius.full}
            />
          ))}
        </View>
        {repeat(2, (row) => (
          <View key={row} style={styles.row}>
            {repeat(3, (index) => (
              <View key={index} style={[styles.grow, styles.lines]}>
                <Skeleton height={84} />
                <Skeleton width="90%" />
                <Skeleton width="65%" />
              </View>
            ))}
          </View>
        ))}
      </Loading>
    </Screen>
  );
}

export function SavingsSkeleton({
  fallback,
}: {
  fallback: "/(tabs)/(conta)/conta" | "/(tabs)/(inicio)/inicio";
}) {
  return (
    <Screen scrollEnabled={false} contentContainerStyle={styles.content}>
      <View>
        <BackButton fallback={fallback} />
        <Text variant="title">Poupanças</Text>
      </View>
      <Loading>
        <Card tone="inverse" style={styles.lines}>
          <Skeleton onDark width="40%" />
          <Skeleton onDark width="35%" height={38} />
          <Skeleton onDark width="55%" />
        </Card>
        <Skeleton width="50%" height={28} />
        {repeat(3, (index) => (
          <View key={index} style={styles.lines}>
            <Skeleton width="35%" />
            <Skeleton height={8} />
          </View>
        ))}
        <Skeleton width="55%" height={28} />
        <Skeleton height={120} round={radius.md} />
      </Loading>
    </Screen>
  );
}

export function PlacesSkeleton() {
  return (
    <View style={styles.list}>
      <Loading>
        {repeat(7, (index) => (
          <View key={index} style={styles.place}>
            <Skeleton width={72} height={72} />
            <View style={[styles.grow, styles.lines]}>
              <Skeleton width="70%" height={18} />
              <Skeleton width="50%" />
              <Skeleton width="60%" />
            </View>
          </View>
        ))}
      </Loading>
    </View>
  );
}

export function PartnerSkeleton() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Screen scrollEnabled={false} contentContainerStyle={styles.bleedTop}>
      <LightStatusBar />
      <View
        style={[
          styles.partnerBanner,
          {
            paddingTop: insets.top + space.sm,
            backgroundColor: colors.inverse,
          },
        ]}
      >
        <BackButton fallback="/(tabs)/(explorar)/explorar" onPhoto />
        <View style={styles.lines}>
          <Skeleton onDark width="65%" height={32} />
          <Skeleton onDark width="50%" />
        </View>
      </View>
      <Loading>
        <Skeleton width="85%" />
        <View style={styles.row}>
          {repeat(3, (index) => (
            <View key={index} style={styles.grow}>
              <Skeleton height={72} round={radius.md} />
            </View>
          ))}
        </View>
        <Card tone="inverse" style={styles.lines}>
          <Skeleton onDark width="45%" />
          <Skeleton onDark height={32} />
          <Skeleton onDark width="70%" height={32} />
          <Skeleton onDark width="60%" />
        </Card>
        <Skeleton height={140} round={radius.md} />
      </Loading>
    </Screen>
  );
}

export function MemberCardSkeleton() {
  return (
    <Loading>
      <Card tone="inverse" style={styles.group}>
        <Logo onPhoto />
        <View style={styles.lines}>
          <Skeleton onDark width="55%" height={26} />
          <Skeleton onDark width="70%" />
        </View>
        <View style={styles.row}>
          {repeat(3, (index) => (
            <View key={index} style={[styles.grow, styles.lines]}>
              <Skeleton onDark width="60%" height={26} />
              <Skeleton onDark width="90%" />
            </View>
          ))}
        </View>
      </Card>
    </Loading>
  );
}

export function FormSkeleton() {
  return (
    <Loading>
      {repeat(2, (index) => (
        <View key={index} style={styles.lines}>
          <Skeleton width="25%" />
          <Skeleton height={touch} />
        </View>
      ))}
      {repeat(2, (index) => (
        <View key={index} style={styles.lines}>
          <Skeleton width="20%" />
          <Skeleton width="60%" />
        </View>
      ))}
    </Loading>
  );
}

const styles = StyleSheet.create({
  content: { gap: space.xl },
  bleedTop: { gap: space.xl, paddingTop: 0 },
  group: { gap: space.xl },
  lines: { gap: space.sm },
  row: { flexDirection: "row", gap: space.md },
  grow: { flex: 1 },
  homeBanner: {
    height: 290,
    justifyContent: "space-between",
    marginHorizontal: -space.xl,
    paddingHorizontal: space.xl,
    paddingBottom: 56 + space.lg,
  },
  homeCard: { gap: space.sm, marginTop: -56, padding: space.lg },
  bar: { marginTop: space.xl },
  list: { paddingHorizontal: space.xl, paddingTop: space.xl },
  place: { flexDirection: "row", alignItems: "center", gap: space.lg },
  partnerBanner: {
    minHeight: 280,
    justifyContent: "space-between",
    marginHorizontal: -space.xl,
    paddingHorizontal: space.xl,
    paddingBottom: space.xl,
  },
});
