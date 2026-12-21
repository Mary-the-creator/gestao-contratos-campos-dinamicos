# Formulário dinâmico de gestão de contratos

Um único item de catálogo que se adapta a cinco tipos de solicitação.

**Situação:** Em DEV · **Área:** Catálogo e widgets

![Protótipo](tela.png)

## Problema
Campos de compra apareciam em solicitações de venda (e vice-versa), confundindo quem preenchia.

## Solução
- Mapa declarativo de campos por tipo: visível, obrigatório ou opcional
- Regras de Basis exibidas apenas quando a operação exige
- Visibilidade centralizada em Catalog Client Scripts, mantendo as UI Policies iguais às de produção
- Matriz campo x tipo documentada para validação com a área

## Como funciona
```mermaid
flowchart LR
  T[Tipo] --> M[Mapa de campos] --> F[Visibilidade e obrigatoriedade]
  O[Operação] --> B[Campos de Basis]
```

## Tecnologias
Catalog Client Scripts · Variable Sets · UI Policies · Update Sets

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `mapa-por-tipo.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.
