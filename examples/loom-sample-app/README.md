# Loom sample app

A React Native app set up for Loom exactly as [Getting started](../../website/docs/start/getting-started.md) describes, with Yarn. Its one screen shows the renderer it runs on, so a run checks the whole setup path.

It was made with:

```sh
npx @react-native-community/cli@latest init LoomSample --pm yarn
yarn add react-native-loom
npx loom setup
```

Here `react-native-loom` comes from `packages/react-native-loom` in this repository.

## Run

```sh
yarn install
yarn android
```

For iOS:

```sh
yarn pods
yarn ios
```

The screen reads `Running on Loom`, with `loom` as the renderer and the JS renderer. `yarn doctor` checks the setup.

After changing `packages/react-native-loom`, run `yarn install --force` to copy it again, then restart Metro with `yarn start --reset-cache`.
