import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CountryList from './components/CountryList.jsx';
import UserList from './components/UserList.jsx';
import './App.css'
function App() {
const [count, setCount] = useState(0)
return (
<div className="App">
<header className="App-header">
<h1>Administrador de Usuarios</h1>
</header>
<main>
<UserList />
</main>
<footer>
<p>CRUD de Usuarios © 2026</p>
</footer>
</div>
)
}
export default App