import { View, Text, StyleSheet, TouchableOpacity, Image, Modal, Dimensions } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
const { height, width } = Dimensions.get('window');
import Icon from 'react-native-vector-icons/MaterialIcons';


const Alert = () => {

const navigation = useNavigation();  

const handleClose = () => {
  // Go back to the previous screen (MainTabs / Home)
  navigation.goBack();
};    return (
        <View style={{ flex: 1 }}>
            <Modal visible={true} transparent={true} animationType='fade' onRequestClose={handleClose}>
                
                {/* Background Blur */}
                <View
                    style={{
                        width: width,
                        height: height,
                        position: 'absolute',
                        backgroundColor: 'rgba(0,0,0,0.5)'
                    }}
                />

                {/* Center Card */}
                <View style={styles.containerCard}>
                    <View style={styles.popupCard}>

                        <TouchableOpacity style={styles.popupXimg}
                        onPress={handleClose}>
                      
                            <Icon name={'close'} size={24} color="red" />
                        </TouchableOpacity>

                        <Text style={styles.popupAlert}>Alert</Text>

                        <Image
                            style={styles.popupImg}
                            source={require('../../../../assets/loginSVG.webp')}
                        />

                        <Text style={styles.popupText}>KYC required to use this service</Text>

                        <TouchableOpacity style={styles.popupBtn}
                         onPress={() => navigation.navigate('Verification')}>
                            <Text style={styles.popupBtnText}>Complete KYC</Text>
                        </TouchableOpacity>

                    </View>
                </View>

            </Modal>
        </View>
    )
}

export default Alert


const styles = StyleSheet.create({
    containerCard: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    popupCard: {
        width: '85%',
        height: 300,
        backgroundColor: '#ffffff',
        borderRadius: 4,
        elevation: 2,
        padding: 20,
        alignItems: 'center',
    },

    popupXimg: {
        width: '100%',
        alignItems: 'flex-end',
    },

    popupAlert: {
        fontSize: 22,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 10,
        color: '#000080',
    },

    popupImg: {
        width: 120,
        height: 120,
        alignSelf: 'center',
    },

    popupText: {
        fontSize: 16,
        textAlign: 'center',
    },

    popupBtn: {
        width: '40%',
        backgroundColor: '#001082',
        padding: 10,
        borderRadius: 4,
        alignSelf: 'center',
         marginTop: 20,
    },

    popupBtnText: {
        color: '#fff',
        fontWeight: '400',
        textAlign: 'center',
       
    },
});







