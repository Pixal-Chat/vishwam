import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import Button from '../components/Button';
import { useRouter } from 'expo-router';

const index = () => {
    const router = useRouter();
    const handleNext = () => {
        router.push("/jobentry")
    }
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Welcome to Vishwam!</Text>
            <Text style={styles.subtitle}>Get started with Quik Start or by verifying yourself.</Text>
            <View style={styles.buttonContainer}>
                <Button
                    title="Quik Start"
                    onPress={handleNext}
                    buttonStyle={{ backgroundColor: '#ff6600' }}
                    textStyle={{ color: 'white' }}
                />
                <Button title="Verify Yourself" onPress={() => console.log('Sign In')} />
            </View>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#fff',
        alignSelf: 'stretch',
        height: '100%'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
    },
    buttonContainer: {
        marginTop: '100%'
    }
});

export default index