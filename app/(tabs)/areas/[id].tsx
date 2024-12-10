import { TextOnlyCrumbs } from '@/components/ui/BreadCrumbs';
import { Link, useLocalSearchParams } from 'expo-router';
import { graphql } from 'relay-runtime';
import { Text, View, ScrollView } from 'react-native';
import { useLazyLoadQuery } from 'react-relay';
import { IdAreaQuery as IdAreaQueryType } from './__generated__/IdAreaQuery.graphql';

// TODO fix type here
function InnerList({ content } : { content: Array<any> }) {
  return (<ScrollView className="divide-y divide-gray-100">
            {content.map((country) => (
              <Link href={country.metadata.leaf ? `/crags/${country.uuid}` : `/areas/${country.uuid}`}>
                <View key={country.uuid} className="flex flex-row gap-x-6">
                  <Text className="grow">{country.areaName}</Text>
                  <Text className="">{country.totalClimbs}</Text>
                </View>
              </Link>
            ))}
          </ScrollView>);
}

const IdAreaQuery = graphql`
query IdAreaQuery($uuid: ID!) {
  area(uuid: $uuid) {
  pathTokens
  children {
    uuid
    areaName
    totalClimbs
    ancestors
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

  return (
    <View className="p-4">
      <TextOnlyCrumbs pathTokens={history} highlightIndices={[0]}/>
      <InnerList
        content={(area?.children || ([] as Array<any>))
          .filter((country) => (country?.totalClimbs || 0) > 0)}/>
    </View>
  );
}
