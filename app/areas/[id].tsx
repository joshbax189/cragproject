import { LinkCrumbs } from '@/components/ui/BreadCrumbs';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { useLazyLoadQuery } from 'react-relay';
import { graphql } from 'relay-runtime';
import { IdAreaQuery as IdAreaQueryType } from './__generated__/IdAreaQuery.graphql';
import { ListItem } from 'react-native-elements';

// TODO fix type here
function InnerList({ content } : { content: Array<any> }) {
  return (<FlatList
            className="bg-white divide-y-4 divide-red-100"
            data={content}
            renderItem={({item}) =>
              <ListItem key={item.uuid} bottomDivider>
                <Text className="bg-emerald-300 rounded-full h-10 w-10 text-center p-2 m-1">{item.totalClimbs}</Text>
                <ListItem.Content>
                  <ListItem.Title>{item.areaName}</ListItem.Title>
                  <ListItem.Subtitle>{item.metadata.leaf ? 'Crag' : 'Area'}</ListItem.Subtitle>
                </ListItem.Content>
                <Link href={item.metadata.leaf ? `/crags/${item.uuid}` : `/areas/${item.uuid}`}><ListItem.Chevron/></Link>
              </ListItem>}>
          </FlatList>);
}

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
      <InnerList
        content={(area?.children || ([] as Array<any>))
          .filter((country) => (country?.totalClimbs || 0) > 0)}/>
    </View>
  );
}
