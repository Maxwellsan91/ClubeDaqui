import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { View } from "react-native";
import { useTheme, type Theme } from "../../lib/theme";

const names = {
  back: { ios: "chevron.left", android: "arrow_back" },
  forward: { ios: "chevron.right", android: "chevron_right" },
  up: { ios: "chevron.up", android: "expand_less" },
  down: { ios: "chevron.down", android: "expand_more" },
  bell: { ios: "bell.fill", android: "notifications" },
  check: { ios: "checkmark.circle.fill", android: "check_circle" },
  clock: { ios: "clock", android: "schedule" },
  calendar: { ios: "calendar", android: "calendar_month" },
  repeat: { ios: "arrow.triangle.2.circlepath", android: "autorenew" },
  directions: { ios: "location.fill", android: "directions" },
  phone: { ios: "phone.fill", android: "call" },
  photos: { ios: "camera.fill", android: "photo_camera" },
  website: { ios: "globe", android: "language" },
  stamp: { ios: "checkmark.seal.fill", android: "verified" },
  stampEmpty: { ios: "seal", android: "radio_button_unchecked" },
  heart: { ios: "heart.fill", android: "favorite" },
  heartEmpty: { ios: "heart", android: "favorite_border" },
  show: { ios: "eye", android: "visibility" },
  hide: { ios: "eye.slash", android: "visibility_off" },
  lock: { ios: "lock.fill", android: "lock" },
  person: { ios: "person.fill", android: "person" },
  star: { ios: "star.fill", android: "star" },
  starEmpty: { ios: "star", android: "star_border" },
  offer: { ios: "tag.fill", android: "sell" },
  Comer: { ios: "fork.knife", android: "restaurant" },
  Dormir: { ios: "bed.double.fill", android: "bed" },
  Lazer: { ios: "leaf.fill", android: "park" },
} satisfies Record<string, SymbolViewProps["name"]>;

export type IconName = keyof typeof names;

export function categoryIcon(category?: string): IconName {
  return category === "Dormir" || category === "Lazer" ? category : "Comer";
}

type Props = { name: IconName; color?: keyof Theme["colors"]; size?: number };

export function Icon({ name, color = "text", size = 20 }: Props) {
  const { colors } = useTheme();
  // Decorative: screen readers would announce the symbol's English name.
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <SymbolView name={names[name]} size={size} tintColor={colors[color]} />
    </View>
  );
}
