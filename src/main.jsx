import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router'
import TodoApp from './TodoApp.jsx'
import { store } from './store.js'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/todo" element={<TodoApp />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
