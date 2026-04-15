import { Text, View, Image} from 'react-native';

export default function Tela1() {
  return (
    <View style= {{padding: 20}}>

<View style={{
     flex: 1,
     justifyContent:'center',
     alignItems: 'center'
     }}>
<Image source={require("../assets/images/filmesimage.webp")}></Image>
<Text style={{ 
    textAlign: 'center'
    }}>

    Resumo: Para Todos os Garotos que Já Amei conta a história de Lara Jean, uma adolescente que escreve cartas secretas para todos os garotos por quem já se apaixonou — mas nunca pretende enviá-las. Um dia, essas cartas são misteriosamente entregues, e a vida dela vira de cabeça para baixo. Para lidar com a situação, ela faz um acordo com um dos garotos, fingindo um relacionamento que aos poucos começa a se tornar real.
    Onde ver: Você pode assistir em Netflix, onde o filme está disponível junto com suas continuações.
    </Text>
</View>
    </View>

  );
}