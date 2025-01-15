import { Image, StyleSheet, Text, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import Area from '@/model/Area';
import { Q } from '@nozbe/watermelondb';
import { useContext, useState } from 'react';
import { Button, SearchBar } from 'react-native-elements';
import { useDatabase } from '@nozbe/watermelondb/react';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<Area[]>([{id: '1', areaName: 'foo', uuid: '123'} as any]);
  const db = useDatabase()

  function doSync() {
    db.get('areas').query(
      Q.where('area_name', Q.like(`%${Q.sanitizeLikeString(search)}%`))
    ).fetch().then((ms) => {
      console.log(ms);
      setResults(ms as Area[]);
    });
  }

  function doReset() {
    db.write(async () =>
      await db.unsafeResetDatabase()
    );
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <SearchBar platform='default' placeholder="Search for climbs..." onChangeText={(text) => setSearch(text)}
                 value={search} lightTheme={true} round={true} loadingProps={{}} showLoading={true}/>
      {/* <RouteCard routeName="foo" type={{ trad: true }} safety={SafetyType.PG13} yds="5.3" fa="Jim Jones" pathTokens={["foo", "bar", "baz"]}>
          </RouteCard> */}
      <Button title="Sync" onPress={doSync}/>
      <Button title="Reset" onPress={doReset}/>
      <View>
        { results.map((r) => <View key={r.id}><Text>{r.areaName}</Text></View>) }
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
