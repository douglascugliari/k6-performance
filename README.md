# K6 Performance Testing Suite

Suite completa de testes de performance utilizando K6 para validar a resiliência e escalabilidade da API.

## 📋 Sumário

- [Cenários de Teste](#cenários-de-teste)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Execução](#execução)
- [Configurações](#configurações)
- [Métricas e Thresholds](#métricas-e-thresholds)
- [Estrutura do Projeto](#estrutura-do-projeto)

## 🧪 Cenários de Teste

### Smoke Test
Validação rápida de funcionalidade básica da API.
- **VUs**: 1
- **Duração**: 10s
- **Objetivo**: Verificar se a API está respondendo corretamente

```bash
npm run test:smoke
```

### Load Test
Testes de carga em múltiplas configurações:

#### Constant Load
- **VUs**: 50
- **Duração**: 5min
- **Objetivo**: Simular operação normal do sistema

#### Ramp Up Load
- **VUs**: 0→100 (2min aquecimento)
- **Pico sustentado**: 5min
- **Cooldown**: 2min
- **Objetivo**: Simular horário de pico gradual

#### Arrival Rate
- **Taxa**: 200 req/s
- **Duração**: 3min
- **VUs**: 50-200 (alocação dinâmica)
- **Objetivo**: Controlar RPS independente de VUs

```bash
npm run test:load
```

### Stress Test
Teste progressivo para encontrar limites do sistema.
- **Etapas**: 100→200→300→400 VUs
- **Duração total**: ~33min
- **Objetivo**: Identificar pontos de quebra sob carga crescente

```bash
npm run test:stress
```

### Spike Test
Teste de resiliência a picos súbitos de tráfego.
- **Baseline**: 10 VUs
- **Pico**: 500 VUs em 30s
- **Sustentação**: 1min
- **Recuperação**: 2min
- **Objetivo**: Validar comportamento sob picos extremos

```bash
npm run test:spike
```

## ✅ Pré-requisitos

- Node.js (v18+)
- pnpm (recomendado) ou npm/yarn
- K6 instalado globalmente (opcional, via package.json)

## 🚀 Instalação

```bash
# Clonar o repositório
git clone <repository-url>
cd K6-performance

# Instalar dependências
pnpm install

# Ou com npm
npm install
```

## 🏃 Execução

### Executar cenários individuais
```bash
# Smoke test
pnpm test:smoke

# Load test
pnpm test:load

# Stress test
pnpm test:stress

# Spike test
pnpm test:spike
```

### Executar com K6 diretamente
```bash
k6 run src/scenarios/smoke/smoke.test.js
k6 run src/scenarios/load/load.test.js
```

### Variáveis de ambiente
```bash
# Definir ambiente (padrão: production)
ENVIRONMENT=staging k6 run src/scenarios/smoke/smoke.test.js
```

## ⚙️ Configurações

### Ambientes
- **Production**: `https://serverest.dev`
- **Timeout**: 30s

Configurações em `src/config/environments.js`

### Thresholds (SLOs)
- **Latência P95**: < 500ms
- **Latência P99**: < 1500ms
- **Taxa de falha**: < 1%
- **Checks de negócio**: > 99% sucesso
- **Checkout**: P95 < 800ms
- **Search**: P95 < 300ms

Configurações em `src/config/thresholds.js`

## 📊 Métricas e Thresholds

Todos os testes monitoram:
- Latência de requisições HTTP
- Taxa de falhas
- Taxa de sucesso dos checks
- Métricas customizadas por endpoint

### Interpretação dos Resultados

- **✅ Pass**: Todos os thresholds atendidos
- **⚠️ Warning**: Thresholds próximos do limite
- **❌ Fail**: Thresholds violados

## 📁 Estrutura do Projeto

```
src/
├── api/
│   └── user-api.js          # Cliente HTTP da API
├── config/
│   ├── environments.js      # Configurações de ambiente
│   └── thresholds.js        # SLOs e métricas
├── scenarios/
│   ├── smoke/
│   │   └── smoke.test.js    # Teste de fumaça
│   ├── load/
│   │   └── load.test.js     # Testes de carga
│   ├── stress/
│   │   └── stress.test.js   # Teste de stress
│   └── spike/
│       └── spike.test.js    # Teste de pico
└── utils/
    └── http-client.js       # Utilitário HTTP
```

## 🔧 Personalização

### Adicionar novos cenários
1. Criar arquivo em `src/scenarios/{tipo}/{nome}.test.js`
2. Importar `UserApi` e `thresholds`
3. Definir `options` com executor e configurações
4. Implementar função `default()` com lógica do teste

### Modificar thresholds
Editar `src/config/thresholds.js` conforme SLOs do seu negócio.

### Configurar novos ambientes
Adicionar entradas em `src/config/environments.js`.

## 📈 Boas Práticas

1. **Execute smoke tests primeiro** antes de testes mais pesados
2. **Monitore recursos** durante testes de stress
3. **Use tags** para diferenciar cenários em dashboards
4. **Ajuste VUs** conforme capacidade do ambiente
5. **Documente resultados** para análise de tendências

## 🐛 Troubleshooting

### Problemas comuns
- **Timeout errors**: Verificar configuração de timeout e disponibilidade da API
- **High failure rates**: Validar autenticação e endpoints
- **Memory issues**: Reduzir número de VUs ou duração do teste

### Logs e Debug
```bash
# Verbose output
k6 run --verbose src/scenarios/smoke/smoke.test.js

# Com tags específicas
k6 run --tag scenario=smoke src/scenarios/smoke/smoke.test.js
```

## 📝 Licença

ISC License
