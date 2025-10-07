import { View, Text, FlatList, StyleSheet, Image } from 'react-native'
import React from 'react'

const ProductCard = () => {
  const products = [
    { id: 1, name: 'Chair', image: 'https://cdn.decornation.in/wp-content/uploads/2020/07/modern-dining-table-chairs.jpg', price: 49.99 },
    { id: 2, name: 'Sofa', image: 'https://www.duroflexworld.com/cdn/shop/files/1_9.jpg?v=1746564789', price: 299.99 },
    { id: 3, name: 'TV', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThLYc78GrRv6REyaFlMmrkn8GA-a8llMpiSw&s', price: 399.99 },
    { id: 4, name: 'Lamp', image: 'https://cdn.britannica.com/88/212888-050-6795342C/study-lamp-electrical-cord.jpg', price: 19.99 },
    { id: 5, name: 'Table', image: 'https://images.pexels.com/photos/347139/pexels-photo-347139.jpeg?cs=srgb&dl=pexels-tirachard-kumtanom-112571-347139.jpg&fm=jpg', price: 129.99 },
  ]

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </View>
  )

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>New Arrivals</Text>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContainer}
        renderItem={renderItem}
      />
    </View>
  )
}

export default ProductCard

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
},
heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
    marginLeft: 10,
    letterSpacing: 0.5,
},
flatListContainer: {
    paddingHorizontal: 10,
},
card: {
      marginTop: 20,
    width: 140,       
    height: 180,     
    backgroundColor: '#fff',
    borderRadius: 15,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,     
    shadowColor: '#000', 
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    padding: 15,
  },
  image: {
    width: 100,        
    height: 100,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,    
    textAlign: 'center',
    color: '#333',
    fontWeight: '600',
  },
  price: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  }
})
