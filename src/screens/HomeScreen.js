import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function HomeScreen({navigation}) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Banco Itaú</Text>
                <Text style={styles.title}>Cadastro de Usuarios</Text>


        <TouchableOpacity
          style={styles.styleButtom}
          onPress={()=> navigation.navigate("Cadastro")}  
        >
        <Text  style={styles.buttomText}>Cadastrar Usuarios</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.styleButtom}
          onPress={()=> navigation.navigate("Lista")}  
        >
        <Text style={styles.buttomText}>Lista de Cadastro</Text>
        </TouchableOpacity>
    
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#ffffff' // fundo branco
    },
  
    title: {
      fontSize: 25,
      fontWeight: 'bold',
      marginTop: 40,
      marginBottom: 20,
      color: '#002f6c' // azul marinho
    },
  
    styleButtom: {
      backgroundColor: '#ff6600', // laranja Itaú
      padding: 15,
      width: '80%',
      alignItems: 'center',
      marginBottom: 20,
      borderRadius: 8
    },
  
    buttomText: {
      color: '#ffffff', // branco
      fontSize: 18,
      fontWeight: 'bold'
    }
  });
  