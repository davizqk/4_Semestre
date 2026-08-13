import { createContext, useState } from "react";
import axios from "axios";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
    const [listagemTarefas, setListagemTarefas] = useState([]);
    const [taskValue, setTaskValue] = useState("")
    const [editMode, setEditMode] = useState(false)
    const [idToEdit, setIdToEdit] = useState(0)

     const getTasks = async () => {
        try {
            const APIReturn = await axios.get("http://172.16.2.232:3000/taskpoint")
            const APIData = await APIReturn.data

            setListagemTarefas(APIData)
        } catch (error) {
            console.log("Erro na chamada da API")
            console.log(error);
        }
    }

    //postTask
       const postTask = async () => {
        try {
              
           const ApiReturn = await axios.post("http://172.16.2.232:3000/taskpoint", {descricao: taskValue})
          await getTasks()
            setTaskValue()

        } catch (error) {
            console.log("Erro na chamda da API")
            console.log(error)
    }
      
    }

    //putTask
      const putTaskPreview =  (tarefa) => {
        setTaskValue(tarefa.descricao)
        setEditMode(true)
        setIdToEdit(tarefa.id)
    }
      const putTask = async (tarefa) => {
      
      
    }
    
    //deleteTask    
     const deleteTask = async (id) => {
    try {
        await axios.delete(`http://172.16.2.232:3000/taskpoint/${id}`)
        await getTasks()
    } catch (error) {
        console.log("Problemas para apagar na API")
        console.log(error)
    }
}
    
    return (
        <TaskContext.Provider value={{
             listagemTarefas, 
             setListagemTarefas,
              getTasks,
              postTask,
              putTask,
              putTaskPreview,
              deleteTask,
              setTaskValue,
              taskValue,
              editMode,
              setEditMode
               }}>

            {children}
        </TaskContext.Provider>
    );

}
