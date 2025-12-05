// src/components/ProprietariosList.jsx
import React, { useEffect, useState } from "react";
import api from "../services/api";

function ProprietariosList() {
  const [proprietarios, setProprietarios] = useState([]);

  // Função para buscar todos os proprietários
  const fetchProprietarios = async () => {
    try {
      const response = await api.get("/proprietarios");
      setProprietarios(response.data);
    } catch (error) {
      console.error("Erro ao buscar proprietários:", error);
    }
  };

  const ativarProprietario = async (id) => {
    try {
      await api.patch(`/proprietarios/ativar/${id}`);
      alert("Proprietário ativado com sucesso!");
      fetchProprietarios(); // Atualiza a lista
    } catch (error) {
      console.error("Erro ao ativar proprietário:", error);
      alert("Erro ao ativar o proprietário. Tente novamente.");
    }
  };

  // Função para inativar um proprietário
  const inativarProprietario = async (id) => {
    try {
      await api.patch(`/proprietarios/inativar/${id}`);
      alert("Proprietário inativado com sucesso!");
      fetchProprietarios(); // Atualiza a lista
    } catch (error) {
      console.error("Erro ao inativar proprietário:", error);
      alert("Erro ao inativar o proprietário. Tente novamente.");
    }
  };
  

  useEffect(() => {
    fetchProprietarios();
  }, []);

  return (
    <div>
      <h1>Lista de Proprietários</h1>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>CPF</th>
            <th>Email</th>
            <th>Celular</th>
            <th>Ativo</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {proprietarios.map((proprietario) => (
            <tr key={proprietario.id}>
              <td>{proprietario.nome}</td>
              <td>{proprietario.cpf}</td>
              <td>{proprietario.email}</td>
              <td>{proprietario.celular}</td>
              <td>{proprietario.ativo === 1 ? "Sim" : "Não"}</td>
              <td>
                {proprietario.ativo === 0 && (
                <button className="btn-ativarInativar" onClick={() => ativarProprietario(proprietario.id)}>
                    Ativar
                </button>
                )}
                {proprietario.ativo === 1 && (
                <button className="btn-ativarInativar" onClick={() => inativarProprietario(proprietario.id)}>
                    Inativar
                </button>
                )}
            </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProprietariosList;
