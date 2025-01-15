import { View, Text, FlatList } from 'react-native';
import { LabelMap } from '@/components/TypeLabels';
import RouteGradeChip from '@/components/ui/RouteGradeChip';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { graphql } from 'relay-runtime';
import { useLazyLoadQuery } from 'react-relay';
import { IdCragQuery as IdCragQueryType } from '@/__generated__/IdCragQuery.graphql';
import { LinkCrumbs } from '@/components/ui/BreadCrumbs';
import { ListItem } from 'react-native-elements';
import { useContext, useEffect } from 'react';
import { Q } from '@nozbe/watermelondb';
import Area from '@/model/Area';
import { useDatabase } from '@nozbe/watermelondb/react';
import { Collapsible } from '@/components/Collapsible';

const IdCragQuery = graphql`
  query IdCragQuery($uuid: ID!) {
    area(uuid: $uuid) {
      areaName
      pathTokens
      ancestors
      totalClimbs
      uuid
      id
      metadata { leaf areaId }
      content { description }
      climbs { name uuid type { aid alpine bouldering deepwatersolo ice mixed snow sport tr trad } yds safety}
    }
  }`;

export default function CragOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { area } = useLazyLoadQuery<IdCragQueryType>(IdCragQuery, { uuid: id });
  const db = useDatabase();
  useEffect(() => {
    // TODO is there a better way to do a create or update?
    db.write(async () => {
      const collection = db.get<Area>('areas');
      const res = await collection.query(
        Q.where('uuid', area!.uuid)
      ).fetch();
      if (res[0]) {
        await res[0].update(x => {
          x.areaName = area?.areaName;
          x.uuid = area?.uuid;
        });
      } else {
        await collection.create(x => {
          x.areaName = area?.areaName;
          x.uuid = area?.uuid;
        });
      }
    });
  }, [id]);

  let history: string[] = (area?.pathTokens || []).filter(x => !!x) as any;
  let ancestors: string[] = (area?.ancestors || []).filter(x => !!x) as any;

  return (
    <View className="pt-4 flex flex-col gap-y-2">
      <Stack.Screen
        options={{
          title: area?.areaName || id,
        }}
      />

      <LinkCrumbs pathTokens={history} ancestors={ancestors} url={(id) => `/areas/${id}`}/>

      <Collapsible title="Description">
        <Text>{area?.content?.description}</Text>
      </Collapsible>

      <FlatList
        className="bg-white"
        data={area?.climbs?.filter(x => !!x)}
        renderItem={({item}) =>
          <ListItem key={item.uuid} bottomDivider>
            <View className="m-2">
              <RouteGradeChip gradeStr={item.yds || undefined} safety={item.safety || undefined} size={RouteGradeChip.Size.md}/>
            </View>

            <ListItem.Content>
              <ListItem.Title>{item.name}</ListItem.Title>

              <View className="flex flex-row content-baseline pt-2">
                <LabelMap types={item.type} />
                <Text className="mt-1 truncate text-xs/5 text-gray-500">1 pitch, 50m</Text>
              </View>

            </ListItem.Content>
            <Link href={`/climbs/${item.uuid}`}><ListItem.Chevron/></Link>
          </ListItem>}
      />
    </View>
  );
}
