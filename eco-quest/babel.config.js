module.exports = function (api) {
  api.cache(true);
  const presets = ['babel-preset-expo', 'nativewind/babel'];
  const plugins = [];

  return {
    presets,
    plugins,
  };
};

