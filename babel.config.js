module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    [
      require.resolve('babel-plugin-module-resolver'),
      {
        root: ['./src'],
        alias: {
          '@': './src',
          __storage: './storage.config.ts',
          __node: './node_modules',
          __mocks: './__tests__/__mocks__',
          __tests: './__tests__',
        },
      },
    ],
    'react-native-worklets/plugin',
  ],
};
