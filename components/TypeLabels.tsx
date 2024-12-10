import { ClimbDiscipline, ClimbDisciplineRecord } from '@/js/types'
import React from 'react'
import { Text, View } from 'react-native'

const Chip = (props: any) => (
  <Text {...props} className='p-1 mx-1'>
    {props.children}
  </Text>
)
const _IconMap = {
  sport: <Chip style={{ backgroundColor: '#c5dedd' }}>Sport</Chip>,
  trad: <Chip style={{ backgroundColor: '#ff9b85' }}>Trad</Chip>,
  tr: <Chip style={{ backgroundColor: '#fff1e6' }}>TR</Chip>,
  bouldering: <Chip style={{ backgroundColor: '#ffee93' }}>Boulder</Chip>,
  aid: <Chip style={{ backgroundColor: '#fde2e4' }}>Aid</Chip>
}

export const LabelMap = ({ types }: { types: Record<ClimbDiscipline, boolean | null | undefined> }) => {
  return (
    <View className="flex flex-row">
      {(Object.keys(types) as Array<ClimbDiscipline>).reduce((accumulator, key, idx) => {
        if (key in _IconMap && types[key]) {
          const icon = (_IconMap as any)[key] as React.JSX.Element;
          accumulator.push(<Text key={idx}>{icon}</Text>)
        }
        return accumulator
      }, [])}
    </View>
  )
}
