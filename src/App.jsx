import { useState } from "react";
import usuariosData from "./usuarios.json";

function App() {
  const [usuarios, setUsuarios] = useState(usuariosData);
  const [filtro, setFiltro] = useState("");

  // Usuário logado (Admin)
  const usuarioLogado = { id: 99, nome: "Teste", nivelAcesso:  1};

  // Filtragem por nome, email ou id
  const usuariosFiltrados = usuarios.filter(u =>
    u.nome.toLowerCase().includes(filtro.toLowerCase()) ||
    u.email.toLowerCase().includes(filtro.toLowerCase()) ||
    u.id.toString().includes(filtro)
  );

  // Exibir o primeiro usuário filtrado ou o logado
  const usuarioExibido = usuariosFiltrados.length > 0 ? usuariosFiltrados[0] : usuarioLogado;

  const podeEditar = (usuarioLogado) => usuarioLogado.nivelAcesso === 1;

  const handleChangeNivel = (id, novoNivel) => {
    const atualizados = usuarios.map(u =>
      u.id === id ? { ...u, nivelAcesso: parseInt(novoNivel) } : u
    );
    setUsuarios(atualizados); // atualiza o estado global
    alert(`Nível de acesso do usuário ${id} alterado para ${novoNivel}`);
  };

  const corLinha = (nivel) => {
    if (nivel === 1) return "lightcoral";   // vermelho
    if (nivel === 2) return "lightblue";    // azul
    return "lightgreen";                    // verde
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Sistema de Controle de Acesso</h2>
      <p>
        Usuário selecionado: {usuarioExibido.nome} (Nível: {usuarioExibido.nivelAcesso})
      </p>

      <input
        type="text"
        placeholder="Filtrar por nome, e-mail ou ID..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px", width: "300px" }}
      />

      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Cargo</th>
            <th>Nível Atual</th>
            <th>Ações (Somente para administradores)</th>
          </tr>
        </thead>
        <tbody>
          {usuariosFiltrados.map(user => (
            <tr key={user.id} style={{ backgroundColor: corLinha(user.nivelAcesso) }}>
              <td>{user.nome}</td>
              <td>{user.email}</td>
              <td>{user.cargo}</td>
              <td>Nível {user.nivelAcesso}</td>
              <td>
                {podeEditar(usuarioLogado) && (
                  <>
                    <select
                      value={user.nivelAcesso}
                      onChange={(e) => handleChangeNivel(user.id, e.target.value)}
                    >
                      <option value={1}>Nível 1 (Admin)</option>
                      <option value={2}>Nível 2 (Editor)</option>
                      <option value={3}>Nível 3 (Comum)</option>
                    </select>
                    <button
                      onClick={() => alert("Alteração salva!")}
                      style={{ marginLeft: "10px" }}
                    >
                      Salvar
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
