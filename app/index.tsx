import { Image, StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View>
      <View  style={styles.header}>
      <Image source={require('./../assets/images/wikemon.png')} style={styles.logo}/>
      </View>

      <View style={styles.container}>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
header: {
display: 'flex',
alignItems: 'center',
backgroundColor: 'white',
padding: 10,
borderWidth: 4

},
container:{
borderWidth: 4,
height: 'auto',
width: 'auto'
},
logo:{
  width:60,
  height: 60
}
});