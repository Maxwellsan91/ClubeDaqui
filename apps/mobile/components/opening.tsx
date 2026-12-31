import { useEffect, useRef, useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Image,
  StyleSheet,
} from "react-native";
import { finishOpening } from "../lib/opening";
import { radius, space, useTheme } from "../lib/theme";
import { PhotoBanner } from "./ui";

const visible = 2000;
const fadeOut = 350;
// The logo goes first, so it never sits on top of the next screen.
const logoFadeOut = 250;
// Start without the photo if it takes longer than this.
const photoWait = 500;

// Covers the app for a moment when it opens. The first screen loads its data
// underneath, so it is often ready by the time this fades.
export function Opening() {
  const { colors } = useTheme();
  const [photoReady, setPhotoReady] = useState(false);
  const [reduced, setReduced] = useState<boolean>();
  const [done, setDone] = useState(false);
  const enter = useRef(new Animated.Value(0)).current;
  const drift = useRef(new Animated.Value(0)).current;
  const leaveLogo = useRef(new Animated.Value(1)).current;
  const leave = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .catch(() => false)
      .then(setReduced);
    const timer = setTimeout(() => setPhotoReady(true), photoWait);
    return () => clearTimeout(timer);
  }, []);

  const ready = photoReady && reduced !== undefined;
  useEffect(() => {
    if (!ready) return;
    const animation = Animated.parallel([
      Animated.timing(enter, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(drift, {
        toValue: 1,
        duration: visible + fadeOut,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(leaveLogo, {
        toValue: 0,
        delay: visible - logoFadeOut,
        duration: logoFadeOut,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(leave, {
        toValue: 0,
        delay: visible,
        duration: fadeOut,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]);
    animation.start(({ finished }) => {
      if (!finished) return;
      setDone(true);
      finishOpening();
    });
    return () => animation.stop();
  }, [ready, enter, drift, leaveLogo, leave]);

  if (done) return null;

  // With reduced motion, things only fade.
  const move = (value: Animated.Value, from: number, to: number) =>
    reduced
      ? to
      : value.interpolate({ inputRange: [0, 1], outputRange: [from, to] });
  const photoOpacity = enter.interpolate({
    inputRange: [0, 0.6],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const logoOpacity = Animated.multiply(enter, leaveLogo);

  return (
    <Animated.View
      accessibilityViewIsModal
      style={[
        StyleSheet.absoluteFill,
        styles.screen,
        { backgroundColor: colors.splash, opacity: leave },
      ]}
    >
      <StatusBar style="light" />
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            opacity: photoOpacity,
            transform: [{ scale: move(drift, 1.12, 1) }],
          },
        ]}
      >
        <PhotoBanner
          onLoadEnd={() => setPhotoReady(true)}
          style={[StyleSheet.absoluteFill, styles.photo]}
        >
          <Animated.View style={[StyleSheet.absoluteFill, styles.shade]} />
        </PhotoBanner>
      </Animated.View>
      <Animated.View
        style={{
          opacity: logoOpacity,
          transform: [
            { translateY: move(enter, space.xl, 0) },
            { scale: move(enter, 0.86, 1) },
          ],
        }}
      >
        <Image
          accessibilityLabel="Clube Daqui"
          source={require("../assets/logo-dark.png")}
          style={styles.logo}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.line,
          {
            backgroundColor: colors.onInverseAccent,
            opacity: logoOpacity,
            transform: [{ scaleX: move(drift, 0, 1) }],
          },
        ]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: "center",
    justifyContent: "center",
    gap: space.xl,
    overflow: "hidden",
  },
  photo: { overflow: "hidden" },
  // The photo is lightest in the middle, where the logo sits.
  shade: { backgroundColor: "rgba(18,27,21,0.45)" },
  logo: { width: 258, height: 66 },
  line: { width: 96, height: 2, borderRadius: radius.full },
});
