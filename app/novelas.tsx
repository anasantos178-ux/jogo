import { Text, View, Image } from 'react-native';

export default function Tela1() {
  return (
    <View style= {{padding: 20}}>

<View style={{
     flex: 1,
     justifyContent:'center',
     alignItems: 'center'
     }}>
<Image source={require("../assets/images/avenida.png")} ></Image>
<Text style={{ 
    textAlign: 'center'
    }}>
    Resumo:
Avenida Brasil conta a história de Rita, uma menina abandonada em um lixão pela madrasta Carminha. Anos depois, já adulta e com o nome de Nina, ela volta para se vingar de tudo que sofreu. A trama mistura vingança, romance e conflitos familiares, mostrando também a vida no bairro do Divino e as diferenças sociais entre os personagens.

Onde ver:
Você pode assistir no Globoplay, que tem a novela completa disponível.

    </Text>
</View>
    </View>

  );
}