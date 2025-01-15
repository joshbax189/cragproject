import { LabelMap } from '@/components/TypeLabels';
import RouteGradeChip from '@/components/ui/RouteGradeChip';
import { Stack, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Card, Divider, Text } from 'react-native-elements';
import { useLazyLoadQuery } from 'react-relay';
import { graphql } from 'relay-runtime';
import { IdClimbQuery as IdClimbQueryType } from './__generated__/IdClimbQuery.graphql';
import { LinkCrumbs } from '@/components/ui/BreadCrumbs';

const IdClimbQuery = graphql`
query IdClimbQuery($uuid: ID) {
  climb(uuid: $uuid) {
    id
    uuid
    name
    fa
    length
    boltsCount
    pitches { pitchNumber length }
    grades { vscale yds ewbank french brazilianCrux font uiaa }
    gradeContext
    type { aid alpine bouldering deepwatersolo ice mixed snow sport tr trad }
    safety
    metadata { climbId leftRightIndex }
    content { description location protection }
    pathTokens
    ancestors
    parent { uuid }
    authorMetadata { createdAt updatedAt }
    ticks { _id dateClimbed }
  }
}`;

export default function ClimbOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { climb } = useLazyLoadQuery<IdClimbQueryType>(IdClimbQuery, { uuid: id });
  const gradeStr = Object.entries(climb?.grades || {}).find(([_, val]) => !!val)?.[1];

  return (
    <View className="p-4">
      <Stack.Screen
        options={{
          title: climb?.name,
        }}
      />

      <LinkCrumbs pathTokens={climb?.pathTokens || []} ancestors={climb?.ancestors || []} url={(id) => `/areas/${id}`}/>

      <View className="flex flex-row my-1">
        <RouteGradeChip gradeStr={gradeStr || ""} safety={climb?.safety} size={RouteGradeChip.Size.md}/>
        { climb?.type ? <LabelMap types={climb?.type} /> : null }
      </View>

      <Text>{climb?.content?.description || "No description"}</Text>

      <Card>
        <Card.Title>Climb Info</Card.Title>
        <Card.Divider/>
        <View className="flex flex-row">
          <Text className="flex-1 font-bold">First Ascent</Text>
          <Text>{climb?.fa}</Text>
        </View>
        <View className="flex flex-row">
          <Text className="flex-1 font-bold">Length</Text>
          <Text>{climb?.length}</Text>
        </View>
        <View className="flex flex-row">
          <Text className="flex-1 font-bold">Pitches</Text>
          <Text>{(climb?.pitches || []).length}</Text>
        </View>
        <View className="flex flex-row">
          <Text className="flex-1 font-bold">Bolts</Text>
          <Text>{climb?.boltsCount}</Text>
        </View>
      </Card>


      <Text h4>Location</Text>
      <Text className="mb-6">{climb?.content?.location || "No location"}</Text>

      <Text h4>Protection</Text>
      <Text>{climb?.content?.protection || "No protection notes"}</Text>
    </View>
  );
}
