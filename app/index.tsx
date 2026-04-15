import { Text, View } from 'react-native';
import{ Link } from 'expo-router'

export default function App() {
  return (
    <View style= {{
      padding: 20, 
      backgroundColor: '#C8A2C8',
      flex: 1,
    }}>

<View style={{
    textAlign: ' center',
    fontSize:'30',
    marginTop:10,
    marginBottom:20,
    }}>

    <Text style={{
       textAlign: 'center',
       fontSize: 30,
       }}>Seja Bem-Vindo ao meu App de streaming
       </Text>
       <Text style={{
         textAlign: 'center',
       }}>Acesse abaixo as abas de streaming</Text>
</View>
     <Link href='/filmes'><Text style={{ fontSize:20}}>Filmes</Text></Link>
     <Link href='/series'><Text style={{ fontSize:20}}>Series</Text></Link>
     <Link href='/novelas'><Text style={{ fontSize:20}}>Novelas</Text></Link>
     <Link href='/videos'><Text style={{ fontSize:20}}>Videos</Text></Link>
     <Link href='/informacoes'><Text style={{ fontSize:20}}>Informações</Text></Link>

</View>
  );
}