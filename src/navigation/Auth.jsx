import { View, Text, ScrollView, StyleSheet, Image, TextInput, TouchableOpacity, Alert, Button, ActivityIndicator } from 'react-native'
import React, { useState, useContext } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import CommunityIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import MIIcon from 'react-native-vector-icons/MaterialIcons';




const Auth = () => {

    const navigation = useNavigation();
    const { login: loginContext } = useContext(AuthContext);
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const handleLogin = async () => {
        if (email.trim().length === 0 || password.trim().length === 0) {
            Alert.alert("Validation Error", "Please enter email and password");
            return;
        }

        setIsLoading(true);
        console.log('Auth: Attempting login with email:', email.trim());
        try {
            const result = await loginContext(email.trim(), password.trim());
            console.log('Auth: Login result:', result);
            if (result.success) {
                Alert.alert("Login Successful", "Welcome back!");
            } else {
                Alert.alert("Login Failed", result.error || "Invalid credentials");
            }
        } catch (error) {
            console.log('Auth: Login error caught:', error);
            Alert.alert("Error", "An unexpected error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <View style={styles.container}>

            <SafeAreaView>
                <ScrollView>

                    <Image style={styles.logo} source={require('../../src/assets/logo.webp')} />


                    <View>
                        <Text style={styles.welTxt1}>
                            Welcome <Text style={styles.welTxtBlack}>Back!</Text>
                        </Text>

                        <Text style={styles.welTxt2}>
                            Enter your username and password to log in
                        </Text>



                        <View style={styles.userName}>
                            <Icon name={'person'} size={24} color="#000" />
                            <TextInput placeholder="Enter your email"
                                value={email}
                                onChangeText={(e) => setEmail(e)}
                                keyboardType="email-address"
                                style={styles.input} />
                        </View>


                        <View style={styles.password}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Icon name={'lock-person'} size={24} color="#000" />

                                <TextInput
                                    placeholder="Password"
                                    secureTextEntry={!showPassword}
                                    value={password}
                                    onChangeText={(e) => setPassword(e)}
                                    style={styles.passwordText}
                                />
                            </View>

                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <MIIcon
                                    name={showPassword ? 'visibility' : 'visibility-off'}
                                    size={24}
                                    color="#000"
                                />

                            </TouchableOpacity>
                        </View>
 

                        <View style={styles.forgetPass}>
                            <Text style={styles.forgetPassLeft}>
                                Terms and Condition
                            </Text>

                            <TouchableOpacity>
                                <Text style={styles.forgetPassRight}>
                                    Forget Password ?
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity
                            onPress={handleLogin}
                            disabled={email.length === 0 || password.length === 0 || isLoading}
                            style={{ opacity: isLoading ? 0.6 : 1 }}
                        >
                            {isLoading ? (
                                <View style={[styles.loginBtn, { justifyContent: 'center', alignItems: 'center' }]}>
                                    <ActivityIndicator size="small" color="#fff" />
                                </View>
                            ) : (
                                <Text style={styles.loginBtn}>Login</Text>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                                setEmail('test42@gmail.com');
                                setPassword('12345678');
                            }}
                            style={{ marginTop: 10 }}
                        >
                            <Text style={{ textAlign: 'center', color: '#001082', fontWeight: '600' }}>Test Credentials</Text>
                        </TouchableOpacity>


                        <View style={styles.call}>
                            <Text style={styles.callUs}>Call us for free </Text>
                            <TouchableOpacity>
                                <Text style={styles.callUsInner}>Registration</Text>
                            </TouchableOpacity>
                        </View>


                        <View style={styles.numbers}>
                            <View style={styles.rowNeed}>
                                <View style={styles.lineLeft} />
                                <Text style={styles.need}>Need Help? Contact Us</Text>
                                <View style={styles.lineRight} />
                            </View>

                            <View style={styles.numbersRow}>

                                <View>
                                    <TouchableOpacity style={styles.numbersRow1}>
                                        <Icon name={'phone'} size={20} color="#fe7b1eff" />
                                        <Text style={{ fontSize: 13, fontWeight: "500" }}>+91 7766828010</Text>
                                    </TouchableOpacity>
                                </View>

                                <View >
                                    <TouchableOpacity style={styles.numbersRow1}>
                                        <Icon name={'phone'} size={20} color="#fe7b1eff" />
                                        <Text style={{ fontSize: 13, fontWeight: "500" }}>+91 7766828010</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>


                            <View>
                                <TouchableOpacity style={styles.numbersRowMail}>
                                    <Icon name={'email'} size={20} color="#fe7b1eff" />
                                    <Text style={{ fontSize: 13, fontWeight: "500" }}>info@harifly.com</Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                        <View style={styles.icons}>

                            <TouchableOpacity style={styles.numbersRowMail}>
                                <Icon name={'facebook'} size={40} color="#000080" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.numbersRowMail}>
                                <CommunityIcon name="instagram" size={40} color="#000080" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.numbersRowMail}>
                                <CommunityIcon name={'linkedin'} size={40} color="#000080" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.numbersRowMail}>
                                <CommunityIcon name={'twitter'} size={40} color="#000080" />
                            </TouchableOpacity>

                        </View>


                        <Text style={styles.versionText}>Version 1.1.7.3</Text>


                    </View>
                </ScrollView>
            </SafeAreaView>

        </View>
    )
}

export default Auth





const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingTop: 20,
    },


    logo: {
        width: 100,
        height: 30,
    },

    welTxt1: {
        fontSize: 26,
        color: '#fe7b1eff',
        fontWeight: 'bold',
        marginTop: 30
    },

    welTxtBlack: {
        color: 'black',
    },


    welTxt2: {
        color: '#515151ff',

    },


    userName: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#a1a1a1ff",
        borderRadius: 5,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginTop: 25,
    },


    password: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#a1a1a1ff",
        borderRadius: 5,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginTop: 25,
    },

    passwordText: {
        marginLeft: 18,
    },

    forgetPass: {
        flexDirection: 'row',
        justifyContent: "space-between",
        marginTop: "20"
    },

    forgetPassLeft: {
        fontSize: 16,
        color: '#fe7b1eff',
        fontWeight: 'bold',
    },

    loginBtn: {
        width: '95%',
        height: 40,
        alignSelf: "center",
        textAlign: "center",
        alignItems: "center",
        marginTop: 50,
        backgroundColor: "#000080",
        color: '#fff',
        fontWeight: '500',
        borderRadius: 3,
        fontSize: 16,
        paddingVertical: 10,
    },

    call: {
        flexDirection: 'row',
        marginTop: "20",
        justifyContent: "center"
    },


    callUsInner: {
        color: '#fe7b1eff',
        fontWeight: '500',
        textDecorationLine: 'underline',
        lineHeight: 18,
    },

    numbers: {
        backgroundColor: "#eaeaeaff",
        borderRadius: 5,
        width: "95%",
        alignSelf: "center",
        height: 130,
        marginTop: 25,
    },

    rowNeed: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    lineLeft: {
        flex: 1,
        height: 1,
        backgroundColor: "#a7a7a7ff",
        marginTop: 15,
        marginLeft: 18,
    },


    lineRight: {
        flex: 1,
        height: 1,
        width: 12,
        backgroundColor: "#a7a7a7ff",
        marginTop: 15,
        marginRight: 18,
    },
    need: {
        marginHorizontal: 8,
        fontSize: 14,
        fontWeight: '500',
        marginTop: 12,
    },

    numbersRow: {
        flexDirection: 'row',
        justifyContent: "space-around",
        marginTop: 20,
    },

    numbersRow1: {
        flexDirection: 'row',
        gap: 5,
    },

    numbersRowMail: {
        flexDirection: 'row',
        marginTop: 10,
        marginLeft: 25,
        gap: 10,
    },

    icons: {
        flexDirection: 'row',
        marginTop: 20,
        justifyContent: "center",
        gap: 0,
    },

    versionText: {
        textAlign: "center",
        marginTop: 20,
        color: "#555555ff",
    },



})





















