# Replay

Concatenate listed base64 pieces for each transfer record, decode and gunzip to stock-ID.json. Obtain source guard-free raw JSON from T11795, using its own manifest/replay. Run `python -B audit.py SOURCE_STOCK.json stock-ID.json`; source SHA is checked, reconstruction and Bregman signs are exact.
