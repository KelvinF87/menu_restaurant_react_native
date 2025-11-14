import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, Switch, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { StyleSheet } from 'react-native';

const INITIAL_FORM_STATE = {
  name: '',
  description: '',
  price: '',
  categoria_id: '',
  disponible: true,
};

export const ModalComponent = ({ isOpen, onClose, onSubmit, onDelete, type, initialData }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  useEffect(() => {
    if (!isOpen) return;
    let initialState = { ...INITIAL_FORM_STATE };

    if (type === 'edit-category') {
      initialState.name = initialData?.categoryName || '';
      initialState.description = initialData?.categoryDescription || '';
    } else if (type === 'add-item') {
      initialState.categoria_id = initialData?.categoryId || initialData?.categorias?.[0]?.id || '';
    } else if (type === 'edit-item') {
      const item = initialData?.item;
      const categoryId = initialData?.categorias?.find(cat => cat.nombre === item?.categoria_nombre)?.id || '';
      initialState = {
        name: item?.nombre || '',
        price: item?.precio || '',
        categoria_id: categoryId,
        disponible: item?.disponible ?? true,
        description: item?.description || '',
      };
    }
    setFormData(initialState);
  }, [type, initialData, isOpen]);

  if (!isOpen) {
    return null;
  }
  const isDeleteConfirmation = type?.startsWith('delete');

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const handleDeleteClick = () => {
    onDelete();
  };

  const getTitle = () => {
    switch (type) {
      case 'add-category': return 'Add New Category';
      case 'edit-category': return `Edit Category: ${initialData.categoryName}`;
      case 'delete-category': return `Delete Category: ${initialData.categoryName}?`;
      case 'add-item': return 'Add New Item';
      case 'edit-item': return `Edit Item: ${initialData.item.nombre}`;
      case 'delete-item': return `Delete Item: ${initialData.item.nombre}?`;
      default: return 'Modal';
    }
  };

  const renderFormFields = () => {
    switch (type) {
      case 'add-category':
      case 'edit-category':
        return (
          <>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Category Name:</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => handleChange('name', value)}
                autoFocus
              />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Description (optional):</Text>
              <TextInput
                style={styles.input}
                value={formData.description}
                onChangeText={(value) => handleChange('description', value)}
              />
            </View>
          </>
        );
      case 'add-item':
      case 'edit-item':
        return (
          <>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Item Name:</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => handleChange('name', value)}
                autoFocus
              />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Price:</Text>
              <TextInput
                style={styles.input}
                value={formData.price}
                onChangeText={(value) => handleChange('price', value)}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Category:</Text>
              <Picker
                selectedValue={formData.categoria_id}
                onValueChange={(value) => handleChange('categoria_id', value)}
                style={styles.picker}
              >
                <Picker.Item label="Select a category" value="" />
                {initialData.categorias?.map(cat => (
                  <Picker.Item key={cat.id} label={cat.nombre} value={cat.id} />
                ))}
              </Picker>
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Available:</Text>
              <Switch
                value={formData.disponible}
                onValueChange={(value) => handleChange('disponible', value)}
              />
            </View>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <Modal
      visible={isOpen}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>&times;</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{getTitle()}</Text>
          {isDeleteConfirmation ? (
            <View style={styles.confirmationContent}>
              <Text>Are you sure? This action cannot be undone.</Text>
              <View style={styles.confirmationButtons}>
                <TouchableOpacity onPress={handleDeleteClick} style={styles.btnDelete}>
                  <Text style={styles.btnText}>Delete</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onClose} style={styles.btnCancel}>
                  <Text style={styles.btnText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              {renderFormFields()}
              <TouchableOpacity onPress={handleSubmit} style={styles.btnSubmit}>
                <Text style={styles.btnText}>Save Changes</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    maxHeight: '80%',
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 5,
  },
  closeText: {
    fontSize: 24,
    color: '#000',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  formGroup: {
    marginBottom: 15,
  },
  label: {
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  confirmationContent: {
    alignItems: 'center',
  },
  confirmationButtons: {
    flexDirection: 'row',
    marginTop: 20,
  },
  btnDelete: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  btnCancel: {
    backgroundColor: '#6c757d',
    padding: 10,
    borderRadius: 5,
  },
  btnSubmit: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
  },
});