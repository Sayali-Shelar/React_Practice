import { createContext } from "react-router-dom";

  export const AuthContext = createContext();

  export const HeaderProvider =(({children})=>{
    const name ="sayali"
    return(

        <AuthContext.Provider value={{name}}>
            {children}
        </AuthContext.Provider>
    )
  })
