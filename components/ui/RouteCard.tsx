import React from 'react'
import {View, Text} from 'react-native';
import Card from './Card'
import RouteTypeChips from './RouteTypeChips'
import RouteGradeChip from './RouteGradeChip'
import { MiniCrumbs } from './BreadCrumbs'
import { ClimbDisciplineRecord, SafetyType } from '../../js/types'

interface RouteCardProps {
  routeName: string
  type: Partial<ClimbDisciplineRecord>
  safety?: SafetyType
  yds: string
  fa?: string
  pathTokens?: string[]
}

function RouteCard ({ routeName, type, safety, yds, fa = '', pathTokens }: RouteCardProps): JSX.Element {
  return (
    <Card>
      <View className='flex flex-col'>
        <View>{pathTokens !== undefined && <MiniCrumbs pathTokens={pathTokens} />}</View>
        <Text
          className='font-bold font-sans my-2 text-base lg:text-lg truncate'
        >
          {routeName}
        </Text>
      </View>
      {fa !== null && (<Text className='text-xs font-light text-slate-500'>{fa}</Text>)}
      <View className='mt-4 flex justify-between items-center'>
        {safety != null && <RouteGradeChip gradeStr={yds} safety={safety} />}
      </View>
      <View className='mt-4 flex justify-between items-center'>
        <RouteTypeChips type={type} />
      </View>
    </Card>
  )
}

export default RouteCard
