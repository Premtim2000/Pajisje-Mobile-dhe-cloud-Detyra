import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Button,
} from 'react-native';

export type ProductsType = {
  id: string;
  name: string;
  attributes: {
    color: string;
    size: string;
  };
};

const MainScreen = ({ navigation }: any) => {
  const [products, setProducts] = useState<ProductsType[]>([
    {
      id: '1',
      name: 'Product 1',
      attributes: {
        color: 'red',
        size: 'large',
      },
    },
    {
      id: '2',
      name: 'Product 2',
      attributes: {
        color: 'orange',
        size: 'large',
      },
    },
    {
      id: '3',
      name: 'Product 3',
      attributes: {
        color: 'blue',
        size: 'large',
      },
    },
  ]);

  const addItem = (newItem: ProductsType) => {
    setProducts(prevItem => [...prevItem, newItem]);
  };

  const updateItem = (updatedItem: ProductsType) => {
    setProducts(prevItems =>
      prevItems.map(item => (item.id === updatedItem.id ? updatedItem : item)),
    );
  };

  const deleteItem = (id: string) => {
    setProducts(prevItems => prevItems.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Products</Text>
        <Button
          title="Add Item"
          onPress={() => navigation.navigate('AddItem', { addItem })}
          color="#007AFF"
        />
      </View>
      <FlatList
        data={products}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() =>
              navigation.navigate('Detail', {
                item,
                updateItem,
                deleteItem,
              })
            }
          >
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemSub}>
              Color: {item.attributes.color}, Size: {item.attributes.size}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingTop: 16 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  item: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  itemName: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  itemSub: {
    fontSize: 14,
    color: '#555',
  },
});

export default MainScreen;
