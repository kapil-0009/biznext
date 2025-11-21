import { View, Text, TouchableOpacity, StyleSheet, FlatList, Dimensions } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';

const WINDOW_WIDTH = Dimensions.get('window').width;
const H_PADDING = 20;
const GAP = 12;
const ITEM_WIDTH = (WINDOW_WIDTH - (H_PADDING * 2) - GAP) / 2;

const data = [
    { id: '1', title: 'Virtual Account', iconType: 'Feather', icon: 'server' },
    { id: '2', title: 'Bank Deposit', iconType: 'Ionicons', icon: 'cloud-upload-outline' },
    { id: '3', title: 'Credit Card', iconType: 'MaterialIcons', icon: 'credit-card' },
    { id: '4', title: 'Wallet', iconType: 'Ionicons', icon: 'wallet-outline' },
    { id: '5', title: 'Internet Banking', iconType: 'Feather', icon: 'globe' },
    { id: '6', title: 'QR Code', iconType: 'MaterialCommunityIcons', icon: 'qrcode-scan' },
];

const WattelTop = () => {
    const navigation = useNavigation();
    const [selected, setSelected] = useState(null);

    const getIcon = (item, color) => {
        switch (item.iconType) {
            case 'Feather':
                return <Feather name={item.icon} size={40} color={color} />;
            case 'Ionicons':
                return <Ionicons name={item.icon} size={40} color={color} />;
            case 'MaterialIcons':
                return <MaterialIcons name={item.icon} size={40} color={color} />;
            case 'MaterialCommunityIcons':
                return <MCIcon name={item.icon} size={40} color={color} />;
            default:
                return null;
        }
    };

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
                onPress={() => setSelected(item.id)}
            >
                {getIcon(item, isSelected ? "#fff" : "#001082")}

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
        <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>

            <View style={styles.containerNav}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="close" size={28} color="#000" />
                </TouchableOpacity>

                <Text style={styles.title}>Wallet Topup</Text>

                <View style={{ width: 25 }} />
            </View>

            <Text style={styles.paymentOptions}>Payment Options</Text>

            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(i) => i.id}
                numColumns={2}
                scrollEnabled={false}
                contentContainerStyle={{
                    paddingHorizontal: H_PADDING,
                    paddingTop: 10,
                }}
            />

            

            <TouchableOpacity style={styles.btn}>
                <Text style={styles.btnText}>Next</Text>
            </TouchableOpacity>
        </View>
    );
};

export default WattelTop;

const styles = StyleSheet.create({
    containerNav: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10,
        paddingVertical: 12,
    },

    title: {
        fontSize: 18,
        fontWeight: "600",
    },

    paymentOptions: {
        fontSize: 20,
        fontWeight: '800',
        padding: 15,
    },

    card: {
        borderRadius: 8,
        paddingVertical: 25,
        paddingHorizontal: 10,
        alignItems: "flex-start",
        marginBottom: 12,
        elevation: 3,
    },

    cardTitle: {
        fontSize: 14,
        marginTop: 15,
    },

    btn: {
        width: '25%',
        backgroundColor: '#001082',
        padding: 10,
        borderRadius: 4,
        alignSelf: 'flex-end',
        marginRight: 20,
        marginBottom: 170,
    },

    btnText: {
        color: '#fff',
        textAlign: 'center',
    },
});























// import { 
//     View, 
//     Text, 
//     TouchableOpacity, 
//     Image, 
//     StyleSheet, 
//     FlatList, 
//     Dimensions 
// } from 'react-native';
// import React, { useState } from 'react';
// import { useNavigation } from '@react-navigation/native';

// const WINDOW_WIDTH = Dimensions.get('window').width;
// const H_PADDING = 20;
// const GAP = 12;
// const ITEM_WIDTH = (WINDOW_WIDTH - (H_PADDING * 2) - GAP) / 2;

// const data = [
//     { id: '1', title: 'Virtual Account', image: require('../../assets/virtual-acc.png') },
//     { id: '2', title: 'Bank Deposit', image: require('../../assets/bank-deposit.png') },
//     { id: '3', title: 'Credit Card', image: require('../../assets/credit-card.png') },
//     { id: '4', title: 'Wallet', image: require('../../assets/wallet.png') },
//     { id: '5', title: 'Internet Banking', image: require('../../assets/internet.png') },
//     { id: '6', title: 'QR Code', image: require('../../assets/qr-code.png') },
// ];

// const WattelTop = () => {
//     const navigation = useNavigation();
//     const [selected, setSelected] = useState(null);

//     const handleClose = () => navigation.goBack();

//     const renderItem = ({ item, index }) => {
//         const isSelected = selected === item.id;

//         return (
//             <TouchableOpacity
//                 style={[
//                     styles.card,
//                     {
//                         width: ITEM_WIDTH,
//                         marginRight: index % 2 === 0 ? GAP : 0,
//                         backgroundColor: isSelected ? "#001082" : "#fff"
//                     }
//                 ]}
//                 activeOpacity={0.8}
//                 onPress={() => setSelected(item.id)}
//             >
//                 <Image
//                     source={item.image}
//                     style={[
//                         styles.cardImage,
//                         { tintColor: isSelected ? "#fff" : "#001082" }
//                     ]}
//                 />

//                 <Text
//                     style={[
//                         styles.cardTitle,
//                         { color: isSelected ? "#fff" : "#000" }
//                     ]}
//                 >
//                     {item.title}
//                 </Text>
//             </TouchableOpacity>
//         );
//     };

//     return (
//         <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>

//             {/* Header */}
//             <View style={styles.containerNav}>
//                 <TouchableOpacity onPress={handleClose}>
//                     <Image source={require('../../assets/cross.png')} style={styles.icon} />
//                 </TouchableOpacity>

//                 <Text style={styles.title}>Wallet Topup</Text>

//                 <View style={styles.iconPlaceholder} />
//             </View>

//             {/* Payment Options */}
//             <Text style={styles.paymentOptions}>Payment Options</Text>

//             {/* Grid */}
//             <View style={styles.wrap}>
//                 <FlatList
//                     data={data}
//                     keyExtractor={(i) => i.id}
//                     renderItem={renderItem}
//                     numColumns={2}
//                     scrollEnabled={false}
//                     contentContainerStyle={{
//                         paddingHorizontal: H_PADDING,
//                         paddingTop: 10,
//                         paddingBottom: 0
//                     }}
//                 />
//             </View>

//             {/* Button */}
//             <TouchableOpacity style={styles.btn}>
//                 <Text style={styles.btnText}>Next</Text>
//             </TouchableOpacity>

//         </View>
//     );
// };

// export default WattelTop;

// const styles = StyleSheet.create({
//     containerNav: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         paddingHorizontal: 10,
//         paddingVertical: 12,
//     },

//     icon: {
//         width: 25,
//         height: 25,
//         tintColor: "#000",
//     },

//     title: {
//         fontSize: 18,
//         fontWeight: "600",
//     },

//     iconPlaceholder: {
//         width: 25,
//         height: 25,
//     },

//     paymentOptions: {
//         fontSize: 20,
//         fontWeight: '800',
//         padding: 15,
//     },

//     wrap: {
//         marginTop: 16,
//     },

//     card: {
//         backgroundColor: '#fff',
//         borderRadius: 8,
//         paddingVertical: 25,
//         paddingHorizontal: 10,
//         alignItems: "flex-start",
//         marginBottom: 12,
//         elevation: 3,
//     },

//     cardImage: {
//         width: 40,
//         height: 40,
//         marginBottom: 10,
//         tintColor: '#001082',
//         marginTop: -10,
//     },

//     cardTitle: {
//         fontSize: 14,
//         marginTop: 15,
//     },

//     btn: {
//         width: '25%',
//         backgroundColor: '#001082',
//         padding: 10,
//         borderRadius: 4,
//         alignSelf: 'flex-end',
//         marginTop: 20,
//         marginRight: 20,
//     },

//     btnText: {
//         color: '#fff',
//         fontWeight: '400',
//         textAlign: 'center',
//     },
// });
