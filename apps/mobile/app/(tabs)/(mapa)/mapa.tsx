import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Button,
  Card,
  Icon,
  PlaceImage,
  Text,
  categoryIcon,
} from "../../../components/ui";
import { apiFetch } from "../../../lib/api";
import {
  distance,
  formatDistance,
  hasLocation,
  type Point,
} from "../../../lib/distance";
import { knownLocation, locate } from "../../../lib/location";
import { radius, space, touch, useStyles, useTheme } from "../../../lib/theme";
import type { Theme } from "../../../lib/theme";

type Place = {
  slug: string;
  name: string;
  category?: string;
  city: string;
  imageUrl?: string | null;
  latitude?: number | null;
  longitude?: number | null;
};

const almeirim = {
  latitude: 39.2028,
  longitude: -8.6281,
  latitudeDelta: 0.12,
  longitudeDelta: 0.12,
};

export default function MapTab() {
  const map = useRef<MapView>(null);
  const [mapReady, setMapReady] = useState(false);
  const [places, setPlaces] = useState<Place[]>();
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<string>();
  const [me, setMe] = useState<Point>();
  const [locating, setLocating] = useState(false);
  const insets = useSafeAreaInsets();
  const { colors, dark } = useTheme();
  const styles = useStyles(createStyles);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      const { data = [] } = await apiFetch<{ data?: Place[] }>(
        "/api/businesses",
      );
      setPlaces(data);
    } catch {
      setFailed(true);
    }
  }, []);
  useEffect(() => {
    void load();
    // Only ask for permission when the person taps the location button.
    void knownLocation().then(setMe);
  }, [load]);

  const located = useMemo(() => (places ?? []).filter(hasLocation), [places]);
  const place = located.find((item) => item.slug === selected);

  useEffect(() => {
    if (!mapReady || located.length === 0) return;
    map.current?.fitToCoordinates(located, {
      animated: false,
      edgePadding: { top: 120, right: 70, bottom: 200, left: 70 },
    });
  }, [mapReady, located]);

  async function showMe() {
    setLocating(true);
    const point = await locate();
    setLocating(false);
    if (!point) return;
    setMe(point);
    map.current?.animateToRegion({
      ...point,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });
  }

  return (
    <View style={styles.screen}>
      <MapView
        ref={map}
        // Apple Maps on iOS, which needs no key.
        provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
        style={StyleSheet.absoluteFill}
        initialRegion={almeirim}
        onMapReady={() => setMapReady(true)}
        onPress={({ nativeEvent }) => {
          if (nativeEvent.action !== "marker-press") setSelected(undefined);
        }}
        showsUserLocation={!!me}
        showsMyLocationButton={false}
        showsPointsOfInterests={false}
        toolbarEnabled={false}
        userInterfaceStyle={dark ? "dark" : "light"}
      >
        {located.map((item) => {
          const active = item.slug === selected;
          return (
            <Marker
              key={item.slug}
              coordinate={{
                latitude: item.latitude,
                longitude: item.longitude,
              }}
              onPress={() => setSelected(item.slug)}
              zIndex={active ? 1 : 0}
            >
              <View
                accessible
                accessibilityLabel={item.name}
                accessibilityRole="button"
                style={[styles.pin, active && styles.activePin]}
              >
                <Icon
                  name={categoryIcon(item.category)}
                  color={active ? "onAction" : "onInverse"}
                  size={18}
                />
              </View>
            </Marker>
          );
        })}
      </MapView>

      <View
        pointerEvents="none"
        style={[styles.top, { top: insets.top + space.sm }]}
      >
        {places && (
          <View style={styles.count}>
            <Text variant="label">
              {located.length} de {places.length} parceiros no mapa
            </Text>
          </View>
        )}
      </View>

      <View pointerEvents="box-none" style={styles.bottom}>
        <Pressable
          accessibilityLabel="Ver a minha localização"
          accessibilityRole="button"
          accessibilityState={{ busy: locating }}
          disabled={locating}
          onPress={() => void showMe()}
          style={({ pressed }) => [styles.locate, pressed && styles.pressed]}
        >
          {locating ? (
            <ActivityIndicator color={colors.accent} />
          ) : (
            <Icon name="directions" color="accent" />
          )}
        </Pressable>
        {place ? (
          <Card style={styles.card}>
            <View style={styles.row}>
              <PlaceImage key={place.slug} place={place} style={styles.photo} />
              <View style={styles.details}>
                <Text variant="subheading">{place.name}</Text>
                <Text variant="small" color="textMuted">
                  {[place.city, me && formatDistance(distance(me, place))]
                    .filter(Boolean)
                    .join(" · ")}
                </Text>
                {!place.imageUrl && (
                  <Text variant="small" color="textMuted">
                    Imagem ilustrativa
                  </Text>
                )}
              </View>
            </View>
            <Link
              href={{
                pathname: "/explorar/[slug]",
                params: { slug: place.slug },
              }}
              asChild
            >
              <Button title="Ver parceiro" />
            </Link>
          </Card>
        ) : failed ? (
          <Card style={styles.card}>
            <Text>Não foi possível carregar os parceiros.</Text>
            <Button
              title="Tentar novamente"
              variant="secondary"
              onPress={() => void load()}
            />
          </Card>
        ) : null}
      </View>
    </View>
  );
}

const createStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    top: { position: "absolute", left: space.xl, right: space.xl },
    count: {
      alignSelf: "flex-start",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.full,
      backgroundColor: colors.surface,
      paddingHorizontal: space.lg,
      paddingVertical: space.sm,
    },
    bottom: {
      position: "absolute",
      right: space.lg,
      bottom: space.xl,
      left: space.lg,
      gap: space.md,
    },
    locate: {
      width: touch,
      height: touch,
      alignSelf: "flex-end",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.full,
      backgroundColor: colors.surface,
    },
    pressed: { backgroundColor: colors.surfaceMuted },
    pin: {
      width: 40,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: colors.onInverse,
      borderRadius: radius.full,
      backgroundColor: colors.inverse,
    },
    activePin: { backgroundColor: colors.action },
    card: { gap: space.lg },
    row: { flexDirection: "row", alignItems: "center", gap: space.lg },
    photo: { width: 72, height: 72 },
    details: { flex: 1 },
  });
