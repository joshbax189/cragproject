import ParallaxScrollView from "@/components/ParallaxScrollView";
import { AreaResource, Country } from '@/resources/AreaResource';
import { useSuspense } from '@data-client/react';
import { Link } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

type Area = Country;

function InnerList({ content } : { content: Area[] }) {
  return (<>
            {content.map((country: Area) => (
              <View key={country.uuid}>
                <Link href={`/areas/${country.uuid}`}>{country.areaName}</Link>
                <Text>{country.totalClimbs}</Text>
              </View>
            ))}
          </>);
}

// see also existing CountryList component, this seems to be an autocomplete
export default function CountriesList() {
  const { countries } = useSuspense(AreaResource.getCountries, {});

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <InnerList
        content={(countries || [])
      .filter((country: Area) => (country.totalClimbs || 0) > 0)}/>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
