# Farmácias de Serviço

> Catálogo nacional de farmácias e farmácias de serviço do dia em Portugal.

- Fonte: Infarmed / Linha 1400
- Prefixo: `https://api.apiaberta.pt/v1/farmacias`
- HTML: https://apiaberta.pt/dados/farmacias
- Markdown: https://apiaberta.pt/dados/farmacias.md

## Endpoints

### GET `/v1/farmacias`

Catálogo de farmácias licenciadas.

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `q` | query | string | Pesquisa por nome |
| `district` | query | string | Nome do distrito |
| `municipality` | query | string | Código INE do município (ex.: 1106) |
| `page` | query | integer | Página (default 1) |
| `limit` | query | integer | 1–100 (default 20) |

```bash
curl "https://api.apiaberta.pt/v1/farmacias?district=Lisboa&limit=5"
```

### GET `/v1/farmacias/:id`

Detalhe de uma farmácia (alvará Infarmed).

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `id` | path | string (obrigatório) | Identificador / número de alvará |

```bash
curl https://api.apiaberta.pt/v1/farmacias/2551
```

### GET `/v1/farmacias/servico`

Farmácias de serviço do dia (turno 9h–9h, hora de Lisboa).

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `page` | query | integer | Página (default 1) |
| `limit` | query | integer | 1–100 (default 20) |

```bash
curl https://api.apiaberta.pt/v1/farmacias/servico
```

### GET `/v1/farmacias/servico/:municipality`

Farmácias de serviço num município (código INE).

| Parâmetro | Onde | Tipo | Descrição |
|---|---|---|---|
| `municipality` | path | string (obrigatório) | Código INE (ex.: 1106 = Lisboa) |

```bash
curl https://api.apiaberta.pt/v1/farmacias/servico/1106
```

### GET `/v1/farmacias/municipios`

Concelhos com contagens de farmácias e de serviço.

```bash
curl https://api.apiaberta.pt/v1/farmacias/municipios
```

### GET `/v1/farmacias/meta`

Metadados, fontes e estatísticas do conector.

```bash
curl https://api.apiaberta.pt/v1/farmacias/meta
```
