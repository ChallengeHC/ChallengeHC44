import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  
  const getActiveLinkStyle = ({ isActive }: { isActive: boolean }): React.CSSProperties | undefined => {
    return isActive
      ? { color: '#363738', borderBottom: '3px solid #0da1e5', paddingBottom: '0.5rem' }
      : { color: '#83878f', paddingBottom: '0.5rem' };
  };

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        {}
        <div className="flex items-center space-x-2">
          <img className="h-8 w-auto" src="/src/assets/icone-header.png" alt="Ícone TeleConsulta Bot" />
          <h1 className="text-xl font-bold text-gray-800">TeleConsulta LKR Bot</h1>
        </div>

        {}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="sr-only">Abrir menu principal</span>
            {}
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        {}
        <ul className="hidden lg:flex items-center gap-10">
  <li>
    <NavLink 
      to="/" 
      style={getActiveLinkStyle} 
      className="text-lg font-semibold leading-6"
    >
      Início
    </NavLink>
  </li>

  <li>
    <NavLink 
      to="/integrantes" 
      style={getActiveLinkStyle} 
      className="text-lg font-semibold leading-6"
    >
      Integrantes
    </NavLink>
  </li>

  <li>
    <NavLink 
      to="/demobot" 
      style={getActiveLinkStyle} 
      className="text-lg font-semibold leading-6"
    >
      Demo do Bot
    </NavLink>
  </li>

  <li>
    <NavLink 
      to="/faq" 
      style={getActiveLinkStyle} 
      className="text-lg font-semibold leading-6"
    >
      FAQ
    </NavLink>
  </li>

  <li>
    <NavLink 
      to="/contato" 
      style={getActiveLinkStyle} 
      className="text-lg font-semibold leading-6"
    >
      Contato
    </NavLink>
  </li>

  <li className="flex items-center gap-4 ml-8">
    <NavLink 
      to="/auth" 
      className="text-sky-600 font-semibold hover:underline text-lg flex items-center leading-6"
    >
      Entrar
    </NavLink>

    <NavLink 
      to="/register"
      className="bg-sky-500 hover:bg-sky-600 text-white font-semibold text-lg px-4 py-[6px] rounded-md shadow-md transition flex items-center"
    >
      Cadastrar-se
    </NavLink>
  </li>
</ul>
      </nav>

      {}
      {isMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 z-50" />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">TeleConsulta Bot</span>
                <img className="h-8 w-auto" src="/icone-header.png" alt="" />
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="sr-only">Fechar menu</span>
                {}
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  <NavLink
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Início
                  </NavLink>
                  <NavLink
                    to="/integrantes"
                    onClick={() => setIsMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Integrantes
                  </NavLink>
                  <NavLink
                    to="/demobot"
                    onClick={() => setIsMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Demo do Bot
                  </NavLink>
                  <NavLink
                    to="/faq"
                    onClick={() => setIsMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    FAQ
                  </NavLink>
                  <NavLink
                    to="/contato"
                    onClick={() => setIsMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Contato
                  </NavLink>

                  <div className="mt-6 flex flex-col gap-3">
                    <NavLink
                      to="/auth"
                      onClick={() => setIsMenuOpen(false)}
                      className="text-sky-600 font-semibold hover:underline text-center"
                    >
                      Entrar
                    </NavLink>

                    <NavLink
                      to="/register"
                      onClick={() => setIsMenuOpen(false)}
                      className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition text-center"
                    >
                      Cadastre-se
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
