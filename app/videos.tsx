import { Text, View, Image} from 'react-native';

export default function Tela1() {
  return (
    <View style= {{padding: 20}}>

<View style={{
     flex: 1,
     justifyContent:'center',
     alignItems: 'center'
     }}>
<Image source={require("../assets/images/OIP.webp")}></Image>
<Text style={{ 
    textAlign: 'center'
    }}>
    Resumo:
Um vídeo simples de Minecraft mostra um jogador começando em um mundo novo, coletando recursos como madeira e pedra, criando ferramentas básicas e construindo uma casa simples. Ao longo do vídeo, ele explora o ambiente e dá os primeiros passos no jogo.

Onde ver:
Você pode assistir esse tipo de vídeo no YouTube, pesquisando por “Minecraft survival” ou “Minecraft início gameplay”. Também é comum encontrar na Twitch, em transmissões ao vivo de jogadores.

    </Text>
</View>
    </View>

  );
}