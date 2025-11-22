import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';

const DetailScreen = ({ route, navigation }: any) => {
  const { item, updateItem, deleteItem } = route.params;
  const attributes = item.attributes;

  const [editableItem, setEditableItem] = useState({
    name: item.name,
    color: attributes?.color || '',
    size: attributes?.size || '',
  });

  const handleSave = () => {
    if (!updateItem) {
      return;
    }

    const updated = {
      ...item,
      name: editableItem.name,
      attributes: {
        ...attributes,
        color: editableItem.color,
        size: editableItem.size,
      },
    };

    updateItem(updated);
    navigation.goBack();
  };

  const handleDelete = () => {
    if (!deleteItem) {
      return;
    }

    deleteItem(item.id);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detail Screen</Text>
      <View style={styles.attributesContainer}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={editableItem.name}
          onChangeText={text => setEditableItem({ ...editableItem, name: text })}
        />
        <Text style={styles.label}>Color</Text>
        <TextInput
          style={styles.input}
          value={editableItem.color}
          onChangeText={text => setEditableItem({ ...editableItem, color: text })}
        />
        <Text style={styles.label}>Size</Text>
        <TextInput
          style={styles.input}
          value={editableItem.size}
          onChangeText={text => setEditableItem({ ...editableItem, size: text })}
        />
      </View>

      <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
          <Button title="Save" onPress={handleSave} color="#007AFF" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Delete" onPress={handleDelete} color="#FF3B30" />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  attributesContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default DetailScreen;
