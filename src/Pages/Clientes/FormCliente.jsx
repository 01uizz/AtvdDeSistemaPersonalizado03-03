import { useState } from 'react';
import { api } from '../../Services/api';
import { toast } from 'sonner';


export function FormCliente({ onClienteCadastrado }) {
  const [novoCliente, setNovoCliente] = useState({
    nomeFazenda: '',
    proprietario: '',
    whatsapp: '',
    email: ''
  });

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post('/clientes', novoCliente);

      toast.success("Fazenda cadastrada com sucesso!");

      setNovoCliente({
        nomeFazenda: '',
        proprietario: '',
        whatsapp: '',
        email: ''
      });

      onClienteCadastrado();

    } catch (error) {
      toast.error("Erro ao cadastrar cliente.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md mb-8 grid grid-cols-1 md:grid-cols-4 gap-4 items-end border border-gray-100">

      {/* Nome Fazenda */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
          Nome da Fazenda
        </label>
        <input
          required
          type="text"
          className="w-full border p-2 rounded-md"
          value={novoCliente.nomeFazenda}
          onChange={e => setNovoCliente({
            ...novoCliente,
            nomeFazenda: e.target.value
          })}
        />
      </div>

      {/* Proprietário */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
          Proprietário
        </label>
        <input
          required
          type="text"
          className="w-full border p-2 rounded-md"
          value={novoCliente.proprietario}
          onChange={e => setNovoCliente({
            ...novoCliente,
            proprietario: e.target.value
          })}
        />
      </div>

      {/* WhatsApp */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
          WhatsApp
        </label>
        <input
          required
          type="text"
          className="w-full border p-2 rounded-md"
          value={novoCliente.whatsapp}
          onChange={e => setNovoCliente({
            ...novoCliente,
            whatsapp: e.target.value
          })}
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
          Email
        </label>
        <input
          required
          type="email"
          className="w-full border p-2 rounded-md"
          value={novoCliente.email}
          onChange={e => setNovoCliente({
            ...novoCliente,
            email: e.target.value
          })}
        />
      </div>

      <button className="bg-green-700 text-white font-bold py-2 px-4 rounded-md col-span-full">
        + Cadastrar Cliente
      </button>
    </form>
  );
}