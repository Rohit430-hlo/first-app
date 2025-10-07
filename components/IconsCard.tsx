import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const IconsCard = () => {
  return (
    <View style={styles.container}>
        <Text style={styles.heading}>Popular Categories</Text>
      <ScrollView 
        horizontal={true} 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContainer}
      >
        <View style={styles.card}>
          <FontAwesome6 name="chair" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <FontAwesome5 name="tv" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <MaterialCommunityIcons name="sofa" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <FontAwesome6 name="chair" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <FontAwesome5 name="tv" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <MaterialCommunityIcons name="sofa" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <FontAwesome6 name="chair" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <FontAwesome5 name="tv" size={32} color="black" />
        </View>
        <View style={styles.card}>
          <MaterialCommunityIcons name="sofa" size={32} color="black" />
        </View>
      </ScrollView>
    </View>
  )
}

export default IconsCard

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  heading:{
    fontSize:18,
    fontWeight:'700',
    color:'#333',
     marginBottom: 10,      
    marginLeft: 10,  
    letterSpacing: 0.5,
  },
  scrollContainer: {
    paddingHorizontal: 10,
  },
  card: {
    width: 80,
    height: 80,
    marginRight: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
