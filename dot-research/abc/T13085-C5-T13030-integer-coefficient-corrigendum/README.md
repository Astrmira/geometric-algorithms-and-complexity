# Corrigendum to T13030 §3 — exact integer relation

The four displayed multipliers in T13030's prose were inadvertently rounded when a JSON number above the safe-integer limit was displayed. The exact certificate was already correctly preserved in T13030's `exact.json` and `exact.py`. The correct primitive positive relation in the row order r0,r1,r2,r3 is:

```
  13089069881352657713 r0
+   333292467150148072 r1
+   174732209326464840 r2
+  1675549180662332489 r3 = 0
```

All eight coordinates sum to zero in independent exact integer recomputation. No combinatorial or geometric claim changes, and the original archive is retained unchanged. Use these exact integers in place of the four rounded printed values.
