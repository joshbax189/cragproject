import React from 'react'
import { View } from 'react-native';

interface CardProps {
  children: React.ReactNode
  footer?: JSX.Element
}

export default function Card ({ children, footer }: CardProps): JSX.Element {
  return (
    <View
      className='card rounded-lg cursor-pointer hover:bg-ob-secondary hover:bg-opacity-50 border'
    >
      <View className='m-5'>
        {children}
      </View>
      {footer}
    </View>
  )
}
