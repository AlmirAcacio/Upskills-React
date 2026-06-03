import {alunos} from './data/alunos'
import Alunos from  './components/Alunos'
import ListaPendencia from './components/ListaPendencia'
import ContarPendencia from './components/ContarPendencia'

function App() {

  return (
    <>
    <h1>Universidade Xibiu Flamejante</h1>
      <Alunos alunos = {alunos}/>
      <ListaPendencia alunos = {alunos}/>
      <ContarPendencia alunos= {alunos}/>
    </>
  )
}

export default App
