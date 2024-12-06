import { Image, Text, StyleSheet, View } from 'react-native';
import {useState} from 'react';
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { useSuspense } from '@data-client/react';
import { AreaResource, Country } from '@/resources/AreaResource';
import { TextOnlyCrumbs } from '@/components/ui/BreadCrumbs';

type Area = Country;

function InnerList({ content, select } : { content: Area[], select: (_:Area) => void }) {
  return (<>
            {content.map((country: Area) => (
              <View key={country.uuid}>
                <Text onPress={() => select(country)}>{country.areaName}</Text>
                <Text>{country.totalClimbs}</Text>
              </View>
            ))}
          </>);
}

// see also existing CountryList component, this seems to be an autocomplete
export default function CountriesList() {
  // const { countries } = useSuspense(AreaResource.getCountries, {});
  const [area, setArea] = useState<Area | null>(null);
  const content = area ? useSuspense(AreaResource.getSubAreas, { uuid: area.uuid }) : useSuspense(AreaResource.getCountries, {});
  let history: string[] = area?.pathTokens || [];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <TextOnlyCrumbs pathTokens={history} highlightIndices={[0]}/>
      <InnerList
        select={setArea}
        content={(("area" in content ? content.area.children : null) || ("countries" in content ? content.countries : []) as Array<Area>)
      .filter((country: Area) => (country.totalClimbs || 0) > 0)}/>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
