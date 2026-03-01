import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
    <>
      <div className='main'>
        <h1 className="text-5xl font-black tracking-tight text-slate-900">
          My first <span className="text-indigo-600">react project</span>
        </h1>
        <p className="text-lg leading-relaxed text-slate-600 max-w-2xl font-serif italic">
          This is my first React project. I am learning how to build modern web applications
          using Tailwind CSS v4 and Vite. The journey is just beginning, but the results
          already look professional.
        </p>


      </div>
      <nav>
        <Link to='/'>Home</Link>
        <br />
        <Link to='/Fruits'>Names</Link>
        <br />
        <Link to='/fruitlist'>fruitlist</Link>
        <br />
        <Link to='/Pree'>shii</Link>
      </nav>
      <Routes>
        <Route path="/" element={<div>Welcome to the Home Page</div>} />
        <Route path="/Fruits" element={<Fruit />} />
        <Route path="/fruitlist" element={<Mylist />} />
        <Route path="/Pree" element={<Pree />} />
      </Routes>
    </>
  )
}




export const Gwt = () => {
  return (
    <div className='main'>
      <h1>sleek</h1>
    </div>
  )
}

export const Fruit = () => {
  const names = [
    { id: 1, fname: 'samuel', lname: 'daramola' },
    { id: 2, fname: 'dupe', lname: 'beatrice' },
    { id: 3, fname: 'sjoseph', lname: 'oluwaseyi' },
    { id: 4, fname: 'victoria', lname: 'aanuoluwapo' }
  ]
  return (
    <div>
      <h3>Names with stuff</h3>
      <ul>
        {names.map((item) => (
          <li key={item.id}>{item.fname} {item.lname}</li>
        ))}

      </ul>
      {names.filter(name => name.fname.startsWith('s')).map(name => (
        <li key={name.id}>{name.fname}</li>
      ))}
    </div>
  )
}

const fruitlist = ['banana', 'orange', 'apple']
export function Mylist() {
  // console.log(fruitlist)
  return (
    <ul>
      {fruitlist.map((hello) =>
        <li key={hello}>{hello}</li>
      )}
    </ul>
  )
}
export const Pree = () => {
  const array = [
    { id: '1', name: 'maa', properties: 'big' },
    { id: '2', name: 'sir', properties: 'small' }
  ];

  return (
    <ul>
      {array.map((items) => (
        <li key={items.id}>{items.name} {items.properties} {items.id}</li>
      ))}
    </ul>
  )

}


export const MyForm = () => {
  const [name, setName] = useState('');

  const handleChange = (e) => {
    setName(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(name)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Enter your name:
        <input type="text" value={name} onChange={handleChange} />
      </label>
      <input type="submit" />
    </form>
  )
}

export const Literal = () => {

  const [inputs, setInputs] = useState({
    firstname: '',
    lastname: ''
  })

  const handleChange = (e) => {
    const name = e.target.name
    const value = e.target.value
    setInputs(prevInputs => ({ ...prevInputs, [name]: value }))
    // setInputs(prevInput => ({...}))
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('submitted: ', inputs)
  }
  return (
    <form>
      <label>Enter your first name:
        <input type="text" name='firstname' value={inputs.firstname} onChange={handleChange} />
      </label>
      <br />
      <label>Enter your last name:
        <input type="text" name='lastname' value={inputs.lastname} onChange={handleChange} />
      </label>
      <br />
      {/* <input type="submit" /> */}
      <button type="submit">submit</button>
      <p>current entries: firstname: {inputs.firstname} <br />lastname: {inputs.lastname}</p>
    </form>
  )

}

export const State = () => {
  const [color, setColor] = useState('red')

  return (
    <>
      <p>My favourite color is {color}</p>
      <button type='button' onClick={() => { setColor('blue') }}>blue</button>
    </>
  )
}