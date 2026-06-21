import { useState } from "react";
import './App.css'

interface Usuario {
  id:number;
  nome: string;
}

function App() {

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  return (
    <div>
        <button
        onClick={async () => {
            const resposta = await fetch("http://localhost:3000/usuarios");

            const dados = await resposta.json();

            setUsuarios(dados);
          }}
        >
          Carregar usúarios
        </button>
          {usuarios.map(usuario => {
            return <p>{usuario.nome}</p>
          })}

    </div>
  );
}

export default App;