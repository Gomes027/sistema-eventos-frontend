import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProprietariosList from "./components/ProprietariosList";
import ProprietarioForm from "./components/ProprietarioForm";
import Header from "./components/Header";
import "./App.css";

function App() {
  const [updateList, setUpdateList] = useState(false);

  // Função para atualizar a lista após salvar um novo proprietário
  const handleSave = () => {
    setUpdateList(!updateList); // Toggling força o React a recriar o componente da lista
  };

  return (
    <Router>
      <div className="app-container">
        {/* Cabeçalho visível em todas as páginas */}
        <Header />

        <Routes>
          {/* Página inicial */}
          <Route path="/" element={<h1>Bem-vindo ao Sistema de Gestão!</h1>} />

          {/* Aba "Proprietários" com formulário e lista */}
          <Route
            path="/proprietarios"
            element={
              <>
                <h1>Sistema de Gerenciamento de Eventos de Atendimento</h1>
                <h2>Cadastro de Participantes (Proprietários)</h2>
                <ProprietarioForm onSave={handleSave} />
                <ProprietariosList key={updateList} />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
