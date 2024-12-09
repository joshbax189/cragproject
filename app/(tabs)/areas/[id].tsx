import { TextOnlyCrumbs } from '@/components/ui/BreadCrumbs';
import { AreaResource, Country } from '@/resources/AreaResource';
import { useSuspense } from '@data-client/react';
import { Link, useLocalSearchParams } from 'expo-router';
import { Text, View, ScrollView } from 'react-native';

type Area = Country;

function InnerList({ content } : { content: Array<Country & {metadata: {leaf: boolean}}> }) {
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

export default function AreasList() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { area } = useSuspense(AreaResource.getSubAreas, { uuid: id });
  let history: string[] = area?.pathTokens || [];

  return (
    <View className="p-4">
      <TextOnlyCrumbs pathTokens={history} highlightIndices={[0]}/>
      <InnerList
        content={(area.children || [])
          .filter((country: Area) => (country.totalClimbs || 0) > 0)}/>
    </View>
  );
}
