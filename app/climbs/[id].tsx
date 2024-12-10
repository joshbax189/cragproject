import { LabelMap } from '@/components/TypeLabels';
import RouteGradeChip from '@/components/ui/RouteGradeChip';
import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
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
      <View>
        <Text className='font-medium'>{climb?.name}</Text>
        <Text>{climb?.content?.description || "No description"}</Text>
      </View>
      <View className="shrink-0">
        <RouteGradeChip gradeStr={gradeStr || ""} safety={climb?.safety} size={RouteGradeChip.Size.md}/>
      </View>
      <View className="flex flex-row content-baseline">
        { climb?.type ? <LabelMap types={climb?.type} /> : null }
        <Text className="mt-1 truncate text-xs/5 text-gray-500">{(climb?.pitches || []).length} pitches, {climb?.length}</Text>
      </View>
    </View>
  );
}
