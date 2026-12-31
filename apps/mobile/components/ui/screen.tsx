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

// Shown for a moment while the app opens. No images here: React Native reuses
// their views, and one that finishes loading after this screen is gone can show
// up stretched in place of the next screen's photo.
export function LoadingScreen() {
  const { colors } = useTheme();
  return (
    <View style={[styles.loading, { backgroundColor: colors.splash }]}>
      <LightStatusBar />
      <ActivityIndicator color={colors.onInverseAccent} />
    </View>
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
  },
  message: { alignItems: "center", gap: space.sm, paddingVertical: space.xxl },
  center: { textAlign: "center" },
  action: { marginTop: space.lg },
});
