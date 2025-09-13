import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function Header() {
  return (
    <View style={styles.main}>
      <Text style={styles.text}>My Tasks</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    height: 90,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#4b92e3ff',
    paddingBottom: 15,
    shadowColor: '#000000ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  text: {
    fontSize: 22,
    color: '#ffffffff',
    fontFamily: 'Montserrat_700Bold',
  },
});

