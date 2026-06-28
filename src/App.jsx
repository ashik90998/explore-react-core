import './App.css'

function App() {
  

  return (
    <>
      <h1>Vite + React</h1>
      <Student></Student>
      <Student></Student>
      <Person></Person>
      <Sports></Sports>
      <Car></Car>
      <Developer></Developer>
      <Developer></Developer>
    </>
  )
}

function Person (){
  const age = 30
  const name = 'John'
  return (
    <p>Hello, I am {name} and  I am {age} years old.</p>
  )
}

function Sports (){
  const sports = ['Football', 'Basketball', 'Tennis']
  return(
    
    <p><h2>My Favorite Sports</h2>
    I like to play {sports}</p>

  )
}


function Car(){
  const car = 'Tesla'
  return(
    <p>I drive a {car} car</p>
  )
}

function Student(){
  return(
    <div className='student'>
      <p>Name:</p>
      <p>Dept:</p>
    </div>
  )
}

function Developer(){
  return(
    <div className='developer'>
      <p>Name:</p>
      <p>Skills:</p>
    </div>
  )
}

export default App
