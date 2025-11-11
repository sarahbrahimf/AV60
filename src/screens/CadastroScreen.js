import { Alert, Button, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import React, {useEffect, useState, } from "react";
import { criarUsuario } from "../service/UsuariosService";
import axios from "axios";


export default function CadastroUsuario() {

    const [nome, setNome] = useState("");
    const [telefone, setTelefone] = useState("");
    const [cpf, setCpf] = useState("");
    const [cep, setCep] = useState("");
    const [logradouro, setLogradouro] = useState("");
    const [bairro, setBairro] = useState("");
    const [cidade, setCidade] = useState("");
    const [uf, setUf] = useState("");



    const buscarCep = async(valorcep) =>{
      if (valorcep.length !== 8) return;

      try{
        const response = await axios.get(`https://viacep.com.br/ws/${valorcep}/json/`);
        if (response.data.erro){
          Alert.alert("CEP nao encontrado");
          return;
        }

        setLogradouro(response.data.logradouro || "");
        setBairro(response.data.bairro);
      } catch(error){
        console.error ("Erro ao buscar",error);
      Alert.alert("Error a buscar o cep");
      }
    };


    
    const handlerCadastro = async () =>{
      if (nome==="" || telefone==="" || cpf==="" || cep==="" || logradouro===""  || bairro==="" || cidade==="" || uf===""   ){
        Platform.OS ==="web"
        ? window.alert("Por favor, preencha todos os campos.")
        :Alert.alert("Erro!", "Por favor, preencha todos os campos.");
        return;
      }

    //   const saveUser = parseFloat(nome);
    //   if (isNaN(saveUser){
    //     Platform.OS ==="web"
    //     ? window.alert("Digite um nome válido.")
    //     :Alert.alert("Erro!", "Digite um nome válido.");
    //     return;
    // }

    const novo={
      nome,
      bairro,
      logradouro,
      cpf,
      cidade,
      uf,
      telefone,
      cep
    };

   try {
      const id = await criarUsuario(novo);
    Platform.OS ==="web"
    ? window.alert("Usuario cadastrado com sucesso!")
    :Alert.alert("Sucesso!", "Usuario cadastrado com sucesso!");

    setNome("");
    setTelefone("");
    setLogradouro("");
    setCpf("");
    setBairro("");
    setCidade("");
    setUf("");
    setCep("");

   }catch (error){ 
    console.error("Erro ao cadastrar usuario", error);
     Platform.OS ==="web"
    ? window.alert("Erro ao cadastrar usuario. Tente novamente")
    :Alert.alert("Erro!", "Erro ao cadastrar usuario. Tente novamente");
   }
  };
    return (

      <View  style={styles.container}>
        <Text style={styles.styleText}>Nome do usuario:</Text>
        <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite:"
        />

        <Text style={styles.styleText}>Telefone</Text>
        <TextInput
        style={styles.input}
        value={telefone}
        onChangeText={setTelefone}
        placeholder="Digite:" 
        multiline
        />

        <Text style={styles.styleText}>CPF</Text>
        <TextInput
        style={styles.input}
        value={cpf}
        onChangeText={setCpf}
        placeholder="Digite :"
        />
        <Text style={styles.styleText}>CEP</Text>
        <TextInput
        style={styles.input}
        value={cep}
        maxLength={8}
        placeholder="somente numeros:"
        onChangeText={(text) => {
  
          const valorcep = text.replace(/[^0-9]/g,"");
          setCep(valorcep);
          buscarCep(valorcep);
        }}
        
        />

       <Text style={styles.styleText}>Cidade</Text>
        <TextInput
        style={styles.input}
        value={cidade}
        onChangeText={setCidade}
        placeholder="Digite:"
        />
        <Text style={styles.styleText}>Bairro</Text>
        <TextInput
        style={styles.input}
        value={bairro}
        onChangeText={setBairro}
        placeholder="Digite:"
        />
        <Text style={styles.styleText}>Logradouro</Text>
        <TextInput
        style={styles.input}
        value={logradouro}
        onChangeText={setLogradouro}
        placeholder="Digite:"
        />
        <Text style={styles.styleText}>UF</Text>
        <TextInput
        style={styles.input}
        value={uf}
        onChangeText={setUf}
        placeholder="Digite:"
        />

        <Button title="Cadastrar" onPress={handlerCadastro}/>
      
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      padding: 20,
      flex: 1,
      backgroundColor: "#ffffff", // fundo branco
    },
    styleText: {
      marginBottom: 5,
      marginTop: 15,
      fontWeight: "bold",
      color: "#002f6c", // azul marinho
    },
    input: {
      height: 40,
      borderColor: "#ff6600", // laranja
      borderWidth: 1,
      paddingHorizontal: 10,
      marginBottom: 10,
      borderRadius: 5,
      backgroundColor: "#fff5eb", // tom claro de laranja para contraste
    },
    buttonContainer: {
      backgroundColor: "#ff6600", // laranja Itaú
      padding: 12,
      borderRadius: 8,
      alignItems: "center",
      marginTop: 10,
    },
    buttonText: {
      color: "#ffffff", // branco
      fontWeight: "bold",
    },
  });
  