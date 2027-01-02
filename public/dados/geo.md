# Dados Geográficos

> Distritos, municípios, freguesias e códigos postais. Os códigos postais vêm de dados abertos (OpenStreetMap e, quando disponível, a Base Nacional de Moradas do INE). A cobertura é parcial e não é a lista oficial dos CTT. Atribuição: © contribuidores OpenStreetMap, ODbL.

- Fonte: DGT — CAOP; OpenStreetMap (ODbL); INE (CC BY 4.0)
- Prefixo: `https://api.apiaberta.pt/v1/geo`
- HTML: https://apiaberta.pt/dados/geo
- Markdown: https://apiaberta.pt/dados/geo.md

## Endpoints

### GET `/v1/geo/districts`

Lista de distritos.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `geojson` | query | string | true para incluir geometria |

```bash
curl https://api.apiaberta.pt/v1/geo/districts
```

### GET `/v1/geo/districts/:id`

Distrito pelo código INE.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `id` | path | string (obrigatório) | codigoine |

```bash
curl https://api.apiaberta.pt/v1/geo/districts/11
```

### GET `/v1/geo/municipalities`

Municípios, com filtro por distrito.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `district` | query | string | Nome do distrito |
| `page` | query | integer | Página |
| `limit` | query | integer | Por página (default 50) |

```bash
curl "https://api.apiaberta.pt/v1/geo/municipalities?district=Lisboa"
```

### GET `/v1/geo/municipalities/:slug`

Município pelo slug.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `slug` | path | string (obrigatório) | Slug (ex.: lisboa) |

```bash
curl https://api.apiaberta.pt/v1/geo/municipalities/lisboa
```

### GET `/v1/geo/municipalities/:slug/parishes`

Freguesias de um município.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `slug` | path | string (obrigatório) | Slug do município |

```bash
curl https://api.apiaberta.pt/v1/geo/municipalities/lisboa/parishes
```

### GET `/v1/geo/parishes`

Lista de freguesias.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `municipality` | query | string | Nome do município |

```bash
curl "https://api.apiaberta.pt/v1/geo/parishes?municipality=Lisboa"
```

### GET `/v1/geo/postal/search`

Pesquisa códigos postais pelo nome da rua. Cobertura parcial a partir de dados abertos.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `q` | query | string (obrigatório) | Nome da rua, mínimo 3 letras. Insensível a acentos e maiúsculas. |
| `municipality` | query | string | Filtro por concelho |
| `locality` | query | string | Filtro por localidade |
| `limit` | query | integer | Predefinição 10, máximo 50 |

```bash
curl "https://api.apiaberta.pt/v1/geo/postal/search?q=liberd%20av"
```

### GET `/v1/geo/postal/:code`

Lookup de código postal com dados abertos locais. Aceita XXXX-XXX ou 7 dígitos. Com fields=basic devolve só as ruas. Sem dados locais devolve 404. Cobertura parcial.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `code` | path | string (obrigatório) | XXXX-XXX ou 7 dígitos |
| `fields` | query | string | basic para a versão leve, sem pontos |

```bash
curl https://api.apiaberta.pt/v1/geo/postal/1000-001
```

### GET `/v1/geo/meta`

Contagens, fontes, licenças, atribuição e cobertura postal.

```bash
curl https://api.apiaberta.pt/v1/geo/meta
```
