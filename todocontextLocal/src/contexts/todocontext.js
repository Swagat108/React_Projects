import {createContext, useContext, useState} from 'react';

export const TodoContext = createContext({
    
    todos:[{ id :1,todo :"Todo message",isCompleted : false}],
    addTodo : (todo)=>{},
    updateTodo : (id,todo)=>{},
    deleteTodo : (id)=>{},
    toggleCompleted : (id)=>{}
});

export const useTodo = ()=>{
    return useContext(TodoContext)
}

export const TodoContextProvider = TodoContext.Provider;
