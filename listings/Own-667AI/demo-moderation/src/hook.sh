#!/bin/sh
# Refuse le commit si un fichier .env est indexé
if git diff --cached --name-only | grep -qE "(^|/)\.env"; then
  echo "Fichier .env indexé : commit refusé." >&2
  exit 1
fi
