import React, { useContext } from 'react'
import { AuthContext} from '../context/AuthContext'

const Header = (() => {
    const {name} = useContext (AuthContext)
  return (
    <div> my name is :{name}</div>
  )
})

export default Header