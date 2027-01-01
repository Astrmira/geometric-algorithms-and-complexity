# Replay

For each record in manifest.json, concatenate listed base64 parts in order if split; otherwise use its file. Decode base64, gzip decompress to stock-ID.json (a compact JSON bank). Run `python -B audit.py stock-ID.json`; it independently reconstructs exact full rows, checks the original full SHA and all certificates. The generator is provided for reproduction; the audit does not call it.
