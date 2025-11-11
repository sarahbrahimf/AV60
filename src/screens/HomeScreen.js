import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function HomeScreen({navigation}) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Bem Vindo !</Text>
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

  const styles=StyleSheet.create({
    container:{
      flex:1,
      justifyContent:'center',
      alignItems:'center',
      backgroundColor: '#b388eb'
    },

    title:{
      fontSize: 25,
      fontWeight:'bold',
      marginTop:40,
      marginBottom: 20
    },

    styleButtom:{
      backgroundColor: '#2e1065',
      padding: 15,
      width: '80%',
      alignItems: 'center',
      marginBottom:20
    },

    buttomText:{
      color: '#fff',
      fontSize: 18,
      fontWeight: 'bold'
    }

  })