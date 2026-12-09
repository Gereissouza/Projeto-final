import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PersonalityFilters from '../components/FiltrosPersonalidade.jsx';
import PetCard from '../components/CartaoAnimal.jsx';
import HowItWorks from '../components/ComoFunciona.jsx';
import '../styles/Inicio.css';

export default function Home({ pets, favoritos, onFavoritar }) {
  const [selecionadas, setSelecionadas] = useState([]);

  useEffect(() => {
    document.title = 'PetLife — Adote. Cuide. Faça a diferença.';
  }, []);

  function alternarPersonalidade(id) {
    if (selecionadas.includes(id)) {
      setSelecionadas(selecionadas.filter((item) => item !== id));
    } else {
      setSelecionadas([...selecionadas, id]);
    }
  }

  const destaques = pets
    .filter((pet) => selecionadas.length === 0 || pet.personalidades.some((p) => selecionadas.includes(p)))
    .slice(0, 3);

  return (
    <div>
      <section id="inicio" className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="hero-stat">
              <i className="fa-solid fa-paw"></i> {pets.length} animais esperando por um lar
            </span>

            <h1>Uma amizade<br />pode mudar<br /><span>duas vidas.</span></h1>

            <p>Adote um pet e descubra o amor incondicional.</p>

            <div className="hero-actions">
              <Link to="/animais" className="btn-primary">
                Conheça nossos animais <i className="fa-solid fa-arrow-right"></i>
              </Link>

              <Link to="/cadastrar" className="btn-secondary">
                <i className="fa-solid fa-plus"></i> Cadastrar animal
              </Link>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img
              src="https://i.ibb.co/Y4M9whf3/image.png"
              alt="Cachorro dourado e gato rajado lado a lado"
              className="hero-img"
            />
          </div>
        </div>
      </section>

      <PersonalityFilters selecionadas={selecionadas} onAlternar={alternarPersonalidade} />

      <section id="animais" className="featured-pets">
        <div className="container">
          <div className="section-header">
            <div>
              <h2><i className="fa-solid fa-paw"></i> Nossos Animais em Destaque</h2>
              <p className="section-subtitle">Passe o mouse sobre um pet para descobrir sua personalidade e acessar seu perfil.</p>
            </div>

            <Link to="/animais" className="view-all">
              Ver mais <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          {destaques.length > 0 ? (
            <div className="pets-grid">
              {destaques.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  isFavorito={favoritos.includes(pet.id)}
                  onFavoritar={onFavoritar}
                />
              ))}
            </div>
          ) : (
            <div className="estado-vazio">
              <i className="fa-solid fa-paw"></i>
              <h3>Nenhum animal com essa personalidade</h3>
              <p>Tente outro traço ou veja a lista completa.</p>
              <div className="estado-vazio-acoes">
                <button type="button" className="btn-ghost" onClick={() => setSelecionadas([])}>
                  Limpar seleção
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <HowItWorks />
    </div>
  );
}