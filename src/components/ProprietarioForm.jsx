import React, { useState } from "react";
import api from "../services/api";

function ProprietarioForm({ onSave }) {
  const [form, setForm] = useState({
    nome: "",
    sexo: "",
    cpf: "",
    email: "",
    celular: "",
  });

  const [emailError, setEmailError] = useState("");

  // Função para lidar com mudanças nos campos do formulário
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "cpf") {
      setForm({ ...form, [name]: maskCPF(value) });
    } else if (name === "celular") {
      setForm({ ...form, [name]: maskPhone(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Máscara para CPF
  const maskCPF = (value) => {
    return value
      .replace(/\D/g, "") // Remove tudo que não for número
      .replace(/(\d{3})(\d)/, "$1.$2") // Adiciona o primeiro ponto
      .replace(/(\d{3})(\d)/, "$1.$2") // Adiciona o segundo ponto
      .replace(/(\d{3})(\d{2})$/, "$1-$2"); // Adiciona o hífen
  };

  // Máscara para telefone
  const maskPhone = (value) => {
    return value
      .replace(/\D/g, "") // Remove tudo que não for número
      .replace(/(\d{2})(\d)/, "($1) $2") // Adiciona os parênteses
      .replace(/(\d{5})(\d{1,4})$/, "$1-$2"); // Adiciona o hífen
  };

  // Validação de e-mail
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regex para validação básica de e-mail
    if (!regex.test(email)) {
      setEmailError("E-mail inválido");
    } else {
      setEmailError("");
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setForm({ ...form, email: value });
    validateEmail(value);
  };

  // Função para enviar os dados ao backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Verifica se há erros antes de enviar
      if (emailError) {
        alert("Corrija os erros no formulário antes de salvar.");
        return;
      }

      // Envia os dados ao backend
      await api.post("/proprietarios", form);
      alert("Proprietário salvo com sucesso!"); // Mensagem de sucesso
      onSave(); // Atualiza a lista de proprietários no componente pai
      setForm({ nome: "", sexo: "", cpf: "", email: "", celular: "" }); // Limpa o formulário
    } catch (error) {
      console.error("Erro ao salvar proprietário:", error);
      alert("Erro ao salvar o proprietário. Verifique os dados e tente novamente.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Adicionar Proprietário</h2>
      <div>
        <label>Nome:</label>
        <input
          type="text"
          name="nome"
          value={form.nome}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>Sexo:</label>
        <select name="sexo" value={form.sexo} onChange={handleChange} required>
          <option value="">Selecione</option>
          <option value="M">Masculino</option>
          <option value="F">Feminino</option>
        </select>
      </div>
      <div>
        <label>CPF:</label>
        <input
          type="text"
          name="cpf"
          value={form.cpf}
          onChange={handleChange}
          maxLength={14} // Limita o número de caracteres
          required
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleEmailChange}
          required
        />
        {emailError && <small style={{ color: "red" }}>{emailError}</small>}
      </div>
      <div>
        <label>Celular:</label>
        <input
          type="text"
          name="celular"
          value={form.celular}
          onChange={handleChange}
          maxLength={15} // Limita o número de caracteres
          required
        />
      </div>
      <button type="submit">Salvar</button>
    </form>
  );
}

export default ProprietarioForm;
