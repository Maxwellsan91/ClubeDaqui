import {
  ImageBackground,
  StyleSheet,
  View,
  type ViewProps,
} from "react-native";

// Photo of the Ribatejo with a dark fade, so light text stays readable.
export function PhotoBanner({ children, style, ...props }: ViewProps) {
  return (
    <ImageBackground
      {...props}
      accessible={false}
      source={require("../../assets/hero.jpg")}
      style={style}
    >
      <View pointerEvents="none" style={styles.fade} />
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fade: {
    ...StyleSheet.absoluteFill,
    experimental_backgroundImage:
      "linear-gradient(180deg, rgba(18,27,21,0.72) 0%, rgba(18,27,21,0.2) 35%, rgba(18,27,21,0.72) 65%, rgba(18,27,21,0.96) 100%)",
  },
});
