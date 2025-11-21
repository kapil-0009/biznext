import { View, Text, Image, StyleSheet, Dimensions, FlatList, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native'
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';


const WINDOW_WIDTH = Dimensions.get('window').width;
const H_PADDING = 20;
const GAP = 12;
const ITEM_WIDTH = (WINDOW_WIDTH - (H_PADDING * 1) - GAP) / 1;

const data = [
  { id: '1', title: 'Today', },
  { id: '2', title: 'Yesterday', },
  { id: '3', title: 'Week', },
  { id: '4', title: 'Month', },
  { id: '5', title: 'Last Month', },
];

const Dashboard = () => {

  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState('icon1');

  const renderItem = ({ item, index }) => {
    const isSelected = selected === item.id;

    return (
      <TouchableOpacity
        style={[
          styles.card,
          {
            width: ITEM_WIDTH,
            marginRight: index % 2 === 0 ? GAP : 0,
            backgroundColor: isSelected ? "#001082" : "#fff"
          }
        ]}
        // activeOpacity={0.1}
        onPress={() => setSelected(item.id)}
      >


        <Text
          style={[
            styles.cardTitle,
            { color: isSelected ? "#fff" : "#000" }
          ]}
        >
          {item.title}
        </Text>
      </TouchableOpacity>
    );
  };
  return (

    <ScrollView>
      <SafeAreaView />
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View style={styles.containerItems}>
          <Image source={require('../../../assets/logo.webp')} style={{ width: 90, height: 30, }} />
        </View>

        <View style={styles.bigCard}>
          {data.map((item) => {
            const isSelected = selected === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.singleFilter,
                  { backgroundColor: isSelected ? "#001082" : "#fff" }
                ]}
                onPress={() => setSelected(item.id)}
              >
                <Text
                  style={[
                    styles.filterText,
                    { color: isSelected ? "#fff" : "#000" }
                  ]}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>


        <View style={styles.income}>

          <View style={styles.incomeItem}>
            <Text style={styles.incomeItemText}>Total Income</Text>
            <Text style={styles.incomeItemPrice}>0.0</Text>
          </View>

          <View style={styles.incomeItem}>
            <Text style={styles.incomeItemText}>Valume</Text>
            <Text style={styles.incomeItemPrice}>0.0</Text>
          </View>

          <View style={styles.incomeItem}>
            <Text style={styles.incomeItemText}>Count</Text>
            <Text style={styles.incomeItemPrice}>0.0</Text>
          </View>

        </View>


      </View>
      <SafeAreaView />
    </ScrollView>

  )
}

export default Dashboard

const styles = StyleSheet.create({
  containerItems: {
    marginTop: 20,
  },


  bigCard: {
    flexDirection: "row",
    // justifyContent: "space-between",
    // alignItems: "center",
    marginTop: 20,
    // marginHorizontal: 20,
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    boxShadow: "0 0 3 #00000029",

  },

  singleFilter: {
    paddingVertical: 8,
    paddingHorizontal: 10,
  },

  filterText: {
    fontSize: 13,
    fontWeight: "600",
  },

  income: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    gap: 12,
  },

  incomeItem: {
    justifyContent: "center",

    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    width: 110,
    height: 80,
    backgroundColor: "#c7cfffff",
    boxShadow: "0 2 6 #00000029",
  },

  incomeItemText: {
    fontSize: 12,
    paddingBottom: 15,
    color: "#000080",
  },

  incomeItemPrice: {
    fontSize: 14,
    fontWeight: "800",
    color: "#000080",
  },


  container: {
    marginTop: 30,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "flex-strat",
    // alignItems: "center",
  },

  leftText: {
    fontSize: 16,
    fontWeight: "500",
  },

  iconRow: {
    flexDirection: 'row',
    gap: 15,
  },

  icon: {
    width: 30,
    height: 30,
    tintColor: "#454444ff",
  },

  activeIcon: {
    tintColor: "#001082",
    width: 30,
    height: 30,
  },

  centerText: {
    textAlign: "center",
    fontSize: 16,
    marginTop: 20,
    fontWeight: "600",
  },


});


