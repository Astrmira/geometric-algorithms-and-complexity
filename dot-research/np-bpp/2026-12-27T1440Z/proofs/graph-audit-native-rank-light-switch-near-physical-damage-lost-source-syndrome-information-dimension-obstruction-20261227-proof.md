# Rank-light mixing: physical near damage versus source syndrome dimension

Scope: actual degree-preserving incidence modifications, including switches, on the same material and row ground. This is a limitation of using a rank-light *exact odd-chart* solver as a decoder after target-oblivious mixing, not an impossibility result for near solvers.

Let A0,A1 be original and modified actual cubic incidence matrices reduced over GF2; both have A_i 1=1. E=A1−A0, supported on B changed actual physical rows. Let K_i=ker A_i, dimensions d_i. Every original odd-parity word is x=1+k, k∈K0. Its syndrome on modified rows, relative to the odd target, is exactly
A1 x−1 = E k.
The linear syndrome map L=E|K0 has kernel K0∩K1. Put r=rank L=d0−dim(K0∩K1). Hence
d0−d1 ≤ r ≤ min(d0,B).
Exactly 2^r distinct modified syndromes are attained by original odd words, each with 2^{d0−r} original words (equal coset fibers).

If the decoder insists on covering ALL original odd words via affine equations A1 x=1+s, each fixed s yields one modified tangent coset of dimension d1 (if nonempty); all 2^r attained labels are necessary because they are distinct. Merely paying the B changed rows instead leaves A1 x=1 on unchanged rows; this punctured parity chart contains all K0 relative to allones, so restores at least d0 original tangent dimension. Random uniformly sampled syndrome from im L preserves any original exact target with probability 2^{-r}; union bound for K exact targets gives success at most K/2^r. This is a statement about this particular syndrome sampling/coverage method. It neither requires nor implies all-target preservation for a general existence or near solver.

For a single switch A1=A0+u v^T, if u is outside im A0 and v is nonzero on K0 then
K1=K0∩ker(v^T), d1=d0−1.
Indeed A0 k=u (v^T k) for k∈K1, so v^T k=0, then A0 k=0; converse immediate. Thus precisely one original phase is lost from the odd chart (relative allones), and any original exact target in that phase no longer satisfies modified odd parity. The switch may still preserve that target as a near physical word, but not in the chart enumerated by a rank-light exact solver.

Physical error and rank information are distinct. The original true exact word, evaluated unchanged on A1, has at most B defective rows (hence parity D≤B), and its legal weight is unchanged. Conversely a legal word on A1 with residual D1 has residual on A0 at most D1+B, since all unchanged rows agree. Therefore a modification of o(N) physical rows can transport a fixed-gap promise to a near-vs-gap promise under the same material word space. However if it lowers a large source d0 to O(log N), it may require r≥d0−O(log N) independent syndrome bits even though B=o(N) after polynomial blowup. No general method is supplied for finding a good near word without retaining those syndrome choices. This precisely delimits the tempting reduction idea of destroying parity modes by sparse arbitrary swaps and then running only the zero-syndrome rank-light solver.
