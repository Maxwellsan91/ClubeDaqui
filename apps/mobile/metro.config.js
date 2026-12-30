const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, "../..");
const config = getDefaultConfig(projectRoot);

config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(workspaceRoot, "node_modules"),
];

// The workspace root holds other versions of these packages (web React and an
// older Expo SDK). Always resolve them from the mobile app so the JavaScript
// matches the native build. expo-modules-core is nested inside expo.
const singletons = /^(react|react-native|expo|expo-modules-core)(\/|$)/;
const appOrigin = path.join(projectRoot, "package.json");
const expoOrigin = require.resolve("expo/package.json", {
  paths: [projectRoot],
});

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const match = singletons.exec(moduleName);
  if (!match) return context.resolveRequest(context, moduleName, platform);
  return context.resolveRequest(
    {
      ...context,
      originModulePath:
        match[1] === "expo-modules-core" ? expoOrigin : appOrigin,
    },
    moduleName,
    platform,
  );
};

module.exports = config;
