# G11 v1 delta 01–03 independent exact replay

Apply the listed fragments in predecessor order to the already archived v1 class 2 and class 3 banks. The full root replay of the unchanged v1 `global-audit.py` rebuilt all paths with no duplicates and verified every branch and positive-weight leaf of each assembled class. All five added raw and compressed payload hashes and sizes matched the delta manifests. Decode each packet by concatenating its listed parts (base64 whitespace permitted) and XZ-decompress.

| Orbit | Leaves | Splits | Positive weights | Unknown holes | SHA256 of sorted hole paths with terminating newline |
|---|---:|---:|---:|---:|---|
|2|9889|5958|759644|1539|1302d9d5d57766171afe388fb4e67ab8ffb7f65a0692475093ab92a8fe838238|
|3|11812|7112|834125|2150|d6cc13975a05e4d4604e07d2b34f06d7d4f89639d777d9591828fd765a7a027f|

All seven classes combined: 24,258 certified leaves, 14,314 splits, 1,786,668 positive weights, 3,689 unknown holes. Classes 0,1,4,5,6 remain completely excluded; classes 2 and 3 are not closed. This delta does **not** imply global G11. Scope and semantic chart identical to v1.
