# Residual mirror classes: A=L coloring impossible even at 19/8

A new physical energy comparison excludes the **A=L coloring only** of both residual mirror classes 21/30 for every g≤19/8=2.375. In particular this exceeds the current seven-site upper construction g°<2.36550083843853 and eliminates that coloring throughout the entire currently relevant gap. It is not a global lower bound and does not exclude the other A=H coloring.

Use the exact geometry and notation of the pinned seven-lower chapter and `c4-seven-residual-2275.md`. Set K=(19/8)². The same physical cancellation and scalar AM–GM inequalities imply C>24/5, 2/5<κ<7, and
```
r0=(κ+C/κ+2C)/(C−1)<J<r<mC−κ/K,   r0>17/5.
```
All coarse constants are checked exactly in the companion replay. Write H=[[1,W],[W,C_H]], where C_H<1, |W|<sqrt(C_H). Put t=sqrt(J/r), and for v>0 define q_H(v)=v²−2Wv+C_H, q_L(v)=v²−2Uv+C.

The actual site-1 and site-6 energies are T1,H=d q_H(ts) and T6,H=f q_H(tr). The source coordinates give d=(c+t)/(ts)>1/s, while T6,L=f q_L(tr)≤E=r+J(C−2)−2C+2tU. Thus
```
T1,H/T6,H > [q_L(tr)/(sE)] [q_H(ts)/q_H(tr)].
```
Crucially, the last ratio is between two positive, nearly parallel directions in the **same** actual H metric: it need not be pessimistically compared with a factor 1/K across two different metrics.

For x=ts>y=tr>1, the ratio q_H(x)/q_H(y) strictly increases with W at fixed C_H: its derivative has numerator 2(x−y)(xy−C_H)>0. Therefore its infimum for that C_H is at W=−sqrt(C_H), where the ratio is ((x+sqrt(C_H))/(y+sqrt(C_H)))². This further decreases as sqrt(C_H) increases to 1. Consequently
```
q_H(ts)/q_H(tr) > ((ts+1)/(tr+1))².
```
Insert into the physical A=L owner inequality, dropping only its strictly positive d0 term:
```
K>1+(r+κ)/(s−r) [1+A (ts+1)²/s],
A=q_L(tr)/(E(tr+1)²)>0.
```
The right side strictly decreases in s>r, holding r,κ,E,t,q_L(tr) fixed. Apart from its positive factors, the derivative has sign
```
−1 + A[−t²r−2t−2/s+r/s²] < 0.
```
So replacing s by C lowers this necessary right side, and we arrive at
```
K > 1+(r+κ)/(C−r) [1+ q_L(tr)/(C E) ((t C+1)/(t r+1))²].
```
There was no replacement of the actual q_H ratio by 1/K. All preceding inequalities hold irrespective of the sign of U.

The standard-library Fraction replay covers C∈[24/5,K], κ∈[2/5,7], r,J∈[17/5,mK−(2/5)/K]. It clips J,r,C by the exact necessary cutoff r0, computed with its monotonicity in C and exact square-root lower bounds for the κ+C/κ minimum. For E use bilinear corner extrema and U≤u(C). For q_L(tr), use the larger of its direct interval lower bound and the square decomposition (sqrt(Jr)−U)²+C−U², valid also for negative U: C−U²≥C−u(C)² since the original hyperbolic constraint bounds |U|. The factor (t C+1)/(t r+1) is increasing in t,C and decreasing in r throughout C>r. All square roots are outward by integer isqrt; every undecided box is bisected in largest normalized width, retaining only necessary domain clips.

Exact result: 775 nodes, 388 leaves, depth 16; 85 impossible physical domains and 303 strictly positive inequality gaps. Minimum positive gap:
```
470191201982733524222972694254324296560563476248666170446917 /
375889946333236600373177086864995679087257281788285904875000000.
```
The complete compact preorder tree and exact scalar minima are in the JSON. Run `python3 c4-seven-residual-A-L-2375-replay.py`. This proves that the A=L residual coloring cannot be the minimizer, even at a ratio slightly beyond the existing global upper construction. The A=H residual coloring remains separate.
