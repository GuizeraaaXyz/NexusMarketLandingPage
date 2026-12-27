
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ArrowRight,
  Store,
  Package,
  ScanLine,
  LayoutDashboard,
  Check,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';

import './style.css';

const contact = import.meta.env.VITE_DISCORD_URL || '';
const demo = import.meta.env.VITE_DEMO_URL || '';

const plans = [
  ['Monthly', '29,90', '30 dias'],
  ['Quarterly', '79,90', '90 dias'],
  ['Lifetime', '249,90', 'Permanente']
];

function App() {
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState('');

  function go(url: string) {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setNotice('O link comercial ainda não foi configurado.');
    }
  }

  return (
    <>
      <header>
        <a className="brand" href="#">
          <img
            src={`${import.meta.env.BASE_URL}logo-nexus.png`}
            alt="Nexus Market"
            className="brand-logo"
          />
        </a>

        <button
          className="mobile"
          aria-label="Menu"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>

        <nav className={menu ? 'open' : ''}>
          <a href="#recursos" onClick={() => setMenu(false)}>Recursos</a>
          <a href="#planos" onClick={() => setMenu(false)}>Licenças</a>
          <a href="#faq" onClick={() => setMenu(false)}>FAQ</a>
          <a href="/suporte">Suporte</a>

          <button className="outline" onClick={() => go(contact)}>
            Discord <ArrowUpRight size={15} />
          </button>
        </nav>
      </header>

      <main>
        <section className="hero linear-hero">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="eyebrow">
              <i /> NEXUS MARKET — COMMERCE PLATFORM
            </div>

            <h1>
              Seu comércio.<br />
              <em>Sem limites.</em>
            </h1>

            <p>
              A infraestrutura comercial para o seu Discord.
              Gerencie lojas, produtos e vendas em uma única plataforma.
            </p>

            <div className="actions">
              <a className="primary" href="#planos">
                Adquirir licença <ArrowRight size={17} />
              </a>

              <button className="outline" onClick={() => go(demo)}>
                Ver demonstração <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>

          <motion.div
            className="linear-showcase"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="showcase-frame">
              <img
                src={`${import.meta.env.BASE_URL}dashboard.png`}
                alt="Painel administrativo do Nexus Market"
                draggable={false}
                loading="eager"
              />
            </div>
          </motion.div>
        </section>

        <section id="recursos">
          <div className="section-label">01 / RECURSOS</div>

          <h2>
            Uma operação.<br />
            Um único sistema.
          </h2>

          <div className="features">
            {[
              [Store, 'Multi-lojas', 'Organize diferentes vendedores e lojas dentro do servidor.'],
              [Package, 'Catálogo', 'Gerencie seus produtos e estoque.'],
              [ScanLine, 'Pagamentos PIX', 'Simplifique o processo de pagamento dos clientes.'],
              [LayoutDashboard, 'Administração', 'Centralize o gerenciamento da sua operação.']
            ].map(([Icon, title, desc]: any) => (
              <article key={title}>
                <Icon size={25} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="planos">
          <div className="section-label">02 / LICENÇAS</div>

          <h2>Escolha como crescer.</h2>
          <p>Assinatura flexível ou pagamento único.</p>

          <div className="plans">
            {plans.map(([name, price, period], i) => (
              <article
                className={i === 2 ? 'featured' : ''}
                key={name}
              >
                <small>{name.toUpperCase()}</small>

                <h3>
                  <span>R$</span> {price}
                </h3>

                <p>Licença: {period}</p>
                <hr />

                {[
                  'Acesso ao sistema',
                  'Licenciamento Nexus',
                  'Hospedagem opcional'
                ].map(t => (
                  <div className="check" key={t}>
                    <Check size={16} />
                    {t}
                  </div>
                ))}

                <button
                  className={i === 2 ? 'primary' : 'outline'}
                  onClick={() => go(contact)}
                >
                  Consultar licença <ArrowUpRight size={16} />
                </button>
              </article>
            ))}
          </div>

          <small className="muted">
            Preços de lançamento propostos. Confirme condições,
            suporte e atualizações antes da contratação.
          </small>
        </section>

        <section id="faq">
          <div className="section-label">03 / FAQ</div>
          <h2>Sem dúvidas.</h2>

          {[
            [
              'Preciso hospedar o bot?',
              'A hospedagem é opcional e pode ser contratada separadamente.'
            ],
            [
              'Como funciona a licença vitalícia?',
              'A licença é permanente, com condições de suporte e atualização definidas na contratação.'
            ],
            [
              'Como adquirir?',
              'Entre em contato pelo Discord para consultar a disponibilidade e finalizar a compra.'
            ]
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q} <ChevronDown size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section className="closing">
          <div className="section-label">NEXUS MARKET / COMMERCE</div>

          <h2>
            O próximo nível<br />
            da sua loja.
          </h2>

          <button className="primary" onClick={() => go(contact)}>
            Falar com a equipe <ArrowUpRight size={18} />
          </button>
        </section>
      </main>

      <footer>
        <a className="brand" href="#">
          <img
            src="/logo-nexus.png"
            alt="Nexus Market"
            className="brand-logo"
          />
        </a>

        <a href="/suporte">Suporte</a>
        <a href="/privacidade">Política de privacidade</a>
        <span>© {new Date().getFullYear()} Nexus Market</span>
      </footer>

      {notice && (
        <div role="alert" className="toast">
          {notice}

          <button
            aria-label="Fechar"
            onClick={() => setNotice('')}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
