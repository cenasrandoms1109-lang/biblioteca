import React from 'react';
import Layout from '@theme/Layout';
import styles from './equipa.module.css';

const grupos = [
  {
    titulo: 'Coordenadores',
    membros: [
      {
        nome: 'João Balbino',
        funcao: 'Coordenadora',
        descricao: 'Coordenando o projeto e desenvolvendo a estrutura do projecto.',
      },
    ],
  },
  {
    titulo: 'Programadores',
    membros: [
      {
        nome: 'Gonçalo Losada',
        funcao: 'Programador',
        descricao: 'Desenvolvendo a parte da pesquisa e livro.',
      },
      {
        nome: 'Diogo Caetano',
        funcao: 'Programador',
        descricao: 'Desenvolvendo o catalogo e livros',
      },
      {
        nome: 'Kristian Saraiva',
        funcao: 'Programador',
        descricao: 'Desenvolvendo a parte dos livros, stocks e menu.',
      }
    ]
  }
];

// Gera sempre a mesma cor para o mesmo nome
function corDoNome(nome) {
  let hash = 0;
  for (const c of nome) hash = c.charCodeAt(0) + ((hash << 5) - hash);
  return `hsl(${Math.abs(hash) % 360}, 55%, 45%)`;
}

function iniciais(nome) {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0][0];
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';
  return (primeira + ultima).toUpperCase();
}

function Membro({nome, funcao, descricao, areas = [], link}) {
  return (
    <article className={styles.cartao}>
      <div className={styles.avatar} style={{background: corDoNome(nome)}} aria-hidden="true">
        {iniciais(nome)}
      </div>
      <h3 className={styles.nome}>{nome}</h3>
      <p className={styles.funcao}>{funcao}</p>
      {descricao && <p className={styles.descricao}>{descricao}</p>}
      {areas.length > 0 && (
        <ul className={styles.etiquetas}>
          {areas.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      )}
      {link && (
        <a className={styles.link} href={link} target="_blank" rel="noopener noreferrer">
          Ver perfil →
        </a>
      )}
    </article>
  );
}

export default function Equipa() {
  return (
    <Layout title="Equipa" description="Conheça as pessoas por trás do projeto">
      <header className={styles.cabecalho}>
        <div className="container">
          <h1>A nossa equipa</h1>
          <p>As pessoas por trás do projeto.</p>
        </div>
      </header>

      <main className="container margin-vert--lg">
        {grupos.map((g) => (
          <section key={g.titulo} className={styles.grupo}>
            <h2>{g.titulo}</h2>
            <div className={styles.grelha}>
              {g.membros.map((m) => (
                <Membro key={m.nome} {...m} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </Layout>
  );
}