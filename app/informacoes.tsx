import { Text, View, Image } from 'react-native';

export default function Tela1() {
  return (
    <View style= {{padding: 20}}>

<View style={{
     flex: 1,
     justifyContent:'center',
     alignItems: 'center'
     }}>
<Image source={require("../assets/images/ABC.webp")}></Image>
<Text style={{ 
    textAlign: 'center'
    }}>
    AGUARDE!
    </Text>
</View>
    </View>

  );
}