import {
  ImageBackground,
  StyleSheet,
  View,
  type ImageProps,
  type ViewProps,
} from "react-native";

// Photo of the Ribatejo with a dark fade, so light text stays readable.
export function PhotoBanner({
  children,
  style,
  ...props
}: ViewProps & Pick<ImageProps, "onLoadEnd">) {
  return (
    <ImageBackground
      {...props}
      accessible={false}
      source={require("../../assets/hero.jpg")}
      style={[styles.banner, style]}
    >
      <View pointerEvents="none" style={styles.fade} />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  // Keeps the text readable until the photo is ready.
  banner: { backgroundColor: "#121b15" },
  fade: {
    ...StyleSheet.absoluteFill,
    experimental_backgroundImage:
      "linear-gradient(180deg, rgba(18,27,21,0.72) 0%, rgba(18,27,21,0.2) 35%, rgba(18,27,21,0.72) 65%, rgba(18,27,21,0.96) 100%)",
  },
});
