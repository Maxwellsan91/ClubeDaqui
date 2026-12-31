import { SignIn } from "../../../components/sign-in";
import { goBack } from "../../../components/ui";

// Opened from a partner page, so it returns there with the session active.
export default function LoginScreen() {
  return <SignIn onDone={() => goBack("/(tabs)/(inicio)/inicio")} />;
}
