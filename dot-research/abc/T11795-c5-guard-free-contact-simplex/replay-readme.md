# Replay

Concatenate each manifest record's base64 parts in order, verify SHA, decode and gunzip to stock-ID.json, then run `python -B audit.py stock-ID.json` independently; the generator reproduces the construction.
