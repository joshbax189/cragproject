import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { createContext, useEffect } from 'react';
import 'react-native-reanimated';

import "../styles/global.css";

import { useColorScheme } from '@/hooks/useColorScheme';
import RelayEnvironment from '@/relay/RelayEnvironment';

import { ColumnName, Database, Model, TableName } from '@nozbe/watermelondb'
import { DatabaseProvider } from '@nozbe/watermelondb/react';
import schema from '@/model/schema'
import migrations from '@/model/migrations'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs'
import { Q } from '@nozbe/watermelondb';
import Area from '@/model/Area';
import Bookmark from '@/model/Bookmark';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

/* // TODO how to use SQLite?
 * const adapter = new SQLiteAdapter({
 *   schema,
 *   migrations,
 *   jsi: true,
 *   onSetUpError: error => console.error(error)
 * }); */

const adapter = new LokiJSAdapter({
  schema,
  // (You might want to comment out migrations for development purposes -- see Migrations documentation)
  /* migrations, */
  useWebWorker: false,
  useIncrementalIndexedDB: true,
  // dbName: 'myapp', // optional db name

  // --- Optional, but recommended event handlers:
  onQuotaExceededError: (error) => {
    // Browser ran out of disk space -- offer the user to reload the app or log out
    console.error(error);
  },
  onSetUpError: (error) => {
    // Database failed to load -- offer the user to reload the app or log out
    console.error(error);
  },
  extraIncrementalIDBOptions: {
    onDidOverwrite: () => {
      // Called when this adapter is forced to overwrite contents of IndexedDB.
      // This happens if there's another open tab of the same app that's making changes.
      // Try to synchronize the app now, and if user is offline, alert them that if they close this
      // tab, some data may be lost
    },
    onversionchange: () => {
      // database was deleted in another browser tab (user logged out), so we must make sure we delete
      // it in this tab as well - usually best to just refresh the page
      /* if (checkIfUserIsLoggedIn()) {
       *   window.location.reload()
       * } */
    },
  }
})

const database = new Database({
  adapter,
  modelClasses: [ Area, Bookmark ]
});

export function updateOrCreate<T extends Model> (db: Database, table: TableName<T>, column: ColumnName, value: Q.Value, builder: (_:T) => void) {
  return db.write(async () => {
    const collection = db.get<T>(table);
    const res = await collection.query(
      Q.where(column, value)
    ).fetch();
    if (res[0]) {
      await res[0].update(builder);
    } else {
      await collection.create(builder);
    }
  });
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <RelayEnvironment>
      <DatabaseProvider database={database}>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </DatabaseProvider>
    </RelayEnvironment>
  );
}
