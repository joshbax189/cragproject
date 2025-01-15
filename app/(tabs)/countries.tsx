import ParallaxScrollView from "@/components/ParallaxScrollView";
import { Link } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useLazyLoadQuery } from 'react-relay';
import { graphql } from 'relay-runtime';
import { countriesQuery as CountriesQueryType } from "@/__generated__/countriesQuery.graphql";

const CountriesQuery = graphql`
query countriesQuery {
 countries {
    id
    areaName
    uuid
    totalClimbs
  }
}`;

// see also existing CountryList component, this seems to be an autocomplete
export default function CountriesList() {
  const { countries } = useLazyLoadQuery<CountriesQueryType>(CountriesQuery, {});

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      {(countries || []).filter((country) => !!country && (country?.totalClimbs || 0) > 0)
        .map((country) => (
              <View key={country!.uuid}>
                <Link href={`/areas/${country!.uuid}`}>{country!.areaName}</Link>
                <Text>{country!.totalClimbs}</Text>
              </View>
            ))}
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
