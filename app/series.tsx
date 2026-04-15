import { Text, View, Image } from 'react-native';

export default function Tela1() {
  return (
    <View style= {{padding: 20}}>

<View style={{
     flex: 1,
     justifyContent:'center',
     alignItems: 'center'
     }}>
<Image source={require("../assets/images/obx.webp")}></Image>
<Text style={{ 
    textAlign: 'center'
    }}>
    Resumo:
Outer Banks acompanha um grupo de adolescentes conhecidos como “Pogues”, que vivem em uma região litorânea e enfrentam diferenças sociais com os ricos da ilha. O protagonista, John B, está em busca de um tesouro ligado ao desaparecimento de seu pai, e junto com seus amigos acaba se envolvendo em mistérios, perigos e conflitos enquanto tenta descobrir a verdade.
Onde ver:
A série está disponível na Netflix.

    </Text>
</View>
    </View>

  );
}