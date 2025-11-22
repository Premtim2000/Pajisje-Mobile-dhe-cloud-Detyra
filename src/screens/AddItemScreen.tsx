import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const AddItemScreen = ({ navigation, route }: any) => {
  const { addItem } = route.params;
  const [data, setData] = useState({
    name: '',
    color: '',
    size: '',
  });

  const handleAddItem = () => {
    if (data.name && data.color && data.size) {
      const newItem = {
        id: Date.now().toString(),
        name: data.name,
        attributes: {
          color: data.color,
          size: data.size,
        },
      };
      addItem(newItem);
      navigation.goBack();
    }
  };

  const onChangeText = (text: string, name: string) => {
    setData({ ...data, [name]: text });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New Item</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={data.name}
        onChangeText={e => onChangeText(e, 'name')}
      />
      <TextInput
        style={styles.input}
        placeholder="Color"
        value={data.color}
        onChangeText={e => onChangeText(e, 'color')}
      />
      <TextInput
        style={styles.input}
        placeholder="Size"
        value={data.size}
        onChangeText={e => onChangeText(e, 'size')}
      />
      <Button title="Add Item" onPress={handleAddItem} />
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
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
});

export default AddItemScreen;
