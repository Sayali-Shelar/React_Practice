import React from 'react'
import Header from './pages/Header'
import { HeaderProvider } from './context/AuthContext'

// import { Routes , Route} from 'react-router-dom';
// import Main from './components/Main';

// import About from './components/About';




const App = () => {
  return (
    <div>
      
     <HeaderProvider>
      <Header/>
     </HeaderProvider>
      
     
      {/* <Main/>
      
      
      
      
        <Routes>
          <Route path="/Home" element={<Main/>}/>
          <Route path="/About" element={<About/>}/>
        </Routes>  */}
      
    </div>
  )
}

export default App
