import type { Configuration } from 'webpack';

export default async (config: Configuration): Promise<Configuration> => {
  config.ignoreWarnings = [
    {
      message: /Critical dependency: the request of a dependency is an expression/,
    },
  ];

  return config;
};