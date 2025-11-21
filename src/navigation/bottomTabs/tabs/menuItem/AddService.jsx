import { View, Text, TouchableOpacity, StyleSheet, } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';



const AddService = () => {

  const navigation = useNavigation();

  return (
    <View style={styles.container}>



      <View>
        <View style={styles.containerNav}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}>

            <Icon name={'close'} size={30} color="#000" />
          </TouchableOpacity>

          <Text style={styles.title}>Service Packs</Text>

          <View style={styles.iconPlaceholder} />
        </View>



      </View>
    </View>
  )
}

export default AddService


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  containerNav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 12,
  },

  icon: {
    width: 25,
    height: 25,
    tintColor: "#000",
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  iconPlaceholder: {
    width: 25,
    height: 25,
  },

});