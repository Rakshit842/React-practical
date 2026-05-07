import React, { useState } from 'react'
import { UserProvider } from './UserContext';
import Dashboard from './components/Dashboard';

const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num+1)
  }
  function decreaseNum() {
    setNum(num-1)
  }
  function reset(){
    setNum(0)
  }

  return (
    <>
    <div>
      <h1>{num}</h1>
      <button onClick={increaseNum}>increase</button>
      <button onClick={decreaseNum}>decrease</button>
      <button onClick={reset}>Reset</button>
    </div>
    <UserProvider>
      <h1>Context API Demo</h1>
      <Dashboard />
    </UserProvider>
    </>
  )
}

export default App
