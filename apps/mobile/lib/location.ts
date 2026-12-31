import * as Location from "expo-location";
import { Alert, Linking } from "react-native";
import type { Point } from "./distance";

async function currentPoint(): Promise<Point> {
  const { coords } = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
  return { latitude: coords.latitude, longitude: coords.longitude };
}

// The location when it was already allowed, without asking for it.
export async function knownLocation() {
  try {
    const { granted } = await Location.getForegroundPermissionsAsync();
    return granted ? await currentPoint() : undefined;
  } catch {
    return undefined;
  }
}

// Asks for permission if needed, so only call it when the person asks for
// something near them. Explains the problem when there is no location to give.
export async function locate() {
  try {
    const { granted, canAskAgain } =
      await Location.requestForegroundPermissionsAsync();
    if (granted) return await currentPoint();
    if (!canAskAgain)
      Alert.alert(
        "Localização desativada",
        "Para ver os parceiros perto de si, permita a localização nas Definições.",
        [
          { text: "Agora não", style: "cancel" },
          {
            text: "Abrir Definições",
            onPress: () => void Linking.openSettings(),
          },
        ],
      );
  } catch {
    Alert.alert(
      "Não foi possível encontrar a sua localização",
      "Tente novamente dentro de momentos.",
    );
  }
  return undefined;
}
