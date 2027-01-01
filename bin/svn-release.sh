#!/usr/bin/env bash
# Puts my-social-feeds.zip on WordPress.org SVN: trunk becomes exactly the zip's files (files that are not in the
# zip are removed) and tags/<version> is copied from it. Nothing is committed: check `svn status`, then commit.
#
# Usage:
#   npm run zip
#   svn co https://plugins.svn.wordpress.org/my-social-feeds ../my-social-feeds-svn
#   bin/svn-release.sh ../my-social-feeds-svn
#   (cd ../my-social-feeds-svn && svn ci -m "Release <version>")
set -euo pipefail

SVN_DIR=$(cd "${1:?Usage: bin/svn-release.sh <svn checkout>}" && pwd)
PLUGIN_DIR=$(cd "$(dirname "$0")/.." && pwd)
ZIP="$PLUGIN_DIR/my-social-feeds.zip"

VERSION=$(sed -n 's/^ \* Version: *//p' "$PLUGIN_DIR/my-social-feeds.php" | tr -d '\r')
STABLE=$(sed -n 's/^Stable tag: *//p' "$PLUGIN_DIR/readme.txt" | tr -d '\r')

[ -f "$ZIP" ] || { echo "No my-social-feeds.zip: run npm run zip first."; exit 1; }
[ "$VERSION" = "$STABLE" ] || { echo "Version $VERSION and Stable tag $STABLE differ."; exit 1; }
[ -d "$SVN_DIR/trunk/.svn" ] || [ -d "$SVN_DIR/.svn" ] || { echo "$SVN_DIR is not an SVN checkout."; exit 1; }
[ ! -e "$SVN_DIR/tags/$VERSION" ] || { echo "tags/$VERSION already exists."; exit 1; }

svn update -q "$SVN_DIR/trunk"

FILES=$(mktemp -d)
trap 'rm -rf "$FILES"' EXIT
unzip -q "$ZIP" -d "$FILES"

# Each block.json names the plugin's version, so browsers load the new styles and scripts after an update.
for BLOCK_JSON in "$FILES"/build/block.json "$FILES"/build/*/block.json; do
	BLOCK_VERSION=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$BLOCK_JSON" | head -1)
	[ "$BLOCK_VERSION" = "$VERSION" ] || { echo "${BLOCK_JSON#"$FILES"/} has version '$BLOCK_VERSION', not $VERSION."; exit 1; }
done

rsync -a --delete --exclude .svn "$FILES/" "$SVN_DIR/trunk/"

cd "$SVN_DIR"
svn status trunk | awk '/^!/ { print $2 }' | xargs -r svn rm -q --force
svn status trunk | awk '/^\?/ { print $2 }' | xargs -r svn add -q --parents
svn cp -q trunk "tags/$VERSION"

svn status
echo
echo "trunk now matches $ZIP and tags/$VERSION is copied from it. Check the list above, then:"
echo "  (cd \"$SVN_DIR\" && svn ci -m \"Release $VERSION\")"
