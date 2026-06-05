import type { Configuration } from 'webpack';

export default async (config: Configuration): Promise<Configuration> => {
  // ✅ Fix protobufjs dynamic require issue
  config.resolve = {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias || {}),
      protobufjs: require.resolve('protobufjs/minimal'),
    },
  };

  // ✅ Strong warning suppression (function form works better in Rspack/Webpack)
  config.ignoreWarnings = [
    (warning) => {
      return (
        typeof warning.message === 'string' &&
        (warning.message.includes('@protobufjs/inquire') ||
         warning.message.includes('Critical dependency'))
      );
    },
  ];

  return config;
};