import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign'
import Feather from '@expo/vector-icons/Feather';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const Navbar = () => {
  return (
    <View style={styles.container}>
      
      <TouchableOpacity>
        <AntDesign name="align-center" size={24} color="black" />
      </TouchableOpacity>

      <View style={styles.centerSection}>
        <AntDesign name="bank" size={26} color="green" style={{ marginRight: 6 }} />
        <Text style={styles.title}>SVIET</Text>
      </View>

      <View style={styles.rightSection}>
        <TouchableOpacity>
          <Feather name="search" size={22} color="black" style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialCommunityIcons name="message-check-outline" size={22} color="black" />
        </TouchableOpacity>
      </View>

    </View>
  )
}

export default Navbar

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 60,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    elevation: 4, 
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  centerSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: 'black',
  },
  icon: {
    marginRight: 15,
  }
})
