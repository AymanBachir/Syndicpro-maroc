#!/bin/bash

# Charge le chemin où se trouve Node (Terminal le trouve, pas toujours le double-clic)
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/.nvm/versions/node/*/bin:$PATH"
[ -f "$HOME/.zshrc" ] && source "$HOME/.zshrc" 2>/dev/null
[ -f "$HOME/.bash_profile" ] && source "$HOME/.bash_profile" 2>/dev/null

cd "$(dirname "$0")"

# Vérifier que Node est installé
if ! command -v node &>/dev/null; then
    echo "❌ Node.js n'est pas trouvé."
    echo ""
    echo "Installe Node.js depuis https://nodejs.org (version LTS),"
    echo "puis réessaie en double-cliquant sur ce fichier."
    echo ""
    read -p "Appuie sur Entrée pour fermer..."
    exit 1
fi

echo "✓ Node.js trouvé. Démarrage..."
echo ""
echo "Installation des dépendances si besoin..."
npm install

echo ""
echo "=========================================="
echo "  SyndicPro Maroc — Démarrage..."
echo "=========================================="
echo ""
echo "  Le navigateur va s'ouvrir sur :"
echo "  http://localhost:3000"
echo ""
echo "  Pour arrêter : ferme cette fenêtre."
echo "=========================================="
echo ""

(sleep 3 && open "http://localhost:3000") &

npm run dev

read -p "Appuie sur Entrée pour fermer..."
