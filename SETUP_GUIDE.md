# Bell's Home Care Mobile - React Native Setup Guide

## 📱 Project Structure

Your React Native mobile app has been created with the following structure:

```
BellsHomeCareMobile/
├── android/                    # Android native code & build configuration
├── ios/                        # iOS native code & build configuration
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx    # Authentication & API management
│   ├── navigation/
│   │   └── RootNavigator.tsx  # Navigation setup (tabs, stacks)
│   └── screens/               # App screens (Login, Dashboard, Shifts, etc.)
├── App.tsx                     # Main app entry point
├── package.json               # Dependencies
└── tsconfig.json             # TypeScript config
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ (check with `node -v`)
- Xcode 15+ (for iOS)
- Android Studio (for Android)
- CocoaPods (installed during setup)

### 1. Install Dependencies

```bash
cd /Users/vikastiwari/Downloads/BellsHomeCareMobile
npm install
```

### 2. Run on iOS

**Option A: Simulator**
```bash
npm run ios
# or
react-native run-ios
```

**Option B: Device**
```bash
react-native run-ios --device "Your Device Name"
```

### 3. Run on Android

**Option A: Emulator** (start emulator first)
```bash
npm run android
# or
react-native run-android
```

**Option B: Device**
```bash
# Enable USB debugging on your Android device
adb devices
react-native run-android
```

### 4. Start Metro Bundler (if not auto-started)

```bash
npm start
# or
react-native start
```

## 📝 Features Included

### Authentication
- ✅ Login screen with email/password
- ✅ Registration for professionals and facilities
- ✅ Persistent authentication (AsyncStorage)
- ✅ Auto-login on app launch

### Screens
- **Dashboard**: Overview with stats and quick actions
- **Professionals**: Search and browse healthcare professionals by credential
- **Shifts**: Browse available shifts and openings
- **My Applications**: Track job applications and their status
- **Profile**: View and manage user profile

### Navigation
- Bottom tab navigation for easy access
- Authentication state-based navigation (shows login until authenticated)
- Smooth transitions between screens

## 🔧 Configuration

### API Endpoint
The mobile app resolves its development API URL in [src/config/api.ts](src/config/api.ts):

```typescript
const API_PORT = '3001';
```

Run the backend on port `3001`. On iOS simulator the app uses `http://localhost:3001`, on Android emulator it uses `http://10.0.2.2:3001`, and on physical devices it derives the host from Metro.

### Customization
- Colors: Primary color is `#0d2d52` (Navy)
- Modify styles in each screen file
- Add new screens in `src/screens/`

## 📱 Testing

### Create a new screen
1. Create a new file in `src/screens/YourScreen.tsx`
2. Add it to the tab navigator in [src/navigation/RootNavigator.tsx](src/navigation/RootNavigator.tsx)
3. Run `npm start` and reload the app

### Test on different devices
```bash
# iOS
react-native run-ios --simulator "iPhone 15"
react-native run-ios --simulator "iPhone 15 Pro Max"

# Android
react-native run-android --variant=debug
```

## 🐛 Debugging

### React Native Debugger
1. Install: https://github.com/jhen0409/react-native-debugger
2. Open the debugger
3. In your app: Press `Ctrl+M` (Android) or `Cmd+D` (iOS)
4. Select "Debug remotely"

### Console Logs
```bash
# iOS
npx react-native log-ios

# Android
adb logcat | grep ReactNativeJS
```

## 📦 Adding Dependencies

```bash
npm install @react-native-community/some-package
cd ios && pod install && cd ..
npm start -- --reset-cache
```

## ⚠️ Common Issues

### 1. CocoaPods Issues (iOS)
```bash
cd ios
rm -rf Pods
rm Podfile.lock
pod install
cd ..
npm start -- --reset-cache
```

### 2. Android Build Issues
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### 3. Metro Bundler Error
```bash
npm start -- --reset-cache
```

### 4. Port Already in Use
```bash
# Kill the process on port 8081
lsof -ti:8081 | xargs kill -9
npm start
```

## 🌐 API Integration

The app is configured to work with your backend API. Ensure your backend has these endpoints:

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `GET /api/stats` - Dashboard stats
- `GET /api/professionals` - List professionals
- `GET /api/shifts` - List available shifts
- `GET /api/my-applications` - User's job applications
- `GET /api/profile` - User profile details

## 📚 Documentation

- [React Native Docs](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)
- [React Native Community Hooks](https://github.com/react-native-community/hooks)

## 🎯 Next Steps

1. Update API endpoint in AuthContext
2. Test login/registration with your backend
3. Customize styles and branding
4. Add push notifications
5. Implement analytics
6. Build and deploy to App Store/Google Play

## 📞 Support

For issues or questions, refer to:
- React Native Documentation: https://reactnative.dev/docs
- Community Issues: https://github.com/facebook/react-native/issues

---

**Happy coding! 🚀**
