import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ItemsCard } from './ItemsCard';
import { BtnAdd } from './BtnAdd';

export const Card = ({ data, onOpenModal, isAdmin }) => {
  const categorias = Object.keys(data.menu);

  return (
    <View style={styles.menuCard}>
      <View style={styles.menuCardInterior}>
        <Text style={styles.tituloCafe}>{data.cafeName}</Text>
        <Text>Est. {data.established}</Text>
        <View style={styles.separator} />
        {isAdmin && <BtnAdd tipo="add-categoria" onOpenModal={() => onOpenModal('add-category')} />}

        {categorias.map((categoria) => (
          <ItemsCard
            key={categoria}
            data={data}
            categoria={categoria}
            onOpenModal={onOpenModal}
            isAdmin={isAdmin}
          />
        ))}

        <View style={styles.separator} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  menuCard: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  menuCardInterior: {
    padding: 20,
  },
  tituloCafe: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 10,
  },
});