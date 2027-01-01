# Inputs

Ordinary tags 0–14 use exact `stock-ID.json` from T11750; gzip+base64 encode its raw bytes and call `python scan.py ID BASE64`. Tag100 uses `stock-0.json.gz.b64` from T11795 with `python scan-guardfree.py 100 BASE64`. The latter reconstructs four exact anchors from the rational line parameter. Compare output after omitting `best_points`, which is reproducible from the input and I indices. No need for duplicate coordinate files in this archive.
