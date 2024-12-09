import { View, Text } from 'react-native';
import { useSuspense } from '@data-client/react';
import { LabelMap } from '@/components/TypeLabels';
import RouteGradeChip from '@/components/ui/RouteGradeChip';
import { useLocalSearchParams } from 'expo-router';
import { ClimbResource } from '@/resources/ClimbResource';

export default function ClimbOverview() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { climb } = useSuspense(ClimbResource.getClimb, { uuid: id });
  const gradeStr = Object.entries(climb.grades || {}).find(([_, val]) => !!val)?.[1];
  return (
    <View className="p-4">
      <View>
        <Text className='font-medium'>{climb.name}</Text>
        <Text>{climb.content.description || "No description"}</Text>
      </View>
      <View className="shrink-0">
        <RouteGradeChip gradeStr={gradeStr || ""} safety={climb.safety} size={RouteGradeChip.Size.md}/>
      </View>
      <View className="flex flex-row content-baseline">
        <LabelMap types={climb.type} />
        <Text className="mt-1 truncate text-xs/5 text-gray-500">{(climb.pitches || []).length} pitches, {climb.length}</Text>
      </View>
    </View>
  );
}
