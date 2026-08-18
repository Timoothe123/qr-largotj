const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  // If building for web and trying to import expo-sqlite, point to our fake file
  if (platform === 'web' && moduleName === 'expo-sqlite') {
    return {
      type: 'sourceFile',
      filePath: path.resolve(__dirname, 'sqlite-mock.js'),
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
