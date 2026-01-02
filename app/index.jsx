import { View, Text, StyleSheet, ImageBackground, Pressable } from 'react-native'
import React from 'react'
import icedCoffee from '@/assets/images/iced-coffee.png'
import {Link} from "expo-router"

const app = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={icedCoffee}
        style={styles.imageBackground}
      >
        <Text style={styles.title}>Coffee Shop</Text>
        <Link href="/contact" style={{marginHorizontal:'auto'}} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Contact Us</Text>
          </Pressable>
        </Link>
      </ImageBackground>
    </View>
  )
}

export default app

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  imageBackground: {
    width: '100%',
    height: '100%',
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10
  },

  button: {
    height: 60,
    borderRadius: 8,
    marginTop: 17,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.75)',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10
  },

})
