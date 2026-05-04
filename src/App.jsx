import { useState } from 'react';
import './App.css'
import Form from './components/Form'
import List from './components/List'


function App() {

  const [nameList,setNameList]=useState(['Pippo','Pluto','Paperino']);
  const [newName,setNewName]=useState([]);

  const handleChange=(e)=>{
    // setNewName(e.target.value);
    e.preventDefault()
    setNewName((prev)=>[...prev,e.target.name.value]);
    
  }

  const addNewName=(name)=>{
    setNameList((prev)=>[...prev,name]);
  }
  return (
    <>
   <Form>
    <form action="" onSubmit={handleChange}>
      <label htmlFor="name">nome</label>
      <input type="text" name='name' />
      <button type='submit'>click</button>
    </form>
   </Form>

    <List>
    
     <ul>
      {newName.map((el)=> <li key={el}>{el}</li>) }
      {nameList.map((el)=> <li key={el}>{el}</li> )}
     </ul>
    
    </List>
      
    </>
  )
}

export default App
