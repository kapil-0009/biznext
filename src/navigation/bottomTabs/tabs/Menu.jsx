


// import { View, Text, SafeAreaView, ScrollView, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native'
// import React, { version } from 'react'
// import { useNavigation } from '@react-navigation/native';


// const data = [
//   { image: require('../../../assets/profile.png'), title: 'Profile', route:'Profile' },
//   { image: require('../../../assets/add-post.png'), title: 'Add Service', route: null },
//   { image: require('../../../assets/ledger.png'), title: 'Ledger', route: 'LedgerScreen' },
//   { image: require('../../../assets/helpCenter.png'), title: 'Help Center', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Refer & Earn', route: null },
//   { image: require('../../../assets/download.png'), title: 'Deal Sheet', route: null },
//   { image: require('../../../assets/download.png'), title: 'DownLoads', route: null },
//   { image: require('../../../assets/games.png'), title: 'Games', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Wallet Transfer', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Location Scan', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Biz Boots', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Withdraw Request', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Language', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Reward Library', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Merchant Loan', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Settings', route: null },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Logout', route: null },
// ];






// const Menu = () => {

//   const navigation = useNavigation();
//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <View style={{ flex: 1 }}>

//         <View style={styles.containerLogo}>
//           <Image
//             source={require('../../../assets/logo.webp')}
//             style={{ width: "40%", height: 50 }}
//           />
//         </View>

//         <View style={styles.line} />


//         <FlatList
//           data={data}
//           keyExtractor={(item, index) => index.toString()}
//           showsVerticalScrollIndicator={false}
//           renderItem={({ item }) => (
//             <TouchableOpacity
//               style={styles.row}
//               onPress={() => {
//                 if (item.route) {
//                   navigation.navigate(item.route);
//                 } else {
//                   console.log("Route not found for", item.title);
//                 }
//               }}
//             >
//               <Image source={item.image} style={styles.icon} />
//               <Text style={styles.text}>{item.title}</Text>
//             </TouchableOpacity>
//           )}
//         />


//         <View style={styles.version}>
//           <Text style={styles.versionText}>Version 1.0.0</Text>
//         </View>

//         <View style={styles.line2} />

//         <TouchableOpacity style={styles.terms}>
//           <Text style={styles.termsText}>Privacy Popicy . Terms of service </Text>
//         </TouchableOpacity>


//       </View>
//     </SafeAreaView>

//   )
// }

// export default Menu

// const styles = StyleSheet.create({
//   containerLogo: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingTop: 40,

//   },

//   line: {
//     height: 0.4,
//     width: "100%",
//     backgroundColor: "#000",
//     marginTop: 30,
//     marginBottom: 12,
//   },

//   row: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginLeft: 20,
//     marginTop: 3,
//     marginBottom: 20,
//     gap: 15,


//   },

//   text: {
//     color: "#000080",
//     fontSize: 14,
//     fontWeight: "500",
//   },

//   icon: {
//     width: 25,
//     height: 25,
//     marginRight: 10,
//     tintColor: "#ff862fff"

//   },

//   line2: {
//     height: 0.4,
//     width: "100%",
//     backgroundColor: "#000",
//     marginTop: 8,
//   },

//   version: {
//     alignItems: "center",
//     marginTop: 8,

//   },

//   versionText: {
//     fontSize: 13,
//   },

//   terms: {
//     alignItems: "center",
//     marginTop: 8,
//   },


//   termsText: {
//     fontSize: 11,
//     marginBottom: 10,
//   }







// })


















import { View, Text, SafeAreaView, ScrollView, StyleSheet, Image, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import MIIcon from 'react-native-vector-icons/MaterialIcons';

const data = [
  { icon: 'person', title: 'Profile', route: 'Profile' },
  { icon: 'add-circle-outline', title: 'Add Service', route: 'AddService' },
  { icon: 'receipt-long', title: 'Ledger', route: 'Ledger' },
  { icon: 'support-agent', title: 'Help Center', route: null },
  { icon: 'card-giftcard', title: 'Refer & Earn', route: null },
  { icon: 'folder', title: 'Deal Sheet', route: null },
  { icon: 'file-download', title: 'DownLoads', route: null },
  { icon: 'sports-esports', title: 'Games', route: null },
  { icon: 'account-balance-wallet', title: 'Wallet Transfer', route: null },
  { icon: 'qr-code-scanner', title: 'Location Scan', route: null },
  { icon: 'lightbulb-outline', title: 'Biz Boots', route: null },
  { icon: 'money-off', title: 'Withdraw Request', route: null },
  { icon: 'language', title: 'Language', route: null },
  { icon: 'emoji-events', title: 'Reward Library', route: null },
  { icon: 'request-quote', title: 'Merchant Loan', route: null },
  { icon: 'settings', title: 'Settings', route: null },
  { icon: 'logout', title: 'Logout', route: null },
];

const Menu = () => {

  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>

        <View style={styles.containerLogo}>
          <Image
            source={require('../../../assets/logo.webp')}
            style={{ width: "40%", height: 50 }}
          />
        </View>

        <View style={styles.line} />

        <FlatList
          data={data}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.row}
              onPress={() => {
                if (item.route) {
                  navigation.navigate(item.route);
                } else {
                  console.log("Route not found for", item.title);
                }
              }}
            >
              <MIIcon name={item.icon} size={26} color="#ff862f" />
              <Text style={styles.text}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />

        <View style={styles.version}>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>

        <View style={styles.line2} />

        <TouchableOpacity style={styles.terms}>
          <Text style={styles.termsText}>Privacy Policy · Terms of Service</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  )
}

export default Menu;

const styles = StyleSheet.create({
  containerLogo: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  line: {
    height: 0.4,
    width: "100%",
    backgroundColor: "#000",
    marginTop: 30,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 20,
    marginTop: 3,
    marginBottom: 20,
    gap: 15,
  },
  text: {
    color: "#000080",
    fontSize: 14,
    fontWeight: "500",
  },
  line2: {
    height: 0.4,
    width: "100%",
    backgroundColor: "#000",
    marginTop: 8,
  },
  version: {
    alignItems: "center",
    marginTop: 8,
  },
  versionText: {
    fontSize: 13,
  },
  terms: {
    alignItems: "center",
    marginTop: 8,
  },
  termsText: {
    fontSize: 11,
    marginBottom: 10,
  }
});
