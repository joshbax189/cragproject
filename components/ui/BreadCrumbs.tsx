import React from 'react'
import { View, Text } from 'react-native';
import { sanitizeName } from '../../js/utils'
/* import { GlobeAltIcon } from '@heroicons/react/24/outline' */
import { TypesenseAreaType } from '../../js/types'
import { Link, LinkProps } from 'expo-router';

/**
 * Turn each element of `pathTokens` to a gatsby-link.
 *
 * Example:
 * ```
 * pathTokens = ["USA", "Nevada", "Area 51", "Ladder1"]
 * isClimbPage = true
 *   => USA / Nevada / Area 51
 * isClimbPage = false
 *   => USA / Nevada / Area 51 / Ladder1
 * ```
 * @param {{pathTokens:string[], isClimbPage:boolean}} Props component props
 */
interface BreakCrumbsProps {
  pathTokens: string[]
  ancestors: string[]
  isClimbPage?: boolean
}

/**
 * @deprecated
 */
function BreadCrumbs ({ pathTokens, ancestors, isClimbPage = false }: BreakCrumbsProps): JSX.Element {
  return (
    <View aria-label='area-breadcrumbs' className='inline-flex flex-wrap gap-2 text-sm items-center text-base-300 tracking-tight'>
    <a href="" className='inline-flex items-center gap-2'>
      <span className='hover:underline mt-0.5'>Home</span>
    </a>
    {pathTokens.map((place, index, array) => {
      const isLastElement = array.length - 1 === index
      const path = ancestors[index]
      const url = `/crag/${path}`
      return (
        <React.Fragment key={`bread-${index}`}>
        <span className='text-xs mt-0.5'>/</span>
        <span className='text-base-300 mt-0.5'>
          {
            isLastElement && !isClimbPage
            ? (<span className='font-semibold'>{sanitizeName(place)}</span>)
            : (<a href={url} className='hover:underline whitespace-nowrap'>
                {sanitizeName(place)}
              </a>)
          }
        </span>
        </React.Fragment>
      )
    })}
    </View>
  )
}
export default BreadCrumbs

export interface MiniBreadCrumbsProps {
  pathTokens: string[]
  skipLast?: boolean
}

const SEPARATOR = ' / '

/**
 * Smaller breadcrumbs
 * Nov 11, 2022: This component used to shorten (remove)
 * some items in the middle of the list.  It's buggy when
 * there are fewer than 4 items.
 * @param MiniBreadCrumbsProps
 */
export const MiniCrumbs = ({ pathTokens, skipLast = false }: MiniBreadCrumbsProps): JSX.Element => {
  const subArrayCount = skipLast ? pathTokens.length - 1 : undefined
  return (
    <Text
      aria-label='area-minicrumbs'
      className='text-xs text-base-300'
    >{pathTokens.slice(0, subArrayCount).map(sanitizeName).join(SEPARATOR)}
    </Text>
  )
}

type TextOnlyCrumbsProps = Pick<TypesenseAreaType, 'pathTokens' | 'highlightIndices'>

/**
 * MiniCrumbs was buggy at the time so I created another one from
 * scratch.  We should combine the two.
 */
export const TextOnlyCrumbs = ({ pathTokens, highlightIndices }: TextOnlyCrumbsProps): JSX.Element => {
  const shouldHighlight = (index: number): boolean => highlightIndices.some(element => element === index) ?? false
  return (
    <View
      aria-label='area-minicrumbs'
      className='text-sm flex flex-wrap'
    >
      {pathTokens.map((path, index) => (
        <React.Fragment key={`${path}${index}`}>
          <Item highlight={shouldHighlight(index)} path={path} current={index} length={pathTokens.length} />
        </React.Fragment>
      ))}
    </View>
  )
}

export const LinkCrumbs = ({ pathTokens, ancestors, url }: {pathTokens: string[], ancestors: string[], url: (id: string) => LinkProps["href"]}): JSX.Element => {
  return (
    <View className='text-sm flex flex-row flex-wrap'>
      {pathTokens.map((path, index) => (
        <React.Fragment key={`${path}${index}`}>
          <Link href={url(ancestors[index])}>
            <Item path={path} current={index} length={pathTokens.length} highlight={false} />
          </Link>
        </React.Fragment>
      ))}
    </View>
  )
}

interface ItemProps {
  path: string
  highlight: boolean
  current: number
  length: number
}
const Item = ({ path, highlight, current, length }: ItemProps): JSX.Element => (
  <Text className={'flex items-center ' + (highlight ? 'font-bold' : 'text-base-300')}>
    {sanitizeName(path)}
    {current < length - 1 ? <Text className='text-base-300 px-1'>{SEPARATOR}</Text> : null}
  </Text>)
