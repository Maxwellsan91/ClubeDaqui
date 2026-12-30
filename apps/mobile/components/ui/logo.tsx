import { Image } from "react-native";
import { useTheme } from "../../lib/theme";

const onDark = require("../../assets/logo-dark.png");
const onLight = require("../../assets/logo-light.png");

// The logo follows the appearance, unless it sits on a dark photo.
export function Logo({ onPhoto = false }: { onPhoto?: boolean }) {
  const { dark } = useTheme();
  const light = !dark && !onPhoto;
  return (
    <Image
      accessibilityLabel="Clube Daqui"
      source={light ? onLight : onDark}
      style={{ height: 40, width: light ? 145 : 156 }}
    />
  );
}
