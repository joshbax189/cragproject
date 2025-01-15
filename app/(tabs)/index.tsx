import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import Area from '@/model/Area';
import { Q } from '@nozbe/watermelondb';
import { useContext, useEffect, useState } from 'react';
import { Button, Chip, ListItem, SearchBar } from 'react-native-elements';
import { useDatabase } from '@nozbe/watermelondb/react';
import Bookmark from '@/model/Bookmark';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<Area[]>([{id: '1', areaName: 'foo', uuid: '123'} as any]);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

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

  async function doRemove(id: string) {
    const collection = db.get<Bookmark>('bookmarks');
    await db.write(async () =>
    await collection.find(id)
      .then(x => x.destroyPermanently())
      .catch(console.error)
    );
    await collection.query().fetch().then((xs: Bookmark[]) => {
      setBookmarks(xs);
    });
  }

  useEffect(() => {
    let ignore = false;
    db.get<Bookmark>('bookmarks').query().fetch().then((xs: Bookmark[]) => {
      if (!ignore) {
        setBookmarks(xs);
      }
    });
    return () => { ignore = true };
  }, []);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <SearchBar platform='default' placeholder="Search for climbs..." onChangeText={(text) => { setSearch(text); doSync(); }}
                 value={search} lightTheme={true} round={true} loadingProps={{}}/>
      <Button title="Reset" onPress={doReset}/>
      <View>
        { results.map((r) => <View key={r.id}><Text>{r.areaName}</Text></View>) }
      </View>
      <View>
        <Text>Bookmarks</Text>
        <FlatList
          className="bg-white divide-y-4 divide-red-100"
          data={bookmarks}
          renderItem={({item}) =>
            <ListItem key={item.uuid} bottomDivider>
              <ListItem.Content>
                <ListItem.Title>{item.areaName}</ListItem.Title>
                <ListItem.Subtitle>{
                  item.pathTokens.length >= 3 ?
                    `${item.pathTokens[0]} > ${item.pathTokens[item.pathTokens.length - 2]}` :
                    `${item.pathTokens[0] || 'unknown'}`
                }</ListItem.Subtitle>
               </ListItem.Content>
              <Chip
                onPress={() => doRemove(item.id)}
                type="outline"
                icon={{ name: 'trash', type: 'font-awesome', size: 20 }}
              />
              <Link href={item.isLeaf ? `/crags/${item.uuid}` : `/areas/${item.uuid}`}><ListItem.Chevron/></Link>
            </ListItem>} />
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
