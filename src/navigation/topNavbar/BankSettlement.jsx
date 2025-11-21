import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/MaterialIcons';



const BankSettlement = () => {
    const navigation = useNavigation();
    return (
        <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>

            <View style={styles.containerNav}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="close" size={28} color="#000" />
                </TouchableOpacity>
                <Text style={styles.title}>Wallet Withdraw</Text>
                <View style={styles.iconPlaceholder} />
            </View>

            <Text style={styles.bank}>Bank Accounts</Text>

            <View style={styles.wrap}>
                <View style={styles.card}>
                    <Text style={styles.bal}>Total Bal</Text>
                    <Text style={styles.price}>₹ 0.0</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.bal}>Selltement Bal</Text>
                    <Text style={styles.price}>₹ 0.0</Text>
                </View>


            </View>

            <View style={styles.wrapInput}>
                <View style={styles.searchBox}>
                    <Icon name={'search'} size={30} color="#9e9e9eff"/>
                    <TextInput
                        placeholder='Search'
                    />

                </View>
                <View>
                    <TouchableOpacity>
                        <Text style={styles.addNew}>ADD NEW</Text>
                    </TouchableOpacity>
                </View>
            </View>


        </View>
    )
}

export default BankSettlement

const styles = StyleSheet.create({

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
        tintColor: "#000000ff",
    },

    iconSearch: {
        width: 20,
        height: 20,
        tintColor: "#9e9e9eff",
    },

    title: {
        fontSize: 18,
        fontWeight: "600",
    },

    iconPlaceholder: {
        width: 25,
        height: 25,
    },


    bank: {
        fontSize: 20,
        fontWeight: '800',
        padding: 15,
    },

    wrap: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 16,
    },

    card: {
        width: '45%',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 15,
        backgroundColor: '#fff',
        elevation: 5,
    },

    bal: {
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '600',
        marginBottom: 5,
    },

    price: {
        fontSize: 14,
        textAlign: 'center',
    },

    wrapInput: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingVertical: 4,
        backgroundColor: '#fff',
        borderWidth: 0.7,
        borderRadius: 8,
        borderColor: '#1751ffff',
        marginTop: 20,
        width: "92%",
        alignSelf: 'center',

    },

    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    addNew: {
        textAlign: 'center',
        color: 'blue',
        fontWeight: '500',
        fontSize: 13,
        padding: 10,
    }




});