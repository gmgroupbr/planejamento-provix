# Planejamento Estratégico · Provix

Plataforma de acompanhamento do planejamento estratégico 2027 da Provix: OKRs, KRs, projetos estratégicos e entregas.
Mesma plataforma do Colégio Santa Madalena Sofia (versão 3.3.0), com a identidade da Provix e o PE da Imersão Estratégica carregado.

## O que já vem carregado

- **Visão 2030, missão e valores** na tela de entrada e no painel.
- **3 objetivos** com seus donos: OKR1 Fortalecer a base atual (Ycaro), OKR2 Expandir com novos clientes e negócios (Gárdia) e OKR3 Profissionalizar lideranças e cultura de performance (Ycaro).
- **11 KRs** com meta, unidade e responsável. Os KRs em R$ somam os lançamentos mensais; os de % e pontos usam o último valor lançado.
- **30 projetos estratégicos** nas colunas de cada OKR, com prazo, descrição e a etiqueta do KR a que contribuem.
- **Pessoas**: Ycaro, Gárdia, Lu, Ismária, Rodrigues, Cícera, Dina e Tiago Lira, ainda sem e-mail e sem acesso.

Os responsáveis pelos projetos estão "a definir" no PE e as entregas de cada projeto ainda precisam ser montadas. O painel de execução se preenche conforme as entregas forem cadastradas.

## Arquivos

| Arquivo | O que é |
|---|---|
| `config.js` | Configuração do cliente: nome, cores, frases, conexão Firebase, administradores. **É o único que muda entre versões.** |
| `assets/seed.js` | Planejamento inicial (carregado só no primeiro acesso de um administrador, com o banco vazio). |
| `assets/app.js`, `assets/app.css` | A plataforma. |
| `assets/logo-provix.png`, `favicon.png`, `icon-*.png` | Logo e ícones. |
| `firestore.rules` | Regras de segurança do banco (papéis Administrador, Gestor, Participante, Leitor). |

## Testar antes de publicar (modo demonstração)

Com `firebase: null` no `config.js`, a plataforma abre em modo demonstração: os dados ficam só no navegador de quem abriu.
Por enquanto ela abre **sem senha** (`semSenha: true` no `config.js`). Para voltar a pedir a senha da equipe, troque para `false`; a senha fica no hash `senhaEquipeSha256` (SHA-256 da senha em MAIÚSCULAS, sem acentos e sem espaços).
Com o Firebase conectado, o `semSenha` é ignorado: cada pessoa entra com o próprio e-mail e senha.

## Publicar no GitHub Pages com Firebase (login individual com e-mail e senha)

### 1. Firebase (console.firebase.google.com)
1. **Adicionar projeto** → nome `planejamento-provix` → pode desativar o Google Analytics → Criar.
2. **Criação › Authentication** → Começar → aba *Método de login* → **E-mail/senha** → Ativar → Salvar.
3. **Authentication › Usuários** → **Adicionar usuário** → `pedroarthur@gomesdematos.com.br` e uma senha provisória (depois você troca pelo "Esqueci minha senha").
4. **Criação › Firestore Database** → Criar banco de dados → local `southamerica-east1 (São Paulo)` → **modo de produção** → Criar.
5. Na aba **Regras** do Firestore → apague tudo → cole o conteúdo do arquivo `firestore.rules` → **Publicar**.
6. **Engrenagem › Configurações do projeto** → em *Seus apps* clique no ícone **</>** (Web) → apelido `planejamento` → Registrar app → copie o bloco `firebaseConfig`.
7. **Authentication › Configurações › Domínios autorizados** → Adicionar domínio → `SEU-USUARIO.github.io`.

### 2. Configuração
No `config.js`, troque `firebase: null,` pelo bloco copiado no passo 6 (no formato `firebase: { apiKey: "...", authDomain: "...", ... },`) e ajuste `urlPublica` para o endereço final do GitHub Pages.

### 3. GitHub (github.com)
1. **New repository** → nome `planejamento-provix` → Public → Create.
2. **uploading an existing file** → arraste **todos os arquivos e pastas** desta pasta (inclusive `assets/` e `.nojekyll`) → Commit.
3. **Settings › Pages** → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save. Em 1 a 2 minutos o site fica em `https://SEU-USUARIO.github.io/planejamento-provix/`.

### 4. Primeiro acesso
Entre com o e-mail do passo 1.3. O primeiro acesso de um administrador carrega automaticamente os 3 objetivos, 11 KRs e 30 projetos.
Depois, em **Configurações › Pessoas**, coloque o e-mail e o perfil de cada pessoa (Ycaro, Gárdia, Lu, Ismária, Rodrigues, Cícera, Dina, Tiago Lira): cada uma recebe um e-mail para criar a própria senha.

Perfis: **Administrador** (tudo), **Gestor** (edita OKRs, KRs e qualquer projeto), **Participante** (edita os projetos em que é responsável e os projetos dos KRs de que é dona), **Leitor** (só visualiza).

## Segurança

- Se o repositório for público, **não coloque senhas neste README**.
- Os e-mails de `adminsIniciais` precisam ser os mesmos no `config.js` e no `firestore.rules`.
- A chave `apiKey` do Firebase não é secreta; quem protege os dados são as regras do Firestore e o login.
