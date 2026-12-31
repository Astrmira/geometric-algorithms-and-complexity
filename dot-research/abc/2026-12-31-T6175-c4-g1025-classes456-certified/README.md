# G=41/4 partial exact atlas exclusion

Classes 4, 5 and 6 only have complete exact certificates. Classes 0–3 are not closed by this packet; this is **not** a global G8 lower bound of 10.25. The compact certificates preserve exact nonnegative integer combinations. Root independently verified their compressed/raw SHA and reran the common checker on all three, with zero holes, 35/30/72 leaves. Original and compressed weight counts can differ.

Run: `{ printf '4 2\n'; cat class4-compressed.b64; printf '\n5 2\n'; cat class5-compressed.b64; printf '\n6 4\n'; cat class6-compressed.b64; printf '\n-1\n'; } | python3 checker.py`.

The summaries provide original compact data hashes; root-replay records the independent rerun after the checker optionally recompresses exact weights.
