import { View, Text, ImageBackground, StyleSheet } from 'react-native'
import React from 'react'

const HeroSection = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri:'https://edit.org/img/blog/jzw-banner-furniture-outlet-showroom-template-editable.webp' }}
        style={styles.heroImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <Text style={styles.heading}>Welcome to SVIET</Text>
          <Text style={styles.subheading}>Empowering Your Future 🌿</Text>
        </View>
      </ImageBackground>
    </View>
  )
}

export default HeroSection

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 220, 
  },
  heroImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',   
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  heading: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  subheading: {
    color: '#f1f1f1',
    fontSize: 16,
    marginTop: 5,
    textAlign: 'center',
  },
})
