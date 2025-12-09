import {useEffect} from 'react';
import NotificationService from '../services/NotificationService';

/**
 * Custom hook for setting up notifications
 * 
 * This hook does all the notification setup when the app starts:
 * 1. Initializes the notification service (creates channels, sets everything up)
 * 2. Asks the user for permission to show notifications
 * 3. If they say yes, shows a welcome notification 3 seconds after launch
 * 
 * I just call this once in App.tsx and it handles everything.
 * The empty dependency array means it only runs once when the app first loads.
 */
const useNotifications = () => {
  useEffect(() => {
    // First, set up the notification service
    // This creates the channel (Android) and configures everything
    NotificationService.initialize();

    // Then ask for permission
    // On Android 13+, this shows a system dialog
    // On iOS, the library handles it
    NotificationService.requestPermissions().then((granted) => {
      if (granted) {
        console.log('Notification permissions granted');
        
        // If they said yes, show a welcome notification after 3 seconds
        // This is one of the requirements for the assignment
        NotificationService.scheduleLocalNotification(
          'Welcome to App Shortcuts!',
          'Explore your favorite apps with our cyber-themed interface.',
          3, // Wait 3 seconds before showing it
        );
      } else {
        // They said no, so notifications won't work
        // The app still works fine, just no notifications
        console.log('Notification permissions denied');
      }
    });
  }, []); // Empty array = only run once when the component first mounts
};

export default useNotifications;

