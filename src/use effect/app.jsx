import React, { useEffect, useState } from 'react'

const App = () => {
  const [user, setUser] = useState(null)

  async function fetching() {
    
      const response = await fetch('https://official-joke-api.appspot.com/random_joke')
      const data = await response.json()
      console.log(data)
      setUser(data)
    } 

  useEffect(() => {
    fetching()
  }, [])
  if (user === null) { 
    return <h1 className="loading-title">Loading...</h1>
  }
  return (
    // <div>
    //   <h1>Name - {user.name.first}</h1>
    //   <h1>Email - {user.email}</h1>
    //   <img src={user.picture.large} alt="user" />
    // </div>
    <div className="joke-card">
      <p className="joke-label">Random Joke</p>
      <h1 className="joke-setup">Setup - {user.setup}</h1>
      <h1 className="joke-punchline">Punchline - {user.punchline}</h1>
    </div>
  )
}

export default App
