import PushNotification from 'react-native-push-notification';
import {Platform, PermissionsAndroid} from 'react-native';

/**
 * NotificationService
 * This is where I handle all the local notification stuff - setting up channels,
 * asking for permissions, and actually showing notifications.
 * Works on both Android and iOS, though they handle things a bit differently.
 */
class NotificationService {
  /**
   * Initializes the notification service
   * I call this once when the app starts, before trying to show any notifications.
   * 
   * What it does:
   * 1. Creates a notification channel for Android (needed for Android 8.0+)
   * 2. Configures the PushNotification library with the right settings
   * 3. Sets up handlers so notifications work when the app is open or closed
   * 
   * Important: On Android, I have to create the channel BEFORE configuring,
   * otherwise notifications just won't work. Learned that the hard way!
   */
  static initialize() {
    // First thing: create the notification channel for Android
    // Android 8.0+ requires this, and it has to be done before configuring
    // If I don't do this first, notifications won't show up at all
    if (Platform.OS === 'android') {
      PushNotification.createChannel(
        {
          channelId: 'app-shortcuts-channel', // Just a unique ID for this channel
          channelName: 'App Shortcuts Notifications', // What users see in settings
          channelDescription: 'Notifications for app shortcuts and updates', // Description in settings
          playSound: true, // Make it play a sound
          soundName: 'default', // Use the default system sound
          importance: 4, // High importance - this makes it show as a heads-up notification
          vibrate: true, // Make the phone vibrate
        },
        (created) => {
          // This callback tells me if the channel was just created or already existed
          console.log(`Notification channel created: ${created}`);
        },
      );
    }

    // Now configure the PushNotification library
    // This sets up how notifications work throughout the app
    PushNotification.configure({
      // This gets called when a notification comes in while the app is open
      // On Android, notifications show automatically, but I can handle them here too
      onNotification: function (notification) {
        console.log('Notification received:', notification);
        // Android shows notifications automatically, iOS might need extra handling
        // But the library usually handles it, so I'm good here
        if (Platform.OS === 'ios') {
          // iOS handles foreground notifications automatically
          // Could add more processing here if needed later
        }
      },

      // Only request permissions on iOS here (Android I handle separately)
      requestPermissions: Platform.OS === 'ios',

      // These are the permission settings for Android
      // Note: These are kind of legacy, actual permissions are handled via PermissionsAndroid now
      permissions: {
        alert: true, // Let notifications show alerts
        badge: true, // Allow badge updates on app icon
        sound: true, // Allow sounds
      },

      // On iOS, show the notification if the app was opened from one
      popInitialNotification: true,

      // Use the channel ID I created above
      // All my notifications need to use this channel
      channelId: 'app-shortcuts-channel',
    });
  }

  /**
   * Requests notification permissions from the user
   * This is where I ask the user if they're cool with getting notifications.
   * 
   * How it works on different platforms:
   * - iOS: The library handles it for me, pretty straightforward
   * - Android 13+: I have to show a system dialog asking for permission
   * - Android < 13: Permissions are automatically granted, so I don't need to ask
   * 
   * @returns Promise that resolves to true if they said yes, false if they said no
   */
  static async requestPermissions(): Promise<boolean> {
    return new Promise(async (resolve) => {
      if (Platform.OS === 'ios') {
        // iOS is easy - the library handles the permission request
        PushNotification.requestPermissions().then((permissions) => {
          resolve(permissions.alert === true);
        });
      } else {
        // Android is trickier - depends on the version
        // Android 13+ (API 33+) requires me to ask for permission at runtime
        if (Platform.Version >= 33) {
          try {
            // Show the system permission dialog
            // This is what the user sees asking if they want to allow notifications
            const granted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
              {
                title: 'Notification Permission',
                message: 'App Shortcuts Grid needs notification permission to show you updates.',
                buttonNeutral: 'Ask Me Later',
                buttonNegative: 'Cancel',
                buttonPositive: 'OK',
              },
            );
            // Check if they clicked "OK" (granted) or something else
            resolve(granted === PermissionsAndroid.RESULTS.GRANTED);
          } catch (err) {
            // If something goes wrong asking for permission, just say no
            console.warn('Permission request error:', err);
            resolve(false);
          }
        } else {
          // For older Android versions, permissions are granted automatically
          // No need to ask, but I still need the channel created (which happens in initialize)
          resolve(true);
        }
      }
    });
  }

  /**
   * Schedules a local notification to show after a delay
   * 
   * Note: Android 12+ requires a special permission for scheduled notifications,
   * so instead of using the actual scheduling feature, I just use setTimeout to
   * delay showing the notification. It works the same for the user, just simpler.
   * 
   * @param title - What the notification title says
   * @param message - The main message text
   * @param delayInSeconds - How many seconds to wait before showing it (default is 2)
   * @param userInfo - Optional extra data to attach (useful for handling taps)
   */
  static scheduleLocalNotification(
    title: string,
    message: string,
    delayInSeconds: number = 2,
    userInfo?: any,
  ) {
    // Instead of using the actual scheduling (which needs special permissions),
    // I just wait a bit then show the notification immediately
    // This avoids needing SCHEDULE_EXACT_ALARM permission on Android 12+
    setTimeout(() => {
      this.showLocalNotification(title, message, userInfo);
    }, delayInSeconds * 1000);
  }

  /**
   * Shows a notification right away (no delay)
   * This is what I use when the user does something, like tapping an app shortcut
   * 
   * @param title - The bold text at the top of the notification
   * @param message - The main message body
   * @param userInfo - Optional extra data I can attach (useful if I want to do something when they tap it)
   */
  static showLocalNotification(
    title: string,
    message: string,
    userInfo?: any,
  ) {
    PushNotification.localNotification({
      // These work on both Android and iOS
      title: title, // The title text
      message: message, // The message body

      // Android-specific stuff
      channelId: 'app-shortcuts-channel', // Has to match the channel I created earlier
      playSound: true, // Make a sound when it appears
      soundName: 'default', // Use the default system sound
      vibrate: true, // Make it vibrate
      vibration: 300, // How long to vibrate (in milliseconds)
      
      // How the notification behaves
      ongoing: false, // false means it's a normal notification that can be dismissed
      autoCancel: true, // Remove it automatically when the user taps on it

      // iOS-specific
      userInfo: userInfo || {}, // Extra data for iOS (could use this for deep linking later)

      // Styling for Android
      color: '#00BFFF', // The accent color (neon blue to match my app theme)

      // Make it high priority so it shows prominently
      importance: 'high', // This makes it show as a heads-up notification
      priority: 'high', // Makes it appear more prominently
    });
  }

  /**
   * Cancels all scheduled notifications
   * Not really using this in the app, but it's useful to have
   */
  static cancelAllNotifications() {
    PushNotification.cancelAllLocalNotifications();
  }

  /**
   * Gets a list of all scheduled notifications
   * Also not really using this, but good to have for debugging
   * @returns Array of scheduled notifications
   */
  static getScheduledNotifications(): Promise<any[]> {
    return new Promise((resolve) => {
      PushNotification.getScheduledLocalNotifications((notifications) => {
        resolve(notifications || []);
      });
    });
  }
}

export default NotificationService;

