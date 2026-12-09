# PetLife (Versão React Simplificada)

Projeto de adoção responsável de animais desenvolvido em **React** com **Vite**.

## Estrutura de Pastas

```text
petlife-simples/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # Ponto de entrada e CSS global
    ├── App.jsx                   # Rotas e estados principais (localStorage)
    ├── data/
    │   └── animais.js            # Dados iniciais e funções auxiliares
    ├── styles/
    │   └── estilos.css           # Estilos globais (cabeçalho, rodapé, cards, botões)
    ├── components/
    │   ├── Cabecalho.jsx         # Barra superior e busca
    │   ├── Rodape.jsx            # Rodapé da aplicação
    │   ├── CartaoAnimal.jsx      # Card individual de cada animal
    │   ├── FiltrosPersonalidade.jsx
    │   └── ComoFunciona.jsx
    └── pages/
        ├── Inicio.jsx / Inicio.css
        ├── Animais.jsx / Animais.css
        ├── PerfilAnimal.jsx / PerfilAnimal.css
        ├── FormularioAnimal.jsx / FormularioAnimal.css
        ├── Favoritos.jsx / Favoritos.css
        ├── Solicitacoes.jsx / Solicitacoes.css
        └── Sobre.jsx / Sobre.css
```

## Como rodar

```bash
npm install
npm run dev
```
