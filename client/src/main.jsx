import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App, {Gwt, Fruit, Mylist, Pree, MyForm, Literal} from './App.jsx'
import App from './App'
// import { State } from './App'
import { BrowserRouter } from 'react-router-dom'
// import {gwt} from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    </BrowserRouter>
      <App />
    {/* <State/> */}
  </StrictMode>,
)

// const fruit = () => {
//   const names = [
//     {id:1, fname:'samuel', lname:'daramola'},
//     {id:2, fname:'dupe', lname:'beatrice'},
//     {id:3, fname:'sjoseph', lname:'oluwaseyi'},
//     {id:4, fname:'victoria', lname:'aanuoluwapo'}
//   ]
//   return (
//     <div>
//       <h3>Names with stuff</h3>
//       <ul>
//         {names.map((item) => (
//           <li key={item.id}>{item.fname}{item.lname}</li>
//         ))}
//         {names.filter()}
//       </ul>
//     </div>
//   )
// }