module.exports = {
  testRunner: 'jest',
  apps: {
    'ios.debug': {
      type: 'ios.app',
      binaryPath: 'ios/DerivedData/Build/Products/Debug-iphonesimulator/JSMarathon.app',
      build: 'xcodebuild -workspace ios/JSMarathon.xcworkspace -scheme JSMarathon -configuration Debug -sdk iphonesimulator -derivedDataPath ios/DerivedData',
    },
    'ios.release': {
      type: 'ios.app',
      binaryPath: 'ios/DerivedData/Build/Products/Release-iphonesimulator/JSMarathon.app',
      build: 'xcodebuild -workspace ios/JSMarathon.xcworkspace -scheme JSMarathon -configuration Release -sdk iphonesimulator -derivedDataPath ios/DerivedData',
    },
    'android.debug': {
      type: 'android.apk',
      binaryPath: 'android/app/build/outputs/apk/debug/app-debug.apk',
      build: 'cd android && gradlew.bat assembleDebug assembleAndroidTest -DtestBuildType=debug && cd ..',
      reversePorts: [8081],
    },
    'android.release': {
      type: 'android.apk',
      binaryPath: 'android/app/build/outputs/apk/release/app-release.apk',
      build: 'cd android && gradlew.bat assembleRelease assembleAndroidTest -DtestBuildType=release && cd ..',
    },
  },
  devices: {
    simulator: {
      type: 'ios.simulator',
      device: {
        type: 'iPhone 12',
      },
    },
    attached: {
      type: 'android.attached',
      device: {
        adbName: '.*',
      },
    },
    emulator: {
      type: 'android.emulator',
      device: {
        avdName: 'Pixel_API_29',
      },
    },
  },
  configurations: {
    'ios.sim.debug': {
      device: 'simulator',
      app: 'ios.debug',
    },
    'ios.sim.release': {
      device: 'simulator',
      app: 'ios.release',
    },
    'android.att.debug': {
      device: 'attached',
      app: 'android.debug',
    },
    'android.att.release': {
      device: 'attached',
      app: 'android.release',
    },
    'android.emu.debug': {
      device: 'emulator',
      app: 'android.debug',
    },
    'android.emu.release': {
      device: 'emulator',
      app: 'android.release',
    },
  },
};
