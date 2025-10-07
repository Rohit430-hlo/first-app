import { View, Text , Image } from 'react-native'
import React from 'react'
import Navbar from '../components/navbar'
import HeroSection from '@/components/HeroSection'
import IconsCard from '@/components/IconsCard'
import ProductCard from '@/components/ProductCard'

const index = () => {
  return (
    <View>   
        <Navbar/>
        <HeroSection/>
        <IconsCard/>
        <ProductCard/>
    </View>
  )
}

export default index