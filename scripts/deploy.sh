#!/bin/sh
set -eu

# Keep the publishing branch separate from the source checkout.
site=$(mktemp -d)
trap 'rm -rf "$site"' EXIT
remote=$(git remote get-url --push origin)
git init -q -b gh-pages "$site"
git -C "$site" remote add origin "$remote"
if [ -n "$(git ls-remote --heads "$remote" refs/heads/gh-pages)" ]; then
  git -C "$site" fetch -q --depth=1 origin gh-pages
  git -C "$site" checkout -q -B gh-pages FETCH_HEAD
fi

cp dist/Escapement.html "$site/index.html"
touch "$site/.nojekyll"
git -C "$site" add index.html .nojekyll
if git -C "$site" diff --cached --quiet; then
  echo "GitHub Pages is already up to date."
  exit 0
fi
git -C "$site" commit -m "Publish Escapement to GitHub Pages"
git -C "$site" push origin gh-pages
