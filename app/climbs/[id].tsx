import { LabelMap } from '@/components/TypeLabels';
import RouteGradeChip from '@/components/ui/RouteGradeChip';
import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Text } from 'react-native-elements';
import { useLazyLoadQuery } from 'react-relay';
import { graphql } from 'relay-runtime';
import { IdClimbQuery as IdClimbQueryType } from './__generated__/IdClimbQuery.graphql';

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
      <View className="flex flex-row justify-between items-center">
        <Text h2 className="flex-1">{climb?.name}</Text>
        <RouteGradeChip gradeStr={gradeStr || ""} safety={climb?.safety} size={RouteGradeChip.Size.md}/>
      </View>
      <View className="flex flex-row content-baseline justify-between">
        { climb?.type ? <LabelMap types={climb?.type} /> : null }
        <Text>{(climb?.pitches || []).length} pitches, {climb?.length}</Text>
      </View>

      <Text className="mt-4 mb-6">{climb?.content?.description || "No description"}</Text>

      <Text h4>Location</Text>
      <Text className="mb-6">{climb?.content?.location || "No location"}</Text>

      <Text h4>Protection</Text>
      <Text>{climb?.content?.protection || "No protection notes"}</Text>
    </View>
  );
}
