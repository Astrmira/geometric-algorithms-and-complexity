# One repeated adjacent cut, three-edge path: true selector or genuine local missing middle

## Exact scope

Ordinary GP planar full-column ETV framework: U,C are longest first-edge cup/cap lengths (edges), U<=p,C<=q, no convex (p+q)-gon. Nested actual Young ideals give a true directed edge with its rank cell in the ideal difference, nondecreasing U forces strict cap. Middle X valid nonincreasing q-row widths in [0,p-1], X_q=0. W(X)=(p,X_1+1,...,X_(q-1)+1), A_r(X) first r rows W and remaining X. Double X means both X,W(X) actual. The full actual column bank gives a p-cup from W(A) to B if A<=B<=A+1 coordinatewise, via the established unitwise hybrid (and endpoints actual).

Consider four actual doubles along a degree-two same-cut row-hole path with cuts j,k,j, k=j+1 (1<=j<k<=q-1). Fix all other middle coordinates. Write just the widths in rows j,k as
             E=(e,s), D=(f,s), F=(f,t), G=(g,t),
with e!=f, g!=f, s<t, all four valid. Thus g,f>=t and e>=s, and prior/following fixed widths accommodate them. Three distinct common row-hole labels: A_j(E)=A_j(D), A_k(D)=A_k(F), A_j(F)=A_j(G). Their incidence is exactly as specified whenever the local SDR conclusion is used.

Denote R(x,y)=A_(k+1)(x,y), P(x,y)=A_(j-1)(x,y), K_x=A_k(x,y) (independent of y), J_y=A_j(x,y) (independent of x). These are row TYPES of the full middle including fixed rows. All indicated actual boundary R/P labels of the four corners, K_e,K_g, required interior J_y and other K_x are assumed actually present. In the case g>f, also R/P(g,s) must be actual; those need not correspond to an actual double. In the hard-order g<e<f proof, assume R/P(x,y), K_x, J_y used below actually present, and **all exterior rows needed by the mixed-endpoint hybrid paths actual**: A_r(A) for r>k from each proposed outer-present starting middle A, and A_r(B) for r<j from each proposed inner-present terminal middle B. The relevant mixed endpoints are explicitly listed in Section 3. The actual availability premise includes the grid-end R/P preimages if they are traversed. Non-genuine middle preimages are not presumed present.

For an isolated 3-edge path these are ordinary mixed nonhole-row availability conditions (and explicit mixed preimages where needed). In a larger tree exterior attached holes may block the mixed hybrid prefix/suffix; do not assume those holes repaired by this theorem. For the ordinary selector alternatives only local R/P and indicated window labels are needed.

**Theorem.** Under these availability hypotheses either a true three-edge ordinary cap window for one of E,D,F,G exists, or a forbidden polygon exists, or a genuinely missing middle in M_D exists, where M_D denotes the absent pair X,W(X) differing from D in exactly its two distinct incident row coordinates j,k. In particular for the isolated 3-edge tree (all its actual corner exterior rows occupied) the no-convex premise implies an allowed local vacancy SDR. More generally in a complete degree-two-hole tree, if the missing-middle alternative occurs then local SDR for the entire tree follows immediately: root it at D, give D this one missing pair, and assign every other double its distinct parent hole. No pairwise disjointness of the whole collections M_D is needed for that one-resource assignment. The ordinary-window alternative alone in a larger tree still requires an actual compatible exterior assembly.

This treats genuine nonisolated repeated adjacent cuts, not the all-distinct or numerically isolated-repeat cases. The mirrored k,j,k order also follows, Section 5. Arbitrarily long repeated-cut clusters and other exterior obstructions remain open.

## 1. Rank strips and ordinary alternatives

Any displayed nested edge has its true rank cell in the indicated removed row(s). For reference R(x,y)->K_z for z<=x has cells in row k (U=z+2,...,x+1) if z<x, and row k+1 (U=fixed following+1,...,y+1). K_z->P(x,y) when z>=y-1 and W_j>=x has row j U=x+1,...,W_j, and row k U=y+1,...,z+1 (possibly empty). W_j is fixed preceding+1, or p. Call those first rows TOP/high, second LOW; for R->K specify rows directly.

Pure edges:
- R(x,t)->R(x,s): row k+1, U=s+2,...,t+1.
- R(x,y)->R(z,y), z<x: row k, U=z+2,...,x+1.
- K_x->K_z, z<x: same row k, same U strip.
- P(x,t)->P(x,s): row k, U=s+1,...,t.
- P(x,y)->P(z,y), z<x: row j, U=z+1,...,x.

All windows below have first U>=fixed row k+1+1 and last U<=W_j since their rank cells lie in these bounds. Thus ordinary window is compatible with unchanged outer canonical rows.

**Case g>f.** The three threshold doubles (f,s),(f,t),(g,t) of the binary rectangle [f,g]×[s,t] are actual, even if E is unrelated. Rectangle valid since f>=t. Use binary-box pivot lemma with R(f,s)->P(g,t). If true pivot row j, choose G via R(g,t),R(g,s),R(f,s),P(g,t). If row k, choose F via R(f,t),R(f,s),P(g,t),P(f,t). If row k+1, choose D via R(f,s),P(g,t),P(g,s),P(f,s). Only additional actual labels are R/P(g,s); not a double assumption.

**Case g=e<f.** Same rectangle lemma for [e,f]×[s,t], all four actual corners. This includes exact repeated j rectangular path. (If e=g>f, covered by preceding case.)

**Case e<g<f.** Use no mixed exteriors beyond the genuine corner labels and K_e,K_g.
1. If K_e->P(f,s) row k, then R(e,s),K_e,P(f,s),P(e,s) ordinary cap for E: U ranges <=s+1, [s+1,e+1], [e+1,f]. Otherwise its rank row j has U>=f+1.
2. If R(f,s)->K_g row k+1, then R(f,s),K_g,K_e,P(f,s) ordinary cap for D, U<=s+1, [e+2,g+1], >=f+1. Otherwise its rank row k has U in [g+2,f+1].
3. If K_g->P(f,t) row j, R(f,t),R(f,s),K_g,P(f,t) ordinary cap for F: U<=t+1<=g+1, [g+2,f+1], >=f+1.
4. Otherwise K_g->P(f,t) row k, U in [t+1,g+1], so R(g,t),K_g,P(f,t),P(g,t) ordinary cap for G.
No constraint e>=t needed; every indicated edge nested, especially step 2 only uses the old y=s context. If e+1=t, K_e is exactly the other J_t hole, so K_e actual contradicts the claimed exact incidence. Thus that cross-cut collision cannot happen in an exact 3-edge tree with K_e present; proof/verifier filters it rather than treating missing K_e as actual.

**Case g<f<e.**
1. If K_g->P(e,s) row j, R(e,s),K_e,K_g,P(e,s) cap for E via U<=s+1, [g+2,e+1], >=e+1. Otherwise its rank row k U in [s+1,g+1].
2. If R(f,s)->K_g row k+1, R(f,s),K_g,P(e,s),P(f,s) cap for D via U<=s+1, [s+1,g+1], [f+1,e]. Otherwise R(f,s)->K_g row k U in [g+2,f+1].
3. If K_g->P(f,t) row j, same F cap as above.
4. Otherwise G cap as above.
All branches established solely by exact strip containment of genuine ranked edges.

The only remaining strict order is g<e<f with g>=t. Thus e>t and f>e, no cross-cut collision for required middle K_x.

## 2. Genuine source-to-target mixed cap, not a fictitious double

For two middles A<=B<=A+1 agreeing outside rows j,k, a real cap window from R(A) to P(B) of three edges with first U>=fixed following+1, last U<=W_j extends to full q-cap from W(A) to B, **provided outer W(A), inner B, and stated exterior rows actually present**. Indeed outside top use A's canonical cap labels down from W(A) to R(A); outside bottom use B's from P(B) to B. The intervening end strips match because these outer fixed row coordinates coincide. The full-column hybrid gives independent true p-cup W(A)->B. Strict cup/cap chains share only endpoints (internal points strictly opposite sides of their common chord); hence forbidden convex (p+q)-gon. No assertion that mixed B has actual W(B), or that A has actual inner A. This exact endpoint distinction is the mechanism for propagation.

## 3. Hard-order propagation through the two-coordinate ladder

Assume g<e<f. Start with known outer W(E)=W(e,s). We show missing-middle resource or contradiction.

### 3a Vertical stage
For every y=s+1,...,t-1, suppose outer W(e,y-1) already actual. If inner (e,y) actual, use true cap window
             R(e,y-1) -> K_e -> J_y -> P(e,y).
Ranks respectively row k+1 U<=y, row k U=[y+1,e+1], row j U=[e+1,W_j]. All three genuine labels since J_y strictly between marked J_s/J_t, K_e distinct from marked K_f. Presence still explicitly assumed against OTHER exterior stock holes. Therefore strict cap window, with source and target differing by exactly one cell only in row k. By Section 2 this contradicts no-convex. Thus inner (e,y) absent. If its outer preimage also absent, genuine missing middle (e,y). That differs from D=(f,s) in both incident j,k, exactly allowed M_D. If outer present, propagate. If t=s+1 vertical stage empty; otherwise arrive at actual outer W(e,t-1).

### 3b Horizontal stage with diagonal first step
We first have a forcing lemma independent of the preimage status of target. Every x'=e+1,...,f (more generally g<x'<=f) with actual P(x',t):
K_g->P(x',t) either row j U>=x'+1 or row k U=[t+1,g+1]. If row k, use ordinary cap for G:
             R(g,t) -> K_g -> P(x',t) -> P(g,t).
First U<=t+1, middle [t+1,g+1], last [g+1,x']. Window done. Otherwise true row j rank TOP. In isolated-path impossibility under no-convex and occupied exteriors at G, this top rank forced for all such targets. More generally return ordinary selector immediately if any low rank encountered.

Now use induction at x=e,e+1,...,f-1. Source A=(x,z), z=t-1 for first step (equal s if vertical empty), z=t thereafter. Outer W(A) actual by propagation. Target B=(x+1,t), with 0<=B-A<=1 componentwise.
If K_g->P(x+1,t) LOW, ordinary selector by prior paragraph. If TOP, true window
             R(x,z) -> K_x -> K_g -> P(x+1,t)
has U<=z+1<=t+1<=g+1, [g+2,x+1], [x+2,W_j], so strict cap. Actual K_x because x<f, x>g>=t avoids other three marked row holes. If inner B actual, Section 2 contradiction. Otherwise if outer W(B) absent, B genuine missing middle. For x+1<f, B differs from D in both j,k as required M_D. If x+1=f, B=F and its inner preimage is known actual, so missing impossible and contradiction unavoidable. If outer W(B) actual, propagate to next x. All intermediate steps have real outer source only; we never assign a missing inner as a path endpoint. Finite progression either finds earlier output or ends at F. This proves hard-order theorem over arbitrary width gaps.

When f=e+1,t=s+1, there is no intermediate mixed middle: this is immediate unit diagonal contradiction/ordinary G cap. For larger gaps the ladder has length (t-s-1)+(f-e), with missing alternative along either leg. This is an exact geometric construction rather than the minimal-bank rank-SAT elimination.

## 4. Resource eligibility and whole tree

Published prior notion: ordinary ETV weighted-tree local vacancy SDR defines M_D as genuine missing middle words differing from actual double D in exactly two distinct incident row coordinates. See 20270102-etv-weighted-tree-local-vacancy-sdr/proof.md in the ES archive. It does not demand that both coordinates strictly avoid the helper endpoint values. Both possible resource locations above (e,y), s<y<t, and (x,t), e<x<f, meet that criterion at D: distinct from D in exactly rows j,k, both incident hole rows. They also lie inside the inclusive rectangle of its two actual helpers E and F. A resource with y=t may lie on the repeated J_t hole support, so we do NOT assert disjointness of all sets M_X (the old distinct-cut disjointness need not survive). Only one missing resource is needed for a connected degree-two-hole tree. Give D that actual absent pair, root the true tree at D, and match every other vertex to its unique parent hole label; holes distinct and different resource type from a missing middle pair. Thus exact allowed local SDR, not merely a count nor literal two-deletion word Hall. This argument requires the actual graph be a tree; larger overlapping resource systems not automatically resolved.

When the isolated 3-edge tree has all exterior labels supplied, ordinary window extends to forbidden full cap/cup, so missing alternative produces SDR. If a larger tree supplies all mixed hybrid exteriors but ordinary windows not yet spliced, we have the same resource/ordinary-selector/contradiction alternative rather than an unconditional whole-tree closure.

## 5. Exact reverse-order mirror k,j,k without physical reflection claim

On q-row ideals define K(Y)_r=p-Y_(q+1-r). For middles T(X)_r=p-1-X_(q-r) for r<q, T(X)_q=0. Directly K(X)=W(T(X)), K(W(X))=T(X), K(A_r(X))=A_(q-r)(T(X)). Also K reverses strict containment; reverse a true path and transform its labels by K. Each original difference cell (u,c) corresponds to (p+1-u,q+1-c) in the transformed difference, so true U nondecreasing on transformed reversed paths is equivalent to original U nondecreasing on original paths. This is a combinatorial change of names; the underlying rank variables and physical point order are transported, not a claim that the transformed stock itself realizes new outgoing ranks. Every selector above uses only these strips and monotone joins, so applies to mirrored cut order, with all actual-label premises transported. For a mixed endpoint cap, A<=B<=A+1 maps to T(B)<=T(A)<=T(B)+1 with outer/inner endpoints swapped; recovering original path invokes ORIGINAL actual column hybrid. Resource condition on two incident rows and absent preimages transported exactly. Thus the upper repeated-cut order is also covered.

## 6. Verification and limitations

Verifier tests every strip in each constructive branch symbolically over wide integer coordinates, and recomputes true U,C and determinant turns on full physical Pascal integer banks. All real cap windows extend to verified full cap and true column hybrid cup. Explicit three marked row-hole labels are excluded from every used full path; cases where canonical K_e or K_g equals one of them are filtered as incompatible availability. Physical propagation diagnostics mark some mixed inner/outer preimages unavailable on interior windows to test successive requests and missing-return logic; no claim that deleting these labels preserves full-bank ranks. Exact reverse-order strip audit independently reverses every constructed window. The replay checks symbolic branches under their explicit row choices and actual physical branch chosen by true rank.

39 physical banks; 14,544 valid symbolic+physical patterns, 2,643 cross-cut availability collisions filtered, 4,308 physical patterns. 35,076 symbolic path cases, 118,122 exact edge-strip checks and 533,210 permitted cells, same number of mirrored reverse-strip checks. 4,017 physical ordinary windows, 281 true hybrid caps, 10 marked missing returns (7 vertical, 3 horizontal). 22,032 cap and 18,620 cup turns exact; 49,248 actual full-path marked-hole exclusion checks, 30 marked preimage bookkeeping checks. Maximum symbolic propagation depth 25, vertical/horizontal attempted stages 1315/1693. Arbitrary propagation length proved by finite induction, not by these tests.

No unrestricted claim: larger multiple adjacent repeated cut clusters may obstruct mixed exterior rows or have multiple needed resources, and general overlapping port assembly remains open.
