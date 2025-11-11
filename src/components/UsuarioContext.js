import React, { createContext, useState, useEffect, Children } from "react";

export const UsuarioContext = createContext();

export const UsuariosProvider = ({Children}) => {
    const[listaDeUsuarios,setListaDeUsuarios]= useState([]);

    const adicionarUsuario =(usuario) => {
        setListaDeUsuarios((prev) => [...prev,usuario]);
    };

    return(
        <UsuarioContext.Provider value={{listaDeUsuarios,adicionarUsuario}}>
            {Children}
        </UsuarioContext.Provider>
    );
};