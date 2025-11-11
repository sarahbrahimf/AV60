// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
    getFirestore,
    collection,
    addDoc,
    doc,
    getDoc,
    getDocs,
    query,
    orderBy,
    onSnapshot,
    updateDoc,
    deleteDoc,
    serverTimestamp
} from "firebase/firestore";

// IMPORTANTE: Adicionar autenticação
import { getAuth, signInAnonymously } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD9e2LkkbwnacXfI0Cu0wMc-BrIITzhk_M",
    authDomain: "av60-a0dd8.firebaseapp.com",
    projectId: "av60-a0dd8",
    storageBucket: "av60-a0dd8.firebasestorage.app",
    messagingSenderId: "806284813689",
    appId: "1:806284813689:web:44f08feb4be8c8a4747ba8"
  };
  
  

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app); // Inicializa autenticação

 //CORREÇÃO: CHAMADA DA FUNÇÃO DE AUTENTICAÇÃO AGORA ESTÁ PRESENTE
// ************************************************************
signInAnonymously(auth).then(() => {
    console.log("SUCESSO: Usuário logado anonimamente. O Firestore deve funcionar.");
}).catch((error) => {
    // Isso deve alertar se o Firebase Auth não estiver habilitado para seu projeto.
    console.error("ERRO CRÍTICO: Não foi possível logar anonimamente. Verifique se o Firebase Auth (Login Anônimo) está habilitado.", error);
});


const usuariosCollections = collection(db, "usuarios");

export{
    db,
    usuariosCollections,
    collection,
    addDoc,
    doc,
    getDoc,
    getDocs,
    query,
    orderBy,
    onSnapshot,
    updateDoc,
    deleteDoc,
    serverTimestamp
};

