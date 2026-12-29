# Four compressed slack inputs can be removed analytically before the terminal test

New stronger descent mechanism for the residual A=H type. It uses the exact sign identities of `c4-seven-residual-analytic-terminal.md`, but removes the need to bound four of the seven formal inputs closely.

Use the same compressed formal physical constraints and notation: x,p,z,C,U,D_H,W,F6=f, A=Bp−1>0,Lc=Dz−1>0, slacks c1,...,c5≥0. Fix free C,U,x and the **three remaining inputs c1,c5,A**. Then D_H=1−c1, V=E−c5=f q6,L, f and A_b=1+A are fixed. Assume x>2U, C>z>x>1, V>0.

Let R(z,L)=[V+L P(z)]/(z−x), P(z)=z−2U+C/z, L=1+Lc. Its derivative in z is
```
R_z = −[V+L(x−2U+2C/z−Cx/z²)]/(z−x)² < 0
```
under the displayed x>2U condition. Its derivative in L is positive. Therefore R(z,L)≥R0=[V+P(C)]/(C−x), strictly when the actual Lc>0. The owner-16 equation is
```
A_b(p+2U+C/p)−V−c4 = (p+x)R(z,L).
```
At z=C,Lc=c4=0 define p0 as the unique positive root of
```
(A_b−R0) p0² + (2UA+2C−x(C−1)+c5−xR0) p0 + A_b C=0,
```
 If A_b−R0<0, the quadratic has one negative and one positive root and its corresponding divided expression is positive exactly for 0<p<p0. The actual owner equality implies
```
A_b(p+2U+C/p)−V−(p+x)R0 = c4+(p+x)(R(z,L)−R0)≥0.
```
Thus actual p≤p0 (strict for Lc>0), regardless of the sizes of c2,c4,Lc. This direct quadratic comparison does not depend on an implicit derivative path.

Now set c3=0 too. H owner equation gives
```
W_actual=[f(x²+D_H)−A_b(p+D_H/p)−c3]/[2(fx+A_b)],
W0=[f(x²+D_H)−A_b(p0+D_H/p0)]/[2(fx+A_b)].
```
If p0²<D_H, the function p+D_H/p strictly decreases for 0<p≤p0, so W_actual≤W0, strict if p<p0 or c3>0. If W0 is positive-definite and W0<2U D_H/(C+D_H), the metric objective strictly decreases as W increases from W_actual to W0. Thus the starting physical compressed objective is at least the objective of the **reduced state c2=c3=c4=Lc=0**, strictly so for actual Lc>0. There was no tight upper bound on these four inputs.

For the reduced state use the analytic scalar signs from `c4-seven-residual-analytic-terminal.md`: p0²<D_H<C, metric positivity, P(C)>0, S_W>0,S_A>0,S_D>0 suffice to prove all three *remaining* partial derivatives in c1,c5,A are strictly positive. (The previous A identity and c5 argument still hold; both owner equalities are satisfied on this reduced graph.) If these signs hold throughout the remaining three-input box down to zero, the reduced objective strictly decreases to the source active boundary and is at least F_circle. Hence the original physical state has F>F_circle.

This allows a terminal checker to ignore potentially large c2,c3,c4,Lc upper bounds, and subdivide only the three remaining inputs. One can also use the unconditional metric lower bound F_rel≥4+(C−D_H)²/[D_H(C−U²)] (the exact minimum over W) to classify a subbox as impossible in the sublevel g≤g°; or if the above valid reduction yields F_reduced>F_circle, it too is impossible. Covering remaining-input boxes by either such exclusions or strictly positive descent boxes supports continuous descent: a sublevel trajectory starting in a positive box cannot enter a strict-exclusion box.

## Exact control on a formerly unfinished global branch

The bounded 2.365 search left an actual interval relaxation with C,x,U in [4.851677182497,4.860227953005], [3.006730594283,3.018938880552], [0.876040515114,0.889790786223]. At these exact free intervals, use remaining input caps c1≤.03, c5≤.06, A≤.10; all opens/slacks nonnegative. The exact Fraction test bisects those three intervals once each, yielding 15 nodes / eight positive-reduction leaves:
```
012RR2RR12RR2RR
```
Every leaf validates x>2U, positive quadratic branch, p0²<D_H, positive-definite W0, S_W>0,S_A>0,S_D>0, covering the complete prescribed remaining-input box. No upper assumptions on c2,c3,c4,Lc enter that test. The free-value source equality endpoint domain must also be checked (as in the full terminal theorem) when integrating this into a global exclusion. The replay in `c4-seven-residual-reduced-terminal-replay.py` is a focused exact proof of these sign conditions on this particular free box and remaining-input caps. This identifies why many formerly near-infeasible boxes can be eliminated without extremely fine five-variable subdivision; it is not yet a proof that all global residual boxes meet the new reduction hypotheses.
