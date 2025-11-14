import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Footer = ({ midata }) => {
  return (
    <View style={styles.footer}>
      <Text>
        <Text style={styles.link}>{midata.contact.website}</Text>
      </Text>
      <Text>{midata.contact.address}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    padding: 10,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
  },
  link: {
    color: 'blue',
    textDecorationLine: 'underline',
  },
});