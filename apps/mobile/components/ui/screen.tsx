import {
  ActivityIndicator,
  RefreshControl,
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
// menu below it already clears the bottom edge. With onRefresh, pulling the page
// down reloads it.
export function Screen({
  centered,
  refreshing = false,
  onRefresh,
  contentContainerStyle,
  style,
  ...props
}: ScrollViewProps & {
  centered?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      refreshControl={
        onRefresh && (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.refresh}
            // Without this the spinner hides behind the notch.
            progressViewOffset={insets.top}
          />
        )
      }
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
