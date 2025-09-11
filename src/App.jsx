import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import { PostContext, PostProvider } from './Context/PostContext'
import CardList from './Components/CardList'

function App() {
  const [count, setCount] = useState(0)

  return (
  <PostProvider>
    <div className='app'>
      <h1>Post List</h1>
      <CardList/>
    </div>
  </PostProvider>
  )
}

export default App
