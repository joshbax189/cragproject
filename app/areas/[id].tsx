import { LinkCrumbs } from '@/components/ui/BreadCrumbs';
import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { useLazyLoadQuery } from 'react-relay';
import { graphql } from 'relay-runtime';
import { IdAreaQuery as IdAreaQueryType } from './__generated__/IdAreaQuery.graphql';

// TODO fix type here
function InnerList({ content } : { content: Array<any> }) {
  return (<ScrollView className="bg-white divide-y-4 divide-red-100">
            {content.map((country) => (
              <Link href={country.metadata.leaf ? `/crags/${country.uuid}` : `/areas/${country.uuid}`}>
                <View key={country.uuid} className="h-12 flex flex-row gap-x-2">
                  <Text className="bg-emerald-300 rounded-full h-10 w-10 text-center p-2 m-1">{country.totalClimbs}</Text>
                  <View className="grow">
                    <Text className="font-semibold">{country.areaName}</Text>
                    <Text className="font-light">{country.metadata.leaf ? 'Crag' : 'Area'}</Text>
                  </View>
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
    <View className="pt-4">
      <LinkCrumbs pathTokens={history} ancestors={ancestors} url={(id) => `/areas/${id}`}/>
      <InnerList
        content={(area?.children || ([] as Array<any>))
          .filter((country) => (country?.totalClimbs || 0) > 0)}/>
    </View>
  );
}
