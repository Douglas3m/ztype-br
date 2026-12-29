# ZTYPE BR — Ultimate Edition (v3.0.0)

Jogo *shoot 'em up* espacial de digitação em **português**, inspirado no clássico ZType e com arsenal evoluído inspirado em R-Type.

## Principais Recursos
- **1.014 palavras únicas em português** com acentos e `ç` opcionais na digitação (`c` acerta `ç`, `a` acerta `á/ã/â`) e baralho anti-repetição por onda.
- **Modo Palavras Customizadas:** cole sua própria lista de palavras (inglês, programação, estudos).
- **6 Níveis de Dificuldade:** Iniciante, Fácil, Médio, Difícil, Superdifícil e Nerd, além de **Campanha (20 Ondas)** e **Modo Ilimitado ∞**.
- **5 Formas Evolutivas da Nave** + **4 Skins** (Ciano, Fênix, Carmesim, Esmeralda).
- **Arsenal Completo:**
  - **Force Pods** (Round, Shadow, Cyclone) com cristais `R/B/Y` (`Shift`);
  - **Mega Wave Cannon** (`Enter`) e **Pulso EMP** (`Espaço`);
  - **Defesa 360° em Átomos** (`⚛️`), **Acumuladores de Armas** (`🔋`) e **Tempestade Atômica 360°** (`Backspace`);
  - **Drones Sentinelas Evolutivos** (`Delete`) que aprendem conforme você digita;
  - **Eco Global (15s):** digitar muito rápido ativa proteção e faz cada letra atingir todos os alvos visíveis na tela!
- **Eventos & Chefes Únicos:** Nave-Tesouro Dourada, Chuva de Meteoros, Chefes com ataques exclusivos (incluindo laser vertical telegrafado para desviar com as setas) e Convergência de 2ª palavra a partir da Onda 20.
- **Modo Bot 🤖:** piloto automático que desvia, coleta cápsulas e digita alvos visíveis.
- **Trilha Sonora Synthwave & SFX** 100% sintetizados via Web Audio API.
- **Estatísticas & Conquistas:** Top 5 local, relatório de letras mais erradas e medalhas desbloqueáveis.

## Como Jogar
- **Navegador:** basta abrir `index.html` diretamente.
- **Instaladores:** baixe `ZTYPE-BR-Setup-3.0.0.exe` (Windows) ou `ztype-br_3.0.0_amd64.deb` (Ubuntu/Debian Linux) na aba **Releases** deste repositório.

## Build Local
```bash
npm install
npm run dist        # Gera instalador Windows (.exe)
npm run dist:linux  # Gera pacote Linux (.deb) em ambiente Linux
```
