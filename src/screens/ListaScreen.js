import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
import {subscribeusuarios} from "../service/UsuariosService";

export default function ListaScreen() {
  const navigation =useNavigation();
  const [usuarios, setusuarios] = useState([]);
  const [loading, setLoading] = useState(true);

useEffect(()=>{
  const unsubscribe = subscribeusuarios((itens) =>{
    setusuarios(itens);
    setLoading(false);

  }, (err) =>{
    console.error(err);
    setLoading(false);
});
return () => unsubscribe();
}, []);

  const renderItem =({item}) =>(
    <TouchableOpacity
    style = {styles.itemContainer}
    onPress={()=>{navigation.navigate('Detalhes', {idUsuario:item.id}); }}
    >
      
      <Text style={styles.nomeusuario}>Nome : {item.nome}</Text>
      <Text style={styles.telefoneusuario}>Telefone: {item.telefone}</Text>
      <Text style={styles.cpfusuario}>CPF: {item.cpf}</Text>
      <Text style={styles.cidadeusuario}>Cidade: {item.cidade}</Text>
      
    </TouchableOpacity>
  );

  if (loading) return<ActivityIndicator style={{flex:1}} size = "large"/>;
      return (
      <View style={styles.container}>
        <Text style={styles.title}>Lista de Usuarios Cadastrados</Text>
        {usuarios.length >0?(
          <FlatList
          data={usuarios}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}   
          />
        ):(
          <Text style={styles.noData}>Nenhum usuario cadastrado!</Text>     
       )}
   
      </View>
    );
  }
  const styles = StyleSheet.create({
    container:{
      flex: 1,
      padding: 15,
      backgroundColor: '#b388eb'
    },
    title:{
      fontWeight:'bold',
      marginBottom: 20,
      textAlign: 'center'
    },
    produto:{
      fontSize: 18,
      fontWeight: 'bold'
    },
    itemContainer:{
      padding: 20,
      backgroundColor: '#3e8ff',
      borderBottomWidth: 1,
      borderBlockColor: '#ccc'
    },
    precoproduto:{
      fontSize: 16,
      color: '#555555ff',
      marginTop: 5
    },

    noData: {
      textAlign: 'center',
      fontSize: 16,
      color: 'black',
      marginTop: 50
    }

})