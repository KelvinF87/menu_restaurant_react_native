import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { BtnAdd } from './BtnAdd';

const categoryImage = require('../../assets/category_resized.png');

export const ItemsCard = ({ data, categoria, onOpenModal, isAdmin }) => {
  const categoriaData = data.menu[categoria];
  if (!categoriaData) {
    return null;
  }
  const listaItems = isAdmin ? categoriaData.items : categoriaData;
  const categoryId = isAdmin ? categoriaData.id : null;
  if (!Array.isArray(listaItems)) {
    return null;
  }
  const imageMap = {
    'coffee': { uri: data.imgCoffe },
    'desserts': { uri: data.imgDessert },
    'postres': { uri: data.imgDessert },
    'bebidas': categoryImage,
    'entrantes': categoryImage,
    'platos principales': categoryImage,
  };
  const imagenSrc = imageMap[categoria.toLowerCase()] || categoryImage;

  return (
    <View style={styles.categorySection}>
      <View style={styles.categoryHeader}>
        <Text style={styles.categoryTitle}>{categoria.toUpperCase()}</Text>
        {isAdmin && (
          <View style={styles.categoryControls}>
            <BtnAdd tipo="edit-categoria" onOpenModal={() => onOpenModal('edit-category', { categoryId, categoryName: categoria })} />
            <BtnAdd tipo="delete-categoria" onOpenModal={() => onOpenModal('delete-category', { categoryId, categoryName: categoria })} />
          </View>
        )}
      </View>

      <Image source={imagenSrc} style={styles.categoryImage} />

      {listaItems.map((item) => (
        <View key={item.id || item.nombre} style={styles.menuItem}>
          <Text style={styles.itemName}>{item.nombre}</Text>
          <View style={styles.itemControls}>
            <Text style={styles.itemPrice}>{Number(item.precio).toFixed(2)} €</Text>
            {isAdmin && (
              <>
                <BtnAdd tipo="edit-plato" onOpenModal={() => onOpenModal('edit-item', { item })} />
                <BtnAdd tipo="delete-plato" onOpenModal={() => onOpenModal('delete-item', { item })} />
              </>
            )}
          </View>
        </View>
      ))}
      {isAdmin && (
        <View style={styles.addItemContainer}>
          <BtnAdd tipo="add-plato" onOpenModal={() => onOpenModal('add-item', { categoryId })} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  categorySection: {
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  categoryControls: {
    flexDirection: 'row',
  },
  categoryImage: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  itemName: {
    flex: 1,
  },
  itemControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemPrice: {
    marginRight: 10,
  },
  addItemContainer: {
    marginTop: 10,
  },
});