#!/usr/bin/env sh
set -e

# If S3 mount settings are provided, mounting can be implemented here.
# Keep this as a no-op by default so local runs and CI don't fail.

exec "$@"
