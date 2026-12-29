# Fundos Europeus

> Beneficiários e projectos de fundos europeus em Portugal (PT2020, REACT-EU, MAR 2020, PT2030, PRR).

- Fonte: AD&C / Recuperar Portugal
- Prefixo: `https://api.apiaberta.pt/v1/fundos-eu`
- HTML: https://apiaberta.pt/dados/fundos-eu
- Markdown: https://apiaberta.pt/dados/fundos-eu.md

## Endpoints

### GET `/v1/fundos-eu/stats`

Totais por fonte, NIF distintos, empresas e última actualização.

```bash
curl https://api.apiaberta.pt/v1/fundos-eu/stats
```

### GET `/v1/fundos-eu/fontes`

Fontes oficiais, licenças, last_modified e contagens.

```bash
curl https://api.apiaberta.pt/v1/fundos-eu/fontes
```

### GET `/v1/fundos-eu/beneficiarios`

Beneficiários identificados por NIF. Pessoas singulares anonimizadas ficam de fora.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `nif` | query | string | NIF com 9 dígitos |
| `nome` | query | string | Pesquisa no nome |
| `fonte` | query | string | pt2020, react-eu, mar2020, pt2030 ou prr |
| `periodo` | query | string | 2014-2020, 2021-2027 ou prr |
| `tipo` | query | string | empresa, organismo-publico ou outro |
| `page` | query | integer | Página (default 1) |
| `limit` | query | integer | 1–100 (default 20) |

```bash
curl "https://api.apiaberta.pt/v1/fundos-eu/beneficiarios?nif=504972944"
```

### GET `/v1/fundos-eu/beneficiarios/:nif`

Todos os fundos europeus de um NIF, por fonte e programa.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `nif` | path | string (obrigatório) | NIF com 9 dígitos |

```bash
curl https://api.apiaberta.pt/v1/fundos-eu/beneficiarios/504972944
```

### GET `/v1/fundos-eu/projetos`

Projectos e operações financiados.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `nif` | query | string | NIF do beneficiário |
| `fonte` | query | string | pt2020, react-eu, mar2020, pt2030 ou prr |
| `programa` | query | string | Pesquisa no nome do programa |
| `concelho` | query | string | Concelho (só PRR) |
| `periodo` | query | string | 2014-2020, 2021-2027 ou prr |
| `page` | query | integer | Página (default 1) |
| `limit` | query | integer | 1–100 (default 20) |

```bash
curl "https://api.apiaberta.pt/v1/fundos-eu/projetos?fonte=prr&limit=5"
```

### GET `/v1/fundos-eu/projetos/:id`

Detalhe de um projecto (id = fonte:codigo_operacao).

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `id` | path | string (obrigatório) | fonte:codigo_operacao |

```bash
curl https://api.apiaberta.pt/v1/fundos-eu/projetos/mar2020:MAR20-01-77P1-FEAMP-000006
```

### GET `/v1/fundos-eu/meta`

Metadados, fontes e estatísticas do conector.

```bash
curl https://api.apiaberta.pt/v1/fundos-eu/meta
```
