import React, { useState } from 'react';
import InputField from '../components/InputField'; 

const ContatoPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = { name, email, subject, message };
    console.log("Dados do formulário:", formData);
    alert('Mensagem enviada! (Verifique o console para ver os dados)');
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
            Entre em contato
          </h1>
          <p className="text-lg text-gray-700">
            Estamos à disposição para esclarecer dúvidas e discutir como nossa solução pode ajudar o HC.
          </p>
        </header>

        <form 
          onSubmit={handleSubmit}
          className="bg-sky-200 p-8 rounded-2xl shadow-lg max-w-2xl mx-auto"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Envie uma Mensagem</h2>

        
          <div className="space-y-6">
            <InputField 
              label="Nome"
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              helperText="Digite um nome com pelo menos 3 letras."
            />

            <InputField 
              label="Email"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              helperText="Digite um e-mail válido."
            />

            <InputField 
              label="Assunto"
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              helperText="O assunto deve ter pelo menos 5 caracteres."
            />

  
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mensagem</label>
              <textarea 
                id="message" 
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500"
                required
              ></textarea>
            </div>
          </div>

          <div className="mt-8">
            <button 
              type="submit"
              className="w-full bg-sky-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
              Enviar Mensagem
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContatoPage;