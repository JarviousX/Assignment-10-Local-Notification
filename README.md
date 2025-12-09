# Assignment 10: Local Notification Implementation

A React Native mobile application featuring a cyber night city theme with animated neon borders and **local notifications**. This project demonstrates the implementation of local notifications in a React Native app, including permission handling, notification scheduling, and platform-specific configurations.

## Project Background

This project stems from **Assignment 4: UI to mimic grid layout**, which featured a cyber-themed app shortcuts interface with grid and rows layout modes. For Assignment 10, the mobile app has been revised to include local notification functionality.

### Assignment Requirements

This assignment involves revising any of the mobile apps developed in either **Week 3** or **Week 4** lectures to include local notifications. This particular app was originally developed in **Week 3** lectures. The implementation follows the concepts and patterns demonstrated in **Week 8** lecture videos:

- **User notification lecture** - Understanding notification concepts and best practices
- **Handling Notifications Code demonstration** - Practical implementation examples

The app has been enhanced with a comprehensive local notification system while maintaining all the original UI features from Assignment 4.

## Features

- Grid and Rows layout modes for app shortcuts
- Animated rotating gradient borders (neon blue to purple)
- Dark cyberpunk theme with neon accents
- Smooth color transitions and glowing effects
- **Local notifications** - Welcome notification on app launch and notifications when viewing app details

## Running the App

```bash
# Install dependencies
npm install

# For iOS, install CocoaPods dependencies
cd ios && pod install && cd ..

# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## Local Notifications Implementation

The app includes a comprehensive local notification system:

- **NotificationService** (`src/services/NotificationService.ts`): Centralized service for managing notifications
- **Automatic welcome notification**: Scheduled 3 seconds after app launch
- **Navigation notifications**: Triggered when opening app details
- **Platform support**: Works on both Android and iOS
- **Permission handling**: Automatically requests notification permissions

### Notification Features

1. **Welcome Notification**: A scheduled notification appears 3 seconds after the app launches
2. **Detail Screen Notification**: When you tap an app shortcut, a notification is immediately shown
3. **Android Channel**: Configured with high importance and vibration
4. **iOS Support**: Full iOS notification support with permission requests

## Project Structure

- `App.tsx` - Main app component with navigation and notification initialization
- `src/screens/` - Screen components (HomeScreen, DetailScreen)
- `src/components/` - Reusable components (GridLayout, RowsLayout, RotatingGradientBorder)
- `src/services/` - Services (NotificationService for local notifications)
- `src/hooks/` - Custom React hooks (useNotifications)
- `src/data/` - App data and configuration

