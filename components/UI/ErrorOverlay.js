import { View, StyleSheet, Text } from 'react-native'
import { GlobalStyles } from '../../constants/styles';
import Button from './Button';

function ErrorOverlay({menssage}) {
  return <View style={styles.container}>
    <Text style={[styles.text, styles.title]}>An error ocurred!</Text>
    <Text style={styles.text}>{menssage}</Text>
  </View>;
}

export default ErrorOverlay;


const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        color: GlobalStyles.colors.primary700,
    },
    text:{
        color: 'white',
        textAlign: 'center',
        margin: 8,
    },
    title:{
        fontSize: 20,
        fontWeight: 'bold',
    },
});