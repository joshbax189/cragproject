import { LinkCrumbs } from '@/components/ui/BreadCrumbs';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { useLazyLoadQuery } from 'react-relay';
import { graphql } from 'relay-runtime';
import { IdAreaQuery as IdAreaQueryType } from './__generated__/IdAreaQuery.graphql';
import { ListItem, Chip } from 'react-native-elements';
import { updateOrCreate } from '../_layout';
import Bookmark from '@/model/Bookmark';
import { useDatabase } from '@nozbe/watermelondb/react';

const IdAreaQuery = graphql`
query IdAreaQuery($uuid: ID!) {
  area(uuid: $uuid) {
  pathTokens
  ancestors
  children {
    uuid
    areaName
    totalClimbs
    pathTokens
    metadata { leaf }
  }
  uuid
  id
  }
}`;

export default function AreasList() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { area } = useLazyLoadQuery<IdAreaQueryType>(IdAreaQuery, { uuid: id });
  let history: string[] = (area?.pathTokens || []).filter(x => !!x) as any;
  let ancestors: string[] = (area?.ancestors || []).filter(x => !!x) as any;
  let content = (area?.children || ([] as Array<any>))
    .filter((country) => (country?.totalClimbs || 0) > 0);

  let db = useDatabase();
  function onBookmark(uuid: string, name: string, isLeaf: boolean, pathTokens: string[]) {
    updateOrCreate<Bookmark>(db, 'bookmarks', 'uuid', uuid, (x) => {
      x.areaName = name;
      x.uuid = uuid;
      x.isLeaf = isLeaf;
      x.pathTokens = pathTokens;
    });
  }

  // TODO breadcrumbs flicker when loading new area
  // TODO also see a flash of /areas/[id] when loading too
  return (
    <View className="pt-4">
      <Stack.Screen
        options={{
          title: history[history.length - 1] || id,
        }}
      />

      <LinkCrumbs pathTokens={history} ancestors={ancestors} url={(id) => `/areas/${id}`}/>

      <FlatList
        className="bg-white divide-y-4 divide-red-100"
        data={content}
        renderItem={({item}) =>
          <ListItem key={item.uuid} bottomDivider>
            <Text className="bg-emerald-300 rounded-full h-10 w-10 text-center p-2 m-1">{item.totalClimbs}</Text>
            <ListItem.Content>
              <ListItem.Title>{item.areaName}</ListItem.Title>
              <ListItem.Subtitle>{item.metadata.leaf ? 'Crag' : 'Area'}</ListItem.Subtitle>
            </ListItem.Content>
            <Chip title="Bookmark" onPress={() => onBookmark(item.uuid, item.areaName, item.metadata.leaf, item.pathTokens)}/>
            <Chip title="Save"/>
            <Link href={item.metadata.leaf ? `/crags/${item.uuid}` : `/areas/${item.uuid}`}><ListItem.Chevron/></Link>
          </ListItem>}>
      </FlatList>
    </View>
  );
}
