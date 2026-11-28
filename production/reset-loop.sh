#!/bin/sh
set -eu
while true; do
 if psql -h db -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /reset-demo.sql; then
  touch /tmp/demo-ready
 else
  rm -f /tmp/demo-ready
 fi
 sleep 15
done
