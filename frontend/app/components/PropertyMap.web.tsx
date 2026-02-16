import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// This component replaces the map ONLY on the web
const PropertyMap = () => {
  return (
    <View style={styles.container}>
      <View style={styles.placeholder}>
        <Text style={styles.text}>Map View is not supported on Web</Text>
        <Text style={styles.subtext}>Please use the mobile app to view the interactive map.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 300, // Or whatever height you need
    width: '100%',
    backgroundColor: '#f0f0f0',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
  },
  text: {
    fontWeight: 'bold',
    color: '#666',
  },
  subtext: {
    color: '#999',
    fontSize: 12,
  }
});

export default PropertyMap;