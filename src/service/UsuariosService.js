import {
    collection,
    addDoc,
    doc,
    getDoc,
    getDocs,
    query,
    where,
    orderBy,
    onSnapshot,
    updateDoc,
    deleteDoc,
    serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebaseConnections";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView } from "react-native";



const usuariosCollections = collection(db, "usuarios");

// Criar usuário
export const criarUsuario = async (usuario) => {
    const payload = {
        nome: usuario.nome,
        telefone: usuario.telefone,
        cpf: usuario.cpf,
        cep: usuario.cep,
        logradouro: usuario.logradouro,
        bairro: usuario.bairro,
        cidade: usuario.cidade,
        uf: usuario.uf,
        createdAt: serverTimestamp(),
    };
    const ref = await addDoc(usuariosCollections, payload);
    return ref.id; //  retorna o ID gerado pelo Firestore
};

// Ler todos (snapshot em tempo real)
export const subscribeusuarios = (callback) => {
    const q = query(usuariosCollections, orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
        const itens = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        callback(itens);
    });
};

// Ler todos (modo tradicional)
export const obterusuarios = async () => {
    const snap = await getDocs(usuariosCollections);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// Ler um por CPF (usando query)
export const obterusuariosPorCpf = async (cpf) => {
    const q = query(usuariosCollections, where("cpf", "==", cpf));
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0];
    return { id: d.id, ...d.data() };
};

// Atualizar usuário
export const atualizarUsuario = async (id, dados) => {
    const docRef = doc(db, "usuarios", id);
    await updateDoc(docRef, { ...dados, updatedAt: serverTimestamp() });
};

// Deletar usuário
export const deletarusuario = async (id) => {
    const docRef = doc(db, "usuarios", id);
    await deleteDoc(docRef);
};
