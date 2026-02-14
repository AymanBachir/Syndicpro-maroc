# Mettre SyndicPro Maroc sur Internet (Vercel)

Suis ces étapes dans l’ordre. À la fin, tu auras une URL (ex: `https://syndicpro-maroc.vercel.app`) à partager.

---

## Étape 1 : Créer un compte GitHub

1. Va sur **https://github.com**
2. Clique sur **Sign up**
3. Crée un compte (email + mot de passe)
4. Valide ton email si demandé

---

## Étape 2 : Créer un dépôt (repository) sur GitHub

1. Une fois connecté, clique sur le **+** en haut à droite → **New repository**
2. **Repository name** : `syndicpro-maroc` (ou un autre nom)
3. Laisse **Public**
4. **Ne coche pas** "Add a README" (le projet en a déjà un)
5. Clique sur **Create repository**
6. Garde la page ouverte : tu verras des commandes pour "push an existing repository"

---

## Étape 3 : Envoyer ton projet sur GitHub (depuis le Terminal)

Ouvre le **Terminal** (ou le terminal intégré dans Cursor : `Ctrl+ù` ou **Terminal → New Terminal**).

Copie-colle ces commandes **une par une** (remplace `TON-PSEUDO` par ton vrai pseudo GitHub) :

```bash
cd /Users/bachir/syndicpro-maroc
```

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Premier commit - SyndicPro Maroc"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/TON-PSEUDO/syndicpro-maroc.git
```
*(Remplace TON-PSEUDO et syndicpro-maroc si tu as choisi un autre nom de dépôt.)*

```bash
git push -u origin main
```

Tu devras peut-être te connecter à GitHub (login + mot de passe ou token). Si on te demande un **token** : GitHub → Settings → Developer settings → Personal access tokens → Generate new token.

---

## Étape 4 : Créer un compte Vercel

1. Va sur **https://vercel.com**
2. Clique sur **Sign Up**
3. Choisis **Continue with GitHub** (le plus simple : ça lie ton compte)
4. Autorise Vercel à accéder à GitHub si demandé

---

## Étape 5 : Déployer le projet sur Vercel

1. Sur Vercel, clique sur **Add New…** → **Project**
2. Tu vois la liste de tes dépôts GitHub. Clique sur **Import** à côté de **syndicpro-maroc**
3. Laisse les options par défaut (Framework: Next.js, etc.)
4. Clique sur **Deploy**
5. Attends 1 à 2 minutes. Quand c’est vert : **Congratulations!**
6. Clique sur **Visit** ou note l’URL affichée, du type :
   - `https://syndicpro-maroc-xxx.vercel.app`

Cette URL = ton site en ligne. Tu peux la partager à ton ami.

---

## Résumé

| Étape | Où | Action |
|-------|-----|--------|
| 1 | github.com | Créer un compte |
| 2 | github.com | New repository → nommer `syndicpro-maroc` |
| 3 | Terminal | `git init`, `git add .`, `git commit`, `git remote`, `git push` |
| 4 | vercel.com | Sign up with GitHub |
| 5 | vercel.com | Add New → Project → Importer le dépôt → Deploy |

---

## Après le premier déploiement

- Chaque fois que tu feras `git push` sur GitHub, Vercel redéploiera automatiquement ton site.
- L’URL restera la même (ou tu peux en ajouter une personnalisée dans Vercel → Settings → Domains).
