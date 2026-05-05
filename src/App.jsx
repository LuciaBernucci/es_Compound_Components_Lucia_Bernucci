import { useState } from 'react';
import './App.css'
import Form from './components/Form'
import List from './components/List'
import Input from './components/Input';
import Button from './components/Button';


function App() {

  const [nameList,setNameList]=useState(['Pippo','Pluto','Paperino']);
  const [newName,setNewName]=useState(null);

  const handleChange=(e)=>{
    e.preventDefault()
    setNewName(e.target.value);
    
  }

  const addNewName=(name)=>{
    setNameList((prev)=>[...prev,name]);
  }
  return (
    <>
   <Form>
    <form action="" onSubmit={handleChange}>
      <label htmlFor="name">nome</label>
      <Form.Input onChange={handleChange}></Form.Input>
      <Form.Button onClick={()=>addNewName(newName)}>Click!</Form.Button>
      {/* <input type="text" name='name' /> */}
      {/* <button type='submit'>click</button> */}
    </form>
   </Form>

    <List>
     <ul>
      {nameList.map((el)=> <li key={el}>{el}</li> )}
     </ul>
    </List>
      
    </>
  )
}

export default App
