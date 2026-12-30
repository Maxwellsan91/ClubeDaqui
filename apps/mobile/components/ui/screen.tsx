import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewProps,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { space, useTheme } from "../../lib/theme";
import { Button } from "./button";
import { LightStatusBar } from "./light-status-bar";
import { Logo } from "./logo";
import { PhotoBanner } from "./photo-banner";
import { Text } from "./text";

// Scrolling page that clears the notch and keeps fields above the keyboard. The
// menu below it already clears the bottom edge.
export function Screen({
  centered,
  contentContainerStyle,
  style,
  ...props
}: ScrollViewProps & { centered?: boolean }) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      {...props}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + space.lg },
        centered && styles.centered,
        contentContainerStyle,
      ]}
      style={[{ backgroundColor: colors.background }, style]}
    />
  );
}

// Shown for a moment while the app opens.
export function LoadingScreen() {
  const { colors } = useTheme();
  return (
    <PhotoBanner style={styles.loading}>
      <LightStatusBar />
      <Logo onPhoto />
      <ActivityIndicator color={colors.onInverseAccent} />
    </PhotoBanner>
  );
}

type MessageProps = {
  title: string;
  body: string;
  action?: { title: string; onPress: () => void };
};

// Empty, offline and not-found states.
export function Message({ title, body, action }: MessageProps) {
  return (
    <View style={styles.message}>
      <Text variant="heading" style={styles.center}>
        {title}
      </Text>
      <Text color="textMuted" style={styles.center}>
        {body}
      </Text>
      {action && (
        <View style={styles.action}>
          <Button {...action} variant="secondary" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingBottom: space.xl,
    paddingHorizontal: space.xl,
  },
  centered: { justifyContent: "center" },
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: space.xl,
  },
  message: { alignItems: "center", gap: space.sm, paddingVertical: space.xxl },
  center: { textAlign: "center" },
  action: { marginTop: space.lg },
});
