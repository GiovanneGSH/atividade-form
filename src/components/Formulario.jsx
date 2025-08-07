import React, {useState} from "react";

function Formulario() {

    const[nome,setNome] = useState("");
    const[sobrenome,setSobrenome] = useState("");
    const[email,setEmail] = useState("");
    const[telefone,setTelefone] = useState("");
    const[rua,setRua] = useState("");
    const[complemento,setComplemento] = useState("");
    const[cidade,setCidade] = useState("");
    const[estado,setEstado] = useState("");
    const[cep,setCep] = useState("");

    const[cliente,setCliente] = useState({});

    function cadastrarCliente(e) {
        e.preventDefault();setCliente({
            nome: nome,
            sobrenome: sobrenome,
            email: email,
            telefone: telefone,
            rua: rua,
            complemento: complemento,
            cidade: cidade,
            estado: estado,
            cep: cep
        });
        setNome("");
        setSobrenome("");
        setEmail("");
        setTelefone("");
        setRua("");
        setComplemento("");
        setCidade("");
        setEstado("");
        setCep("");
    }

  return (
    <div className="container">

      <section>
      
      <h1>Formulário de Cadastro de Clientes</h1>

      </section>

      <form onSubmit={cadastrarCliente} className="formulario">
        <label>Nome Completo*</label>
        <label>Primeiro Nome</label>
        <input type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)}/>
        <label>Sobrenome</label>
        <input type="text "id="sobrenome" value={sobrenome} onChange={(e) => setSobrenome(e.target.value)}/>
        <label>E-mail</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
        <label>Número de Telefone</label>
        <input type="text" placeholder="(00) 00000-0000" id="telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)}/>
        <label>Favor inserir um número de telefone válido.</label>
        <label>Endereço*</label>
        <label>Rua</label>
        <input type="text" id="rua" value={rua} onChange={(e) => setRua(e.target.value)}/>
        <label>Complemento</label>
        <input type="text" id="text" value={complemento} onChange={(e) => setComplemento(e.target.value)} />
        <label>Cidade</label>
        <input type="text" id="text" value={cidade} onChange={(e) => setCidade(e.target.value)}/>
        <label>Estado</label>
        <input type="text" id="text" value={estado} onChange={(e) => setEstado(e.target.value)}/>
        <label>CEP</label>
        <input type="text" id="text" value={cep} onChange={(e) => setCep(e.target.value)}/>
        <button type="submit" id="botao">Enviar</button>
      </form>   
      <section>

      <span>{cliente.nome}</span>
      <span>{cliente.sobrenome}</span>
      <span>{cliente.email}</span>
      <span>{cliente.telefone}</span>
      <span>{cliente.rua}</span>
      <span>{cliente.complemento}</span>
      <span>{cliente.cidade}</span>
      <span>{cliente.estado}</span>
      <span>{cliente.cep}</span>
      
      </section>

    </div>
  );
}
export default Formulario;
