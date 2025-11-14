import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from '../components/Card';
import { Footer } from '../components/Footer';
import * as api from '../api/apiService';
import dbcafe from '../data/dbcafe.json';

const cafeInfo = {
  cafeName: "CAMPER CAFE",
  established: "2020",
  contact: {
    website: "Visita nuestra web",
    address: "123 Free Code Camp Drive"
  },
  imgCoffe: "https://cdn.freecodecamp.org/curriculum/css-cafe/coffee.jpg",
  imgDessert: "https://cdn.freecodecamp.org/curriculum/css-cafe/pie.jpg"
};

function PublicMenuPage({ navigation }) {
  const [menuData, setMenuData] = useState({ menu: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let productos = [];
        let categorias = [];

        try {
          const [productosRes, categoriasRes] = await Promise.all([
            api.getProductos(),
            api.getCategorias(),
          ]);
          productos = productosRes.records || [];
          categorias = categoriasRes.records || [];
        } catch (apiError) {
          console.log('API no disponible, usando datos locales:', apiError.message);
          // Transformar datos locales al formato esperado
          categorias = Object.keys(dbcafe.menu).map(key => ({
            id: key,
            nombre: key.charAt(0).toUpperCase() + key.slice(1),
            descripcion: `Categoría de ${key}`
          }));

          productos = Object.entries(dbcafe.menu).flatMap(([categoria, items]) =>
            items.map((item, index) => ({
              id: `${categoria}_${index}`,
              nombre: item.name,
              precio: item.price,
              categoria_nombre: categoria.charAt(0).toUpperCase() + categoria.slice(1),
              disponible: true
            }))
          );
        }

        const groupedMenu = categorias.reduce((acc, categoria) => {
          const itemsDeCategoria = productos.filter(p => p.categoria_nombre === categoria.nombre && p.disponible);

          if (itemsDeCategoria.length > 0) {
            acc[categoria.nombre.toLowerCase()] = itemsDeCategoria;
          }
          return acc;
        }, {});

        setMenuData({ ...cafeInfo, menu: groupedMenu });
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return (
    <View style={styles.loading}>
      <Text style={styles.loadingText}>Cargando menú...</Text>
    </View>
  );
  if (error) return (
    <View style={styles.error}>
      <Text style={styles.errorText}>Error al cargar el menú: {error}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.adminButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.adminButtonText}>Admin Login</Text>
        </TouchableOpacity>
      </View>
      <Card data={menuData} isAdmin={false} />
      <Footer midata={cafeInfo} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    margin: 20,
  },
  adminButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
  },
  adminButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
  },
  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },
});

export default PublicMenuPage;