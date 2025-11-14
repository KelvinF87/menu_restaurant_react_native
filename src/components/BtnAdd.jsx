import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export const BtnAdd = ({ tipo, onOpenModal }) => {
  const buttonConfig = {
    'add-categoria': { text: '➕ Add Category', style: styles.btnAddCategoria },
    'add-plato': { text: '➕ Add Item', style: styles.btnAddItem },
    'edit-plato': { text: '✏️', style: styles.btnIcon },
    'delete-plato': { text: '🗑️', style: styles.btnIcon },
    'edit-categoria': { text: '✏️', style: styles.btnIcon },
    'delete-categoria': { text: '🗑️', style: styles.btnIcon },
  };

  const config = buttonConfig[tipo];

  if (!config) {
    return null;
  }

  return (
    <TouchableOpacity onPress={onOpenModal} style={config.style}>
      <Text style={styles.btnText}>{config.text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnAddCategoria: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
  },
  btnAddItem: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
  },
  btnIcon: {
    backgroundColor: '#6c757d',
    padding: 5,
    borderRadius: 3,
    marginHorizontal: 5,
  },
  btnText: {
    color: 'white',
    textAlign: 'center',
  },
});