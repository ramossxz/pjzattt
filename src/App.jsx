
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import logo from './assets/logo.png'
import Usuarios from './Usuarios'
import './App.css'

function App() {

  return (
    <>
    <section>
      
    </section>
      <div className='caixalogin'>
        <div className='logoo'>
        <img src={logo} alt="./assets/logo.png"/>
        </div>
        <h1>Fazer Login</h1>
        <h2>Idade</h2>
        <input type="idade"placeholder='digite aqui sua idade' />
        <h3>Login</h3>
        <input type="login"placeholder='digite seu login' />
        <h4>Senha</h4>
        <input type="Senha"placeholder='digite sua senha' />
        <button>Entrar</button>
        <h5>Esqueceu seu Login ou Senha</h5>
      </div>
        
    </>
  )
}

export default App
