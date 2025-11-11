import { StyleSheet, Text, View,
ScrollView, Platform, Alert,
Button, ActivityIndicator, TextInput } from "react-native";
import React, {useEffect, useState}from "react";

import {doc, getDoc, updateDoc, deleteDoc} from "firebase/firestore";
import {db} from "../service/firebaseConnections";

export default function DetalhesScreen({route, navigation}) {
  const {idUsuario} = route.params;
  const [usuario, setusuario] = useState(null);
  const [loading, setLoading] =useState(true);
  const [editando, setEditando] = useState(false);


  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [cep, setCep] = useState("");
  const [bairro, setBairro] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");



  useEffect(() =>{
    const carregarusuario =async() =>{
      try{
      const docRef = doc(db, "usuarios", idUsuario);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()){
        const data = docSnap.data();
        console.log("DADOS DO USUARIO:", data);
        setusuario(data);
        setNome(data.nome);
        setTelefone(data.telefone);
        setCpf(data.cpf);
        setCep(data.cep);
        setBairro(data.bairro);
        setCidade(data.cidade);
        setLogradouro(data.logradouro);
        setUf(data.uf);

      } else {
        Alert.alert("Erro ao carregar usuario: ", error);
        navigation.goBack();
      }      
    }catch (error){
    }  finally {
        setLoading(false);
      }
      };
      carregarusuario();
    }, []);

    const handleAtualizar = async () => {
      if (!nome || !telefone || !cpf){
        Platform.OS ==="web"
        ?window.alert("Preencha todos os campos antes de atualizar! ")
        : Alert.alert("Aviso", "Preencha todos os campos antes de atualizar! ");
        return;
      }
      try {
        const usuarioRef = doc(db, "usuarios",idUsuario);
        await updateDoc(usuarioRef, {
          nome,
          telefone,
          cep,
          cpf,
          bairro,
          logradouro,
          cidade,
          uf,

        });
      
        setEditando(false);
      
        if (Platform.OS === "web") {
          window.alert("usuario atualizado com sucesso!");
        } else {
          Alert.alert("Sucesso", "usuario atualizado com sucesso!");
        }
      
      } catch (error) {
        console.error("Erro ao atualizar:", error);
        if (Platform.OS === "web") {
          window.alert("Não foi possível atualizar o usuario.");
        } else {
          Alert.alert("Erro", "Não foi possível atualizar o usuario.");
        }
      }
    };

  const handleExcluir = async ()=> {
    if (Platform.OS === "web") {
      const confirmar = window.confirm("Deseja realmente excluir este usuario?");
      if (!confirmar) return;

      try{
        const usuarioRef = doc(db,"usuarios", idUsuario);
        await deleteDoc (usuarioRef);
        alert("usuario excuído com sucesso!");
        navigation.goBack();
      } catch(error) {
        console.error("Erro ao deletar:", error);
        alert("Não foi possível excluir o usuario. ");
      }

    } else{
      Alert.alert("Confirmação", "Deseja realmente excluir este usuario?",[
      {text: "Cancelar", style: "cancel"},
      {
        text: "Excluir",
        style: "destructive",
        onPress: async() =>{  
          try {
            const usuarioRef = doc(db, "usuarios", idUsuario);
            await deleteDoc(usuarioRef);
            Alert.alert("Excluído", "usuario removido com sucesso!")
            navigation.goBack();
          } catch (error) {
            console.error("Erro ao deletar: ", error);
            Alert.alert("Erro", "não foi possível deletar o usuario");
          }     
        },
      }, 
    ]);
    }
  };


  if(loading) return <ActivityIndicator style={{flex:1}} size="large" />;
    // Platform.OS ==="web"
    //   ? window.alert("Lista de usuarios vazia")
    //   :Alert.alert("Erro!", "Lista de usuarios vazia" );  

  return (

      <ScrollView style = {styles.container}>
        <Text style ={styles.title}>Detalhes do Usuario</Text>

        <Text style ={styles.label}>Nome: </Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          editable={editando}
        />

        <Text style ={styles.label}>Telefone: </Text>
        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
          editable={editando}
          keyboardType="numeric"
        />

        <Text style ={styles.label}>CPF: </Text>
        <TextInput
          style={[styles.input, {  height:100}]}
          value={cpf}
          onChangeText={setCpf}
          editable={editando}
          
        />
        
        
        <Text style ={styles.label}>CEP: </Text>
        <TextInput
          style={[styles.input, {  height:100}]}
          value={cep}
          onChangeText={setCep}
          editable={editando}
          
        />

        
         <Text style ={styles.label}>Bairro: </Text>
        <TextInput
          style={[styles.input, {  height:100}]}
          value={bairro}
          onChangeText={setBairro}
          editable={editando}
          
        />
        
        <Text style ={styles.label}>Logradouro: </Text>
        <TextInput
          style={[styles.input, {  height:100}]}
          value={logradouro}
          onChangeText={setLogradouro}
          editable={editando}
          
        />
        
        <Text style ={styles.label}>Cidade: </Text>
        <TextInput
          style={[styles.input, {  height:100}]}
          value={cidade}
          onChangeText={setCidade}
          editable={editando}
          
        />
        
        <Text style ={styles.label}>UF: </Text>
        <TextInput
          style={[styles.input, {  height:100}]}
          value={uf}
          onChangeText={setUf}
          editable={editando}
          
        />
       
      <View style={styles.botoes}>
        {!editando? (
          <Button title="Editar" onPress={() => setEditando(true)}/>
        ) : (
          <Button title="Salvar Alterações" onPress={handleAtualizar}/>
        )}   
      </View >

      <View style={styles.botoes}>
        <Button title="Excluir usuario" color="red" onPress={handleExcluir}/>
      </View>
      </ScrollView>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 25,
      backgroundColor: "#ffffff" // fundo branco
    },
  
    title: {
      fontSize: 25,
      fontWeight: "bold",
      marginBottom: 20,
      textAlign: "center",
      color: "#002f6c" // azul marinho
    },
  
    label: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#002f6c", // azul marinho
      marginBottom: 5
    },
  
    input: {
      borderWidth: 1,
      borderColor: "#ff6600", // laranja
      borderRadius: 10,
      padding: 8,
      marginBottom: 10,
      backgroundColor: "#fff5eb" // tom claro de laranja
    },
  
    botoes: {
      marginTop: 10
    }
  });
  