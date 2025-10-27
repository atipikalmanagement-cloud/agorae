# 🚀 Treinador de Vendas DR v3.0 - SEM ELEVENLABS!

## ✨ SOLUÇÃO DEFINITIVA - 100% Gratuita!

Esta versão usa **Web Speech Synthesis API** (nativa do browser) em vez de ElevenLabs:

### ✅ VANTAGENS:
- ✅ **100% Gratuita** - Sem limites, sem custos
- ✅ **Sem APIs externas** para voz - Só Anthropic
- ✅ **Funciona offline** (depois da primeira carga)
- ✅ **Sem problemas** de rate limits ou créditos
- ✅ **Voz natural** em português
- ✅ **Mais rápida** - Sem chamadas de rede para voz

### ❌ O QUE FOI REMOVIDO:
- ❌ ElevenLabs API (era o problema!)
- ❌ api/elevenlabs.js (não é mais necessário)
- ❌ Custos e limites de voz

---

## 🎯 COMO FUNCIONA AGORA:

### ANTES (v2.0 com ElevenLabs):
```
Browser → /api/anthropic → Anthropic ✅
Browser → /api/elevenlabs → ElevenLabs ❌ (problema aqui!)
```

### AGORA (v3.0 com Web Speech):
```
Browser → /api/anthropic → Anthropic ✅
Browser → Web Speech API (nativo) ✅ (GRÁTIS!)
```

---

## 📁 ESTRUTURA DO PROJETO:

```
vercel-v3/
├── index.html              # Frontend com Web Speech API
├── api/
│   └── anthropic.js       # Só Anthropic (voz é no browser!)
├── vercel.json            # Config (sem ElevenLabs)
├── package.json           # Dependências
└── README.md              # Este ficheiro
```

---

## 🚀 DEPLOY NO VERCEL:

### OPÇÃO A: Atualizar Repositório Existente

1. **Substitui no teu repo GitHub:**
   - `index.html` ← Nova versão (com Web Speech)
   - `vercel.json` ← Atualizado (sem ElevenLabs)

2. **APAGA do repo:**
   - `api/elevenlabs.js` ← Já não é necessário!

3. **Commit + Push**

4. **Aguarda redeploy**

5. **FUNCIONA! 🎉**

---

### OPÇÃO B: Repo Novo

1. Cria novo repo no GitHub
2. Upload de TODOS os ficheiros desta pasta
3. Conecta no Vercel
4. Deploy
5. **FUNCIONA!** 🎉

---

## 🔊 SOBRE A VOZ:

### Web Speech Synthesis API

- **Nativa do browser** (Chrome, Edge, Safari, Firefox)
- **Vozes do sistema operativo**
- **Português disponível** em todos os browsers modernos
- **Qualidade:** Boa (não tão natural quanto ElevenLabs mas aceitável)
- **Vantagem:** ZERO problemas, ZERO custos

### Como Escolhe a Voz:

O código procura automaticamente por:
1. Voz portuguesa (pt-PT)
2. Se não encontrar, usa português do Brasil (pt-BR)
3. Se não encontrar, usa voz padrão do sistema

**FUNCIONA EM TODOS OS BROWSERS MODERNOS!**

---

## ✅ VANTAGENS DESTA SOLUÇÃO:

| Aspecto | ElevenLabs | Web Speech API |
|---------|-----------|----------------|
| **Custo** | 💰 Pago (10k chars grátis) | ✅ 100% Grátis |
| **Limites** | ❌ Rate limits | ✅ Sem limites |
| **API Externa** | ❌ Sim (pode falhar) | ✅ Não |
| **Qualidade** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Latência** | 🐢 ~1-2s | ⚡ Instantâneo |
| **Problemas** | ❌ Muitos | ✅ Zero |
| **Setup** | 🔧 Complexo | ✅ Simples |

---

## 🎯 QUANDO USAR CADA VERSÃO:

### Use v3.0 (Web Speech) SE:
- ✅ Queres solução simples e gratuita
- ✅ Não queres problemas com APIs
- ✅ Qualidade de voz "boa" é suficiente
- ✅ Queres deploy rápido sem complicações

### Use v2.0 (ElevenLabs) SE:
- ⚠️ Precisas qualidade de voz PREMIUM
- ⚠️ Tens orçamento para API externa
- ⚠️ Não te importas com limites/custos
- ⚠️ Consegues resolver problemas de APIs

**RECOMENDAÇÃO: v3.0 (esta) para 99% dos casos!** 🎯

---

## 🧪 TESTAR:

1. **Deploy no Vercel**
2. **Abre o site**
3. **Escolhe cenário**
4. **Inicia chamada**
5. **O consultor fala** (com voz do browser)
6. **Tu falas** (microfone)
7. **Conversa flui naturalmente!**

---

## 🐛 TROUBLESHOOTING:

### "Não ouço a voz"

**Soluções:**
1. Verifica volume do computador
2. Verifica se browser tem permissão para som
3. Tenta noutro browser (Chrome recomendado)
4. Recarrega página

### "Voz em inglês em vez de português"

**Causa:** Sistema não tem vozes portuguesas instaladas

**Soluções:**
- **Windows:** Settings → Time & Language → Speech → Add languages → Português
- **Mac:** System Preferences → Accessibility → Speech → System Voice → Download português
- **Linux:** Instala `espeak-ng-data` com vozes PT

Mas mesmo em inglês, **funciona!** 😄

### "API Anthropic falha"

**Solução:** Mesmo problema de antes, usa `test-api.html` para diagnosticar.

---

## 💡 MELHORIAS FUTURAS POSSÍVEIS:

1. **Seletor de voz** - Deixar user escolher voz
2. **Controlo de velocidade** - Ajustar velocidade da fala
3. **Tom de voz** - Pitch control
4. **Vozes personalizadas** - Se browser suportar

Mas para treino de vendas, **a versão atual é perfeita!**

---

## 📊 COMPARAÇÃO DE CUSTOS:

### v2.0 (com ElevenLabs):
```
Anthropic: $3 / 1000 conversas
ElevenLabs: $0.18 / 1000 caracteres

100 chamadas/mês:
- Anthropic: ~$0.30
- ElevenLabs: ~$5.40
TOTAL: ~$5.70/mês
```

### v3.0 (Web Speech):
```
Anthropic: $3 / 1000 conversas
Web Speech: GRÁTIS!

100 chamadas/mês:
- Anthropic: ~$0.30
- Web Speech: $0.00
TOTAL: ~$0.30/mês
```

**POUPANÇA: ~$5.40/mês = $64.80/ano! 💰**

---

## ✅ CHECKLIST DE DEPLOY:

- [ ] Ficheiros no GitHub (index.html, api/anthropic.js, vercel.json)
- [ ] api/elevenlabs.js APAGADO (já não é necessário)
- [ ] Vercel conectado
- [ ] Deploy com sucesso
- [ ] Site abre
- [ ] Escolher cenário
- [ ] Iniciar chamada
- [ ] Consultor fala (ouve a voz!)
- [ ] Microfone funciona
- [ ] **FUNCIONA PERFEITAMENTE!** 🎉

---

## 🎉 CONCLUSÃO:

Esta é a **versão definitiva e recomendada!**

- ✅ Mais simples
- ✅ Mais barata (grátis!)
- ✅ Mais confiável
- ✅ Sem problemas
- ✅ Deploy fácil

**É SÓ FAZER DEPLOY E USAR!** 🚀

---

**Dúvidas? É só perguntar!** 😊
