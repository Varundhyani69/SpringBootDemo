import {BrowserRouter, Route, Routes} from 'react-router-dom';
import './App.css'
import Home from './pages/Home'
import EditPost from './components/EditPost';
import { CreatePost } from './components/CreatePost';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/edit/:id' element={<EditPost/>}></Route>
        <Route path='/create' element={<CreatePost/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
