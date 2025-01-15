import { ClimbDiscipline, ClimbDisciplineRecord } from '@/js/types'
import React from 'react'
import { Text, View } from 'react-native'

const _IconMap = {
  sport: { color: '#c5dedd', text: "Sport" },
  trad: { color: '#ff9b85', text: "Trad" },
  tr: { color: '#fff1e6', text: "TR" },
  bouldering: { color: '#ffee93', text: "Boulder" },
  aid: { color: '#fde2e4', text: "Aid" }
}

function Icon({ type, ...props }: { type: ClimbDiscipline }) {
  let style = (type in _IconMap) ? { backgroundColor: (_IconMap as any)[type].color } : {};
  if ((props as any).style) {
    style = { ...style, ...(props as any).style };
  }
  return (
    <Text {...props} style={style}>
      {(_IconMap as any)[type].text || type}
    </Text>
  );
}

export const LabelMap = ({ types }: { types: Record<ClimbDiscipline, boolean | null | undefined> }) => {
  const cleanTypes: ClimbDiscipline[] = (Object.keys(types) as ClimbDiscipline[]).filter((key) => key in _IconMap && types[key]);
  return (
    <View className="flex flex-row">
      {cleanTypes.map((key, idx) => <Icon key={idx} type={key} className="p-1 mx-1"/>)}
    </View>
  )
}
