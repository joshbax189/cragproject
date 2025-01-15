module.exports = function (api) {
  api.cache(true);
  return {
    plugins: [
      ["relay", { artifactDirectory: "./__generated__" }],
      // for WatermelonDB
      // note that babel-preset-expo claims to enable class decorators but does not seem to work
      ["@babel/plugin-proposal-decorators", { legacy: true }],
      ["@babel/plugin-proposal-class-properties", { loose: true }],
    ],
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
