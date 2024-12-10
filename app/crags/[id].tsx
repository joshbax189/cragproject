import { View, Text, ScrollView } from 'react-native';
import { LabelMap } from '@/components/TypeLabels';
import RouteGradeChip from '@/components/ui/RouteGradeChip';
import { Link, useLocalSearchParams } from 'expo-router';
import { graphql } from 'relay-runtime';
import { useLazyLoadQuery } from 'react-relay';
import { IdCragQuery as IdCragQueryType } from './__generated__/IdCragQuery.graphql';
import { LinkCrumbs } from '@/components/ui/BreadCrumbs';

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
  let history: string[] = (area?.pathTokens || []).filter(x => !!x) as any;
  let ancestors: string[] = (area?.ancestors || []).filter(x => !!x) as any;

  return (
    <View className="p-4">
      <View>
        <LinkCrumbs pathTokens={history} ancestors={ancestors} url={(id) => `/areas/${id}`}/>
        <Text className='font-medium'>{area?.areaName}</Text>
        <Text>{area?.content?.description}</Text>
      </View>

      <ScrollView className="divide-y divide-gray-100">
        {area?.climbs?.filter(x => !!x)
          .map(climb => (
          <Link href={`/climbs/${climb.uuid}`}>
          <View key={climb.uuid} className="flex flex-row justify-between gap-x-6 py-2 border-solid border-t-2">
            <View className="flex flex-col min-w-0 gap-x-4">
              <Text className="text-sm/6 font-semibold text-gray-900">{climb.name}</Text>
              <View className="flex flex-row content-baseline">
                <LabelMap types={climb.type} />
                <Text className="mt-1 truncate text-xs/5 text-gray-500">1 pitch, 50m</Text>
              </View>
            </View>

            <View className="shrink-0">
              <RouteGradeChip gradeStr={climb.yds} safety={climb.safety} size={RouteGradeChip.Size.md}/>
            </View>

          </View>
          </Link>))}
      </ScrollView>
    </View>
  );
}
