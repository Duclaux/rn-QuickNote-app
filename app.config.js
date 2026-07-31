const IS_DEV = process.env.APP_VARIANT === "development";
const IS_PREVIEW = process.env.APP_VARIANT === "preview";

const getUniqueIdentifier = () => {
  if (IS_DEV) {
    return "com.duc_bot.QuickNoteapp.dev";
  }

  if (IS_PREVIEW) {
    return "com.duc_bot.QuickNoteapp.preview";
  }

  return "com.duc_bot.QuickNoteapp";
};

const getAppName = () => {
  if (IS_DEV) {
    return "QuickNote-app (Dev)";
  }

  if (IS_PREVIEW) {
    return "QuickNote-app (Preview)";
  }

  return "QuickNote-app: App note tracker";
};

export default ({ config }) => ({
  ...config,
  name: getAppName(),
  ios: {
    ...config.ios,
    bundleIdentifier: getUniqueIdentifier(),
  },
  android: {
    ...config.android,
    package: getUniqueIdentifier(),
  },
});
