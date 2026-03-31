import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
//import './App.css'
//del fetch
import { getData } from './api/api'
//del axios
import { getDataAxios } from './api/axios'

function App() {
  const [user, setUser] = useState([]);

  async function getUser() {
    const data = await getData();
    setUser(data);
    console
  }

  async function getUserAxios() {
    try{
      const data = await getDataAxios();
      setUser(data);
    }catch(error){
      console.error('Error al llama:', error);
    }
  }

  useEffect(() => {
    //getUser();
    getUserAxios();
  }, [])
  return (
    <>
      <h1>users</h1>
    <div>
      {user.map((x) => (
        <div key={x.id} className='w-50'>
          <h2>{x.name}</h2>
          <p>{x.email}</p>
        </div>
      ))}
    </div>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </>
  )
}

export default App
