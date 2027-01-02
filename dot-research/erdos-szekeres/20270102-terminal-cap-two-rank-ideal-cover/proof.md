# Terminal short-reward cover six at cap two: a rank-ideal proof

Scope: actual finite x-ordered planar general-position stock T, slope sectors LM versus H separated by a strict threshold, ordinary cup length at most three edges and ordinary cap length at most two edges, and no H-only cup of two edges. Let q(v) be maximum incoming H-chain length, LM(v) maximum outgoing LM-only cap length, M(v) outgoing M-only cap length when LM is further separated into L and M. Every H chain is a cap. If P_T=max_v(q(v)+LM(v))=2 and S_T=max_v(q(v)+M(v))=2, a set of at most six vertices kills all terminal critical LM and M rewards while retaining the original H-prefix ranks q as fixed annotations. This closes the terminal-side reward-cover bound in this model. No statement for arbitrary larger P_T follows.

## 1. Exactly what must be deleted

Since a decreasing cap splits into H then LM and every actual H-chain is decreasing, P_T is the ordinary maximum cap length. M(v)<=LM(v), so S_T=P_T implies that every rank-terminal critical tail (q+M=2) is also polygon-terminal critical (q+LM=2), with M=LM. It is enough to choose an induced remaining substock R in which
```
q(v)+LM_R(v) <= 1     for every retained vertex v.
```
The q is the ORIGINAL incoming H-chain rank in T, not a newly computed rank in R. This is strictly a short-reward cover condition; no H-prefix removal is used. A critical terminal v that is removed is killed automatically. If v is retained and its LM tail falls below its original critical value, every maximal M tail falls too.

Three simple facts:
- A vertex with q=2 is necessarily the final x-vertex, since an actual H cap of two edges can append ANY later comparison as a cap: H→H is a cap by the H-only cup restriction, and H→LM is a cap by sector order.
- The q=1 vertices have no mutual H comparison (it would raise the later q to two). They form an ordinary cup, because a two-edge LM cap starting any q=1 vertex could prepend its actual H predecessor, making a forbidden ordinary cap of three edges. Thus there are at most four q=1 vertices.
- A remaining substock that is a cup, whose vertices other than the last have original q=0 and whose last has q<=1, satisfies the displayed condition: no retained q=0 vertex starts a two-edge LM cap, and the possible q=1 last vertex has no outgoing edge at all.

## 2. Sizes below equality

The ordinary cup-cap theorem gives |T|<=binom(3+2,3)=10, since count is in EDGE ranks. For |T|<=6 delete all vertices (the terminal cover criterion is then vacuous).
For n=7,8,9, the first two facts imply at least n−5 distinct q=0 vertices. When n=7 keep any one of them; when n=8 keep any two of them. When n=9 at least four q=0 vertices exist; among any four there is a three-point cup, since if every triple were a cap, these four points would make a forbidden three-edge cap. Keep that three-point cup. All these retained stocks satisfy the third fact. Thus the corresponding deletion size is at most six.

## 3. The ten-point equality: actual incoming edge-rank diagrams

Here is a self-contained rank-ideal equality argument, not an inference from random or SAT evidence. For each ordered edge ij (i<j) let u(ij) and c(ij) be the largest ordinary cup and cap EDGE lengths of paths ending with this particular edge. Every edge by itself has both ranks at least one. The ranks lie in [3]×[2]. If i<j<k, then a cup turn forces u(jk)>u(ij), and a cap turn forces c(jk)>c(ij); append the last edge to the corresponding longest path. Consequently the two-coordinate vector on ij cannot dominate the vector on jk in BOTH coordinates.

For each vertex v, form the order ideal D_v of [3]×[2] generated downward by the vectors (u(iv),c(iv)) of every incoming edge iv, or the empty ideal if there is no incoming edge. For i<j the label of ij belongs to D_j by definition. It cannot belong to D_i, since membership would mean some incoming edge ki has both coordinates at least those of ij, contradicting the previous turn rule. Thus D_j is not a subset of D_i. In particular all vertex ideals are distinct, and if one vertex ideal is strictly included in another then its vertex must precede the other's vertex in x order.

There are exactly ten ideals of [3]×[2]. Write their two row lengths (a,b) with 0<=b<=a<=3; counting a+1 choices of b for each a gives 1+2+3+4=10. At n=10 the injective vertex mapping therefore uses every Ferrers ideal, including the four nested ideals with only a first row:
```
D_0=empty,
D_1={(1,1)},
D_2={(1,1),(2,1)},
D_3={(1,1),(2,1),(3,1)}.
```
Let their distinct vertices be v_0<v_1<v_2<v_3. No incoming edge of any of these vertices has cap rank two, since its ideal contains no point with second coordinate two. Any triple ending at one of these vertices is therefore a cup (otherwise its final edge would have cap rank at least two). In particular the four ordered vertices form a genuine four-point cup.

For each i=0,1,2, if v_i had even ONE incoming H comparison from some earlier vertex r, the triple r,v_i,v_(i+1) would be a cap: its first edge is H, and the later edge is either H (H-only cup forbidden) or LM (smaller slope). The incoming edge rank c(v_i v_(i+1)) would then be at least two, impossible because v_(i+1) has a first-row-only ideal. Hence q(v_0)=q(v_1)=q(v_2)=0. Finally q(v_3)<=1, since a length-two H chain ending there is an ordinary two-edge cap and would again give an incoming edge of cap rank two. The selected four-cup satisfies exactly the third fact in Section 1. Delete the other six vertices.

This completes the all-size proof of the terminal reward cover <=6 in the stated P_T=S_T=2 case. The ordinary cup-cap ideal count and its equality mechanism use only two-colour monotone-path turns; the further H predecessor argument uses the actual slope-sector comparison restriction.

## 4. Consequence for an all-cross-H product (scoped)

Suppose an actual stock is ordered in consecutive x-blocks R, q nonempty middle blocks that are H-antichains, and T. Every comparison between distinct blocks is H. All six bounds of the common-(1,1,2) model hold, so every middle block has LM cup and cap length <=2: an LM cup can append an exterior H edge, and an LM cap into any point with exterior H-in is at most two by its alpha+Hin bound. Assume q is long enough that the critical pairs span the two outer blocks, as in the separate elementary product decomposition (e.g. S_R>=1,P_R>=2,S_T>=2 and sufficiently many blocks compared with the finite endpoint blocks). If S_T=P_T=2, every terminal critical reward is among those just covered in T after subtracting the common H-prefix contribution. Thus six deletions within T alone kill all rank and polygon critical obligations, regardless of the endpoint matching size on the R side. This is a statement about actual products satisfying these direction and critical-span hypotheses; it is not a general physical realization theorem for arbitrary independently specified R,T.

## 5. Independent finite controls

An independent deterministic verifier uses a Boolean necessary relaxation for ten ordered points. Edge H bits and triple turn bits enforce only actual mixed-sector implications and the H-H cap restriction. The other clauses enforce ordinary no-three-edge-cap, no-four-edge-cup, exact flags for zero and at-least-two incoming H rank, and the negation of the asserted safe four-cup. It does not even require signotope or H-transitivity. There are 305 variables and 1577 canonical clauses. The included 75-addition RUP certificate ends in the empty clause, and the supplied pure-Python unit-propagation verifier checks every addition without an external SAT solver. The human proof in Section 3 does not depend on this certificate.

The native geometry controls independently generate 1000 true integer-coordinate ordinary Pascal equality ten-point stocks by random strict separated-slope joins. Every eligible H threshold with H-only cup<=1 is tested by actual secants and all cup/cap turns. For each threshold the verifier checks existence of the indicated safe four-cup using original H ranks throughout. There are 16,345 eligible threshold controls, with original H-minimum counts 6:9484, 7:2317, 8:1848, 9:1696, 10:1000, and no failure. These tests are supplemental controls, not evidence substituted for an arbitrary-size proof.
