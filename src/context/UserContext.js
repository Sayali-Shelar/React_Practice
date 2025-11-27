import { createContext } from "react";





// name
export const UserContext = createContext();



export const Provider = (({children})=>{

    const username = "rahul"


  return(

     <UserContext.Provider value={{username}}>
             {children}
     </UserContext.Provider>

  )


})
