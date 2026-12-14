# The near-pole C7 gain does not preserve the original 550

On the exact projective-plus-inversion witness of the companion counterexample, the previously attained strict trace (0,27,113) is **impossible**. The verifier reconstructs its old strict ball directly, then checks the exact new signed affine dependence on labels (0,3,27,86,113), positive on the three requested labels and negative on the other two. Its strictly positive signed squared-norm gap contradicts every open strict ball realizing the old trace, regardless of center or radius.

For this same witness an exploratory 300-bit fixed-point cut scan visited all 621 requested traces: it returned positive centers for 21 previously present traces and for the new (53,80,107), and rejected the other 599 at that numerical grid. Here all 22 positive centers are compressed, then replayed as literal strict balls against the exact rational post-inversion sites. The 599 fixed-grid rejections are **not** claimed to be exact. Besides these 22 positive confirmations, the independent exact lost-trace circuit is sufficient to rule out retention of the original 550 by this witness. No global 22-count upper bound or new overall record is claimed.

Replay:

    python -B verify.py ../c7-550-affine-anisotropy/SITES.json ../c7-positive-projective-counterexample/WITNESS.json ../c7-550-full-both/FAST.jsonl | diff - CHECK.txt
