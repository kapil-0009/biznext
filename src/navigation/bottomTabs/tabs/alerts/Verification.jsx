import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';



const Verification = () => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>

            <View>
                <View style={styles.containerNav}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}>

                        <Icon name={'close'} size={30} color="#000" />
                    </TouchableOpacity>

                    <Text style={styles.title}>Aadhaar Verification</Text>

                    <View style={styles.iconPlaceholder} />
                </View>


                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder={"Aadhaar Number"}
                        style={styles.input}
                        keyboardType="number-pad"
                        maxLength={12}
                        placeholderTextColor="#888"
                    />

                    <TouchableOpacity>
                        <MCIcon name="barcode-scan" size={30} color="blue" style={{ marginHorizontal: 12 }} />

                    </TouchableOpacity>

                    <TouchableOpacity style={styles.icon}>
                        <MCIcon name="eye-off" size={26} color="#000" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.otpBtn}>
                    <Text style={styles.btnText}>Send OTP</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default Verification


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


    inputContainer: {
        flexDirection: "row",
        width: "90%",
        alignItems: "center",
        alignSelf: "center",
        backgroundColor: "#fff",
        borderRadius: 4,
        paddingHorizontal: 12,
        height: 48,
        marginTop: 30,
        borderBottomWidth: 1,
        borderColor: "#000",

    },


    input: {
        flex: 1,
        fontSize: 14,
    },

    otpBtn: {
        backgroundColor: "#001082",
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderRadius: 6,
        marginHorizontal: 20,
        marginVertical: 40,
        alignSelf: "flex-end",
    },

    btnText: {
        color: "#fff",
        fontSize: 14,
    }
});