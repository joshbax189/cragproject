import { LinkCrumbs } from '@/components/ui/BreadCrumbs';
import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { useLazyLoadQuery } from 'react-relay';
import { graphql } from 'relay-runtime';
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
  return (
    <View className="p-4">
      <LinkCrumbs pathTokens={history} ancestors={ancestors} url={(id) => `/areas/${id}`}/>
      <InnerList
        content={(area?.children || ([] as Array<any>))
          .filter((country) => (country?.totalClimbs || 0) > 0)}/>
    </View>
  );
}
