// import React, { useRef, useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   SafeAreaView,
//   StyleSheet,
//   TouchableOpacity,
//   Image,
//   StatusBar,
//   ScrollView,
//   FlatList,
//   Dimensions,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const WINDOW_WIDTH = Dimensions.get('window').width;

// const items = [
//   { icon: 'wallet', title: 'Mobile\nRecharge' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'DTH Recharge' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Electricity Bill' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Bill Payment' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Uppcl\nPayment' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'OTT\nSubscription' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'PAN Card\nNSDL' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'LIC Premium' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'E-Gift Card' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'DTH\nConnection' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Digi Gold' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Airtel CMS' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'FingPay CMS' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Solar\nConnection' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Ayush Pay' },
// ];

// const banking = [
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Aadhaar\nWithdraw' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Mini\nStatement' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Balance\nEnquiry' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Withdraw\nBalance' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Mini ATM' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Money\nTransfer' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Aadhaar Pay' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'TaxFiling' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Loan' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Digi Khata' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Bank Account' },
// ];

// const collect = [
//   { image: require('../../../assets/aadhaarPay.png'), title: 'QR Code' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'M POS' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Khata' },
// ];

// const insurance = [
//   { image: require('../../../assets/aadhaarPay.png'), title: '2 Wheeler' },
//   { image: require('../../../assets/aadhaarPay.png'), title: '4 Wheeler' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Health' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Personal\nAccident' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Hospital Cash' },
// ];

// const travel = [
//   { image: require('../../../assets/aadhaarPay.png'), title: 'IRCTC' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Bus' },
// ];

// const register = [
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Ayushman\nBharat' },
//   { image: require('../../../assets/aadhaarPay.png'), title: 'Bank CSP' },
// ];

// const Home = () => {
//   const navigation = useNavigation();
//   const flatRef = useRef(null);
//   const [index, setIndex] = useState(0);

//   const images = [
//     { id: 1, img: require('../../../assets/banner1.jpeg') },
//     { id: 2, img: require('../../../assets/banner2.jpeg') },
//   ];

//   // Carousel 
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex(prev => {
//         const nextIndex = (prev + 1) % images.length;
//         if (flatRef.current && flatRef.current.scrollToIndex) {
//           flatRef.current.scrollToIndex({ index: nextIndex, animated: true });
//         }
//         return nextIndex;
//       });
//     }, 2500);

//     return () => clearInterval(timer);
//   }, []);

//   const renderGrid = (data, section) => {
//     return (
//       <View style={styles.gridWrap}>
//         {data.map((item, i) => (
//           <TouchableOpacity
//             key={i.toString()}
//             style={styles.box}
//             onPress={() => {
//               navigation.navigate('Alert', { title: item.title })
//               if (section === 'banking') {
//                 navigation.navigate('Alert');
//               } else if (section === 'utility') {
//                 navigation.navigate('Alert', { title: item.title });
//               } else if (section === 'collect') {
//                 navigation.navigate('Alert', { title: item.title });
//               } else if (section === 'insurance') {
//                 navigation.navigate('Alert', { title: item.title });
//               } else if (section === 'travel') {
//                 navigation.navigate('Alert', { title: item.title });
//               } else if (section === 'register') {
//                 navigation.navigate('Alert', { title: item.title });
//               }
//             }}
//           >
//             <Image source={item.image} style={styles.utilityTextIcon} />
//             <Text style={styles.utilityText}>{item.title}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <StatusBar backgroundColor="#001082" barStyle="default" />
//       <ScrollView showsVerticalScrollIndicator={false}>
//         {/* Header */}
//         <View style={styles.container}>
//           <View style={styles.containerNav}>
//             <View style={styles.containerItems}>
//               <Text style={styles.containerItemsChil}>Balance</Text>
//               <Text style={styles.containerItemsChil}>₹4000.00</Text>
//             </View>

//             <View style={styles.containerItems}>
//               <Image source={require('../../../assets/logo.webp')} style={{ width: 90, height: 30, tintColor: '#fff' }} />
//             </View>

//             <View style={styles.containerItems}>
//               <TouchableOpacity>
//                 <Icon name='notifications' size={30} color='#fff' />
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>

//         {/* Top Tabs */}
//         <View style={styles.topTab}>
//           <View style={styles.topTabItem}>

//             <TouchableOpacity onPress={() => navigation.navigate('WattelTop')}>
//               <Icon name="wallet" size={26} color="#fff" />
//             </TouchableOpacity>
//             <Text style={styles.topTabText}>Top Up</Text>
//           </View>
//           <View style={styles.topTabItem}>
//             <TouchableOpacity onPress={() => navigation.navigate('WattelTop')}>
//               <Icon name="wallet" size={26} color="#fff" />
//             </TouchableOpacity>
//             <Text style={styles.topTabText}>Settlement</Text>
//           </View>
//           <View style={styles.topTabItem}>
//             <TouchableOpacity onPress={() => navigation.navigate('WattelTop')}>
//               <Icon name="wallet" size={26} color="#fff" />
//             </TouchableOpacity>
//             <Text style={styles.topTabText}>QR Code</Text>
//           </View>
//           <View style={styles.topTabItem}>
//             <TouchableOpacity onPress={() => navigation.navigate('WattelTop')}>
//               <Icon name="wallet" size={26} color="#fff" />
//             </TouchableOpacity>
//             <Text style={styles.topTabText}>Ledger</Text>
//           </View>
//         </View>

//         {/* Utility Services */}
//         <View style={styles.card}>
//           <View style={styles.cardNav}>
//             <Text style={styles.cardNavheading}>Utility Services</Text>
//             <Image style={styles.pinIcon} source={require('../../../assets/push-pin.png')} />
//           </View>
//           {renderGrid(items, 'utility')}
//         </View>

//         {/* Slider */}
//         <View style={styles.slider}>
//           <FlatList
//             data={images}
//             ref={flatRef}
//             horizontal
//             pagingEnabled
//             showsHorizontalScrollIndicator={false}
//             keyExtractor={(item) => item.id.toString()}
//             renderItem={({ item }) => (
//               <Icon name={item.icon} size={40} color="#000" style={styles.sliderImg} />
//             )}
//             getItemLayout={(data, index) => ({
//               length: 140,
//               offset: 140 * index,
//               index,
//             })}
//           />
//         </View> 

//         {/* Banking */}
//         <View style={styles.cardBanking}>
//           <View style={styles.cardNav}>
//             <Text style={styles.cardNavheading}>Banking</Text>
//             <Image style={styles.pinIcon} source={require('../../../assets/pin.png')} />
//           </View>
//           {renderGrid(banking, 'banking')}
//         </View>

//         {/* Banner */}
//         <View style={styles.banner}>
//           <TouchableOpacity>
//             <Image style={styles.bannerImg} source={require('../../../assets/banner1.jpeg')} />
//           </TouchableOpacity>
//         </View>

//         {/* Collect Payment */}
//         <View style={styles.cardCollect}>
//           <View style={styles.cardNav}>
//             <Text style={styles.cardNavheading}>Collect Payment</Text>
//             <Image style={styles.pinIcon} source={require('../../../assets/pin.png')} />
//           </View>
//           {renderGrid(collect, 'collect')}
//         </View>

//         {/* Insurance */}
//         <View style={styles.cardInsurance}>
//           <View style={styles.cardNav}>
//             <Text style={styles.cardNavheading}>Insurance</Text>
//             <Image style={styles.pinIcon} source={require('../../../assets/pin.png')} />
//           </View>
//           {renderGrid(insurance, 'insurance')}
//         </View>

//         {/* Travel */}
//         <View style={styles.cardTravel}>
//           <View style={styles.cardNav}>
//             <Text style={styles.cardNavheading}>Travel</Text>
//             <Image style={styles.pinIcon} source={require('../../../assets/pin.png')} />
//           </View>
//           {renderGrid(travel, 'travel')}
//         </View>

//         {/* Registration */}
//         <View style={styles.cardRegister}>
//           <View style={styles.cardNav}>
//             <Text style={styles.cardNavheading}>Registration</Text>
//             <Image style={styles.pinIcon} source={require('../../../assets/pin.png')} />
//           </View>
//           {renderGrid(register, 'register')}
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default Home;

// const styles = StyleSheet.create({
//   container: {
//     backgroundColor: '#001082',
//   },

//   containerNav: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     padding: 20,
//     alignItems: 'center',
//   },

//   containerItems: {
//     alignItems: 'center',
//   },

//   containerItemsChil: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 15,
//   },

//   topTab: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     backgroundColor: '#001082',
//     height: 110,
//   },

//   topTabImg: {
//     width: 20,
//     height: 20,
//     marginBottom: 7,
//     tintColor: '#fff',
//   },

//   topTabItem: {
//     alignItems: 'center',
//   },

//   topTabText: {
//     color: '#fff',
//     fontWeight: '500',
//     fontSize: 14,
//   },

//   card: {
//     backgroundColor: '#fff',
//     width: '90%',
//     alignSelf: 'center',
//     borderRadius: 10,
//     elevation: 4,
//     marginTop: -40,
//     paddingBottom: 10,
//   },

//   banner: {
//     width: '100%',
//     marginTop: 20,
//     height: 160,
//   },

//   bannerImg: {
//     width: '98%',
//     height: 140,
//   },

//   cardNav: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 12,
//     position: 'relative',
//   },

//   cardNavheading: {
//     fontSize: 17,
//     fontWeight: '600',
//     color: '#000',
//   },

//   pinIcon: {
//     position: 'absolute',
//     right: 15,
//     width: 18,
//     height: 18,
//     tintColor: '#001082',
//   },

//   gridWrap: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'flex-start',
//     paddingHorizontal: 10,
//   },

//   box: {
//     width: '25%',
//     alignItems: 'center',
//     marginVertical: 10,
//     paddingVertical: 6,
//   },

//   utilityTextIcon: {
//     width: 32,
//     height: 32,
//     tintColor: '#001082',
//   },

//   utilityText: {
//     fontSize: 12,
//     textAlign: 'center',
//     marginTop: 6,
//     color: '#000',
//     fontWeight: '500',
//     lineHeight: 17,
//   },

//   slider: {
//     marginTop: 20,
//     width: '100%',
//     height: 160,
//     backgroundColor: '#001082',
//   },

//   sliderImg: {
//     width: WINDOW_WIDTH,
//     height: 140,
//     resizeMode: 'cover',
//     alignSelf: 'center',
//   },

//   cardBanking: {
//     backgroundColor: '#fff',
//     width: '98%',
//     alignSelf: 'center',
//     borderRadius: 4,
//     elevation: 4,
//     marginTop: 20,
//     paddingBottom: 10,
//   },

//   cardCollect: {
//     backgroundColor: '#fff',
//     width: '98%',
//     alignSelf: 'center',
//     borderRadius: 4,
//     elevation: 4,
//     marginTop: 20,
//     paddingBottom: 10,
//   },

//   cardInsurance: {
//     backgroundColor: '#fff',
//     width: '98%',
//     alignSelf: 'center',
//     borderRadius: 4,
//     elevation: 4,
//     marginTop: 20,
//     paddingBottom: 10,
//   },

//   cardTravel: {
//     backgroundColor: '#fff',
//     width: '98%',
//     alignSelf: 'center',
//     borderRadius: 4,
//     elevation: 4,
//     marginTop: 20,
//     paddingBottom: 10,
//   },

//   cardRegister: {
//     backgroundColor: '#fff',
//     width: '98%',
//     alignSelf: 'center',
//     borderRadius: 4,
//     elevation: 4,
//     marginTop: 20,
//     paddingBottom: 10,
//   },
// });
























import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const WINDOW_WIDTH = Dimensions.get('window').width;

const topTabs = [
  { title: 'Top Up', icon: 'wallet', route: 'WattelTop' },
  { title: 'Settlement', icon: 'payments', route: 'BankSettlement' },
  { title: 'QR Code', icon: 'qr-code-scanner', route: 'QrScreen' },
  { title: 'Ledger', icon: 'description', route: 'LedgerScreen' },
];


// ITEMS WITH ICONS
const items = [
  { icon: 'wallet', title: 'Mobile\nRecharge' },
  { icon: 'tv', title: 'DTH Recharge' },
  { icon: 'flash-on', title: 'Electricity Bill' },
  { icon: 'receipt', title: 'Bill Payment' },
  { icon: 'payments', title: 'Uppcl\nPayment' },
  { icon: 'ondemand-video', title: 'OTT\nSubscription' },
  { icon: 'credit-card', title: 'PAN Card\nNSDL' },
  { icon: 'policy', title: 'LIC Premium' },
  { icon: 'card-giftcard', title: 'E-Gift Card' },
  { icon: 'satellite', title: 'DTH\nConnection' },
  { icon: 'account-balance-wallet', title: 'Digi Gold' },
  { icon: 'account-balance', title: 'Airtel CMS' },
  { icon: 'account-tree', title: 'FingPay CMS' },
  { icon: 'solar-power', title: 'Solar\nConnection' },
  { icon: 'health-and-safety', title: 'Ayush Pay' },
];

const banking = [
  { icon: 'touch-app', title: 'Aadhaar\nWithdraw' },
  { icon: 'list', title: 'Mini\nStatement' },
  { icon: 'account-balance', title: 'Balance\nEnquiry' },
  // { icon: 'money', title: 'Withdraw\nBalance' },
  { icon: 'atm', title: 'Mini ATM' },
  { icon: 'send', title: 'Money\nTransfer' },
  { icon: 'fingerprint', title: 'Aadhaar Pay' },
  // { icon: 'description', title: 'TaxFiling' },
  // { icon: 'note', title: 'Digi Khata' },
  { icon: 'account-balance-wallet', title: 'Bank Account' },
];

const collect = [
  { icon: 'qr-code', title: 'QR Code' },
  { icon: 'point-of-sale', title: 'M POS' },
  { icon: 'book', title: 'Khata' },
];

const insurance = [
  { icon: 'two-wheeler', title: '2 Wheeler' },
  { icon: 'directions-car', title: '4 Wheeler' },
  { icon: 'healing', title: 'Health' },
  { icon: 'security', title: 'Personal\nAccident' },
  { icon: 'local-hospital', title: 'Hospital Cash' },
  { icon: 'trending-up', title: 'Loan' },

];

const travel = [
  { icon: 'train', title: 'IRCTC' },
  { icon: 'directions-bus', title: 'Bus' },
];

const register = [
  { icon: 'health-and-safety', title: 'Ayushman\nBharat' },
  { icon: 'account-balance', title: 'Bank CSP' },
];

// SECTION HEADER
const SectionHeader = ({ heading }) => (
  <View style={styles.cardNav}>
    <View style={{ width: 25 }} />
    <Text style={styles.cardNavheading}>{heading}</Text>
    <Icon name="push-pin" size={20} color="#001082" style={styles.pinIcon} />
  </View>
);

const Home = () => {
  const navigation = useNavigation();
  const flatRef = useRef(null);
  const [index, setIndex] = useState(0);

  const images = [
    { id: 1, img: require('../../../assets/banner1.jpeg') },
    { id: 2, img: require('../../../assets/banner1.jpeg') },
  ];


  // AUTO SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => {
        const nextIndex = (prev + 1) % images.length;
        if (flatRef.current?.scrollToIndex) {
          flatRef.current.scrollToIndex({ index: nextIndex, animated: true });
        }
        return nextIndex;
      });
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  // GRID
  const renderGrid = (data, section) => {
    return (
      <View style={styles.gridWrap}>
        {data.map((item, i) => (
          <TouchableOpacity
            key={i.toString()}
            style={styles.box}
            onPress={() => navigation.navigate("Alert", { title: item.title })}
          >
            {item.icon ? (
              <Icon name={item.icon} size={30} color="#001082" />
            ) : (
              <Image source={item.image} style={styles.utilityTextIcon} />
            )}

            <Text style={styles.utilityText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar backgroundColor="#001082" barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.container}>
          <View style={styles.containerNav}>
            <View style={styles.containerItems}>
              <Text style={styles.containerItemsChil}>Balance</Text>
              <Text style={styles.containerItemsChil}>₹4000.00</Text>
            </View>

            <View style={styles.containerItems}>
              <Image
                source={require('../../../assets/logo.webp')}
                style={{ width: 90, height: 30, tintColor: '#fff' }}
              />
            </View>

            <View style={styles.containerItems}>
              <TouchableOpacity>
                <Icon name='notifications' size={30} color='#fff' />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* TOP TABS */}
        <View style={styles.topTab}>
          {topTabs.map((item, i) => (
            <View key={i} style={styles.topTabItem}>
              <TouchableOpacity onPress={() => navigation.navigate(item.route)}>
                <Icon name={item.icon} size={26} color="#fff" />
              </TouchableOpacity>

              <Text style={styles.topTabText}>{item.title}</Text>
            </View>
          ))}
        </View>



        {/* UTILITY SERVICES */}
        <View style={styles.card}>
          <SectionHeader heading="Utility Services" />
          {renderGrid(items, 'utility')}
        </View>

        {/* BANNER */}
        <View style={styles.banner}>
          <TouchableOpacity>
            <Image style={styles.bannerImg} source={require('../../../assets/banner1.jpeg')} />
          </TouchableOpacity>
        </View>


        {/* BANKING */}
        <View style={styles.cardBanking}>
          <SectionHeader heading="Banking" />
          {renderGrid(banking, 'banking')}
        </View>


        {/* SLIDER */}
        <FlatList
          data={images}
          ref={flatRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Image source={item.img} style={styles.sliderImg} />
          )}
          getItemLayout={(data, index) => ({
            length: WINDOW_WIDTH,
            offset: WINDOW_WIDTH * index,
            index,
          })}
        />


        {/* COLLECT PAYMENT */}
        <View style={styles.cardCollect}>
          <SectionHeader heading="Collect Payment" />
          {renderGrid(collect, 'collect')}
        </View>

        {/* INSURANCE */}
        <View style={styles.cardInsurance}>
          <SectionHeader heading="Insurance" />
          {renderGrid(insurance, 'insurance')}
        </View>

        {/* TRAVEL */}
        <View style={styles.cardTravel}>
          <SectionHeader heading="Travel" />
          {renderGrid(travel, 'travel')}
        </View>

        {/* REGISTER */}
        <View style={styles.cardRegister}>
          <SectionHeader heading="Registration" />
          {renderGrid(register, 'register')}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#001082',
  },
  containerNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    alignItems: 'center',
  },
  containerItems: { alignItems: 'center' },
  containerItemsChil: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  topTab: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#001082',
    height: 110,
  },
  topTabItem: { alignItems: 'center' },
  topTabText: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 14,
  },

  card: {
    backgroundColor: '#fff',
    width: '90%',
    alignSelf: 'center',
    borderRadius: 10,
    elevation: 4,
    marginTop: -40,
    paddingBottom: 10,
  },

  banner: {
    width: '100%',
    marginTop: 20,  
    marginBottom: -20,
    height: 160,
  },

  
  bannerImg: {
    width: '98%',
    height: 140,
  },

  cardNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    position: 'relative',
  },

  cardNavheading: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },

  pinIcon: {
    position: 'absolute',
    right: 15,
  },

  gridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
  },

  box: {
    width: '25%',
    alignItems: 'center',
    marginVertical: 10,
    paddingVertical: 6,
  },

  utilityTextIcon: {
    width: 32,
    height: 32,
    tintColor: '#001082',
  },

  utilityText: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
    color: '#000',
    fontWeight: '500',
    lineHeight: 17,
  },

  slider: {
    marginTop: 20,
    width: '100%',
    height: 160,
    backgroundColor: '#001082',
  },

  sliderImg: {
    width: WINDOW_WIDTH,
    height: 150,
    resizeMode: 'cover',
    borderRadius: 10,
    marginTop: 20,
  },

  cardBanking: {
    backgroundColor: '#fff',
    width: '98%',
    alignSelf: 'center',
    borderRadius: 4,
    elevation: 4,
    marginTop: 20,
    paddingBottom: 10,
  },

  cardCollect: {
    backgroundColor: '#fff',
    width: '98%',
    alignSelf: 'center',
    borderRadius: 4,
    elevation: 4,
    marginTop: 20,
    paddingBottom: 10,
  },

  cardInsurance: {
    backgroundColor: '#fff',
    width: '98%',
    alignSelf: 'center',
    borderRadius: 4,
    elevation: 4,
    marginTop: 20,
    paddingBottom: 10,
  },

  cardTravel: {
    backgroundColor: '#fff',
    width: '98%',
    alignSelf: 'center',
    borderRadius: 4,
    elevation: 4,
    marginTop: 20,
    paddingBottom: 10,
  },

  cardRegister: {
    backgroundColor: '#fff',
    width: '98%',
    alignSelf: 'center',
    borderRadius: 4,
    elevation: 4,
    marginTop: 20,
    paddingBottom: 10,
  },
});

