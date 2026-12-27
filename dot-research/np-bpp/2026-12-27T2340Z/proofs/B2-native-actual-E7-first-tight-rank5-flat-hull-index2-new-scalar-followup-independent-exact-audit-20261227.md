# Independent exact audit: first E7 tight rank-five minimizer-hull cut and exact scalar follow-up

2026-12-27. Audit of Graph's fixed first proper-flat construction, using the previously frozen actual E7 doubled coordinate data. No alternative instance, direction search, or physical stock rerun. The object remains the actual proper cubic lowgirth N=945K carrier. Scope: rank-five joint **tight minimizer integer hull**, then new scalar certificate. This does not contradict the previously proved rank≤5 one-shot affine lower obstruction on the original integer chart.

Let P1=−2e1−d, d=e7−e8, Λ actual E7 lattice. Base labels 0..26 in original order P, Q2−,Q2+, ..., Q6−,Q6+, half-root R labels in fixed lexicographic order. All calculations below use the frozen raw doubled 7-coordinate vectors (last coordinate e7 with e8=−e7), exact metric diag(1,1,1,1,1,1,2). The base affine eval lattice ell(P1)=1 and homogeneous metric coordinate theta=ell−P1/6 have been independently verified previously. Physical aggregate norm equals120K||theta||²; pair-anti resource orthogonal.

## 1. Independent fixed flat arithmetic

h=e5+e6, norm²2, orthogonal P1. F=P1⊥ ∩ h⊥. Directly testing all 27 actual labels gives exactly

C = [0,1,2,3,4,5,6,11,12,17,18,21,22,23,24].

Let r_i=3 p_i(double)−P1(double); then r_i/6 is p_i−P1/3 in actual coordinates. Exact integer sums of r_i for i∈C vanish, and

Σ r_i r_iᵀ diag(1,1,1,1,1,1,2) = 144 I − 6 P1(double) P1(double)ᵀ diag(...) − 18 h(double) h(double)ᵀ diag(...) = 144 P_F.

Thus Σ_{i∈C}(p_i−P1/3)(p_i−P1/3)ᵀ as a Euclidean operator equals4P_F, and Σ_C p_i=5P1. This is a true physical metric relation, not merely a choice of weight on an abstract profile.

Select integer profile y=(ell(p_0),ell(p_1),ell(p_3),ell(p_5),ell(p_11)). With actual lattice basis in prior data, P1 has coordinate vector (−4,2,2,2,2,3,1). Eliminate its last affine coefficient using ell(P1)=1. The 5×6 projected direction matrix is

```
-4  2  2  2  2  3
 2 -2 -1 -1 -1 -2
 2 -1 -2 -1 -1 -2
 2 -1 -1 -2 -1 -2
-1  0  0  0  0  0
```

Deleting each column gives six 5-minors 0,1,−1,1,0,−2. Hence projected integer image is full Z^5 (one unit minor suffices). Each selected flat evaluation has exact integer affine expression in y; the coefficient matrix of constant then five variables, in order C, is:

```
0 1 0 0 0 0
0 0 1 0 0 0
1 -1 -1 0 0 0
0 0 0 1 0 0
1 -1 0 -1 0 0
0 0 0 0 1 0
1 -1 0 0 -1 0
0 0 0 0 0 1
-1 2 1 1 1 -1
1 -1 0 -1 -1 1
0 1 1 0 0 -1
1 -1 -1 0 -1 1
0 1 0 1 0 -1
1 -1 -1 -1 0 1
0 1 0 0 1 -1
```

These expressions were checked by reconstructing every doubled lattice point exactly from P1 plus five chosen labels, then checking all 32 Boolean profile choices. Exactly six make all 15 evaluations Boolean:

`00010,00100,01000,01111,10000,10001.`

Their five affine difference determinant (taking first menu as base) is +2. All have first-four sum odd. Therefore the complete integer affine hull is *exactly* the index-two sublattice coset Σ_{j=1}^4 y_j≡1 mod2, not a proper subset or just a parity necessary condition.

## 2. Genuine physical target-safe tight refinement

Physical F-projection norm² is

120K||P_F theta||² = 30K Σ_{i∈C}(ell(p_i)−1/3)^2.

Because the integer values sum5, this is ≥100K, with equality iff all 15 values are Boolean: sum(y_i−1/3)² = Σ y_i(y_i−1)+10/3. The six true integer profiles prove exact attainment for this joint minimum. Thus a real rank-five joint projected-lattice constant lower has value100K.

On the original physical chart the sum of scalar coordinate secants (center1/3) is the baseline radius 210K, resource I on physical homogeneous space and sum of slopes zero. Remove exactly the single-material-coordinate secants of the 15K singleton copies for each base point of C. This removes 225K scalar terms, intercept 50K, zero total slope by Σ_C p_i⊥=0. Their resource is

(15K/120K) Σ_C p_i⊥(p_i⊥)ᵀ = 1/2 P_F (isometric correspondence between theta and physical aggregate space).

Replace these removed terms by weight 1/2 of the true joint rank-five lower above, exactly the same resource and intercept 50K. Thus the resulting certificate is tight at the target binary radius210K. Every Boolean exact physical target would make every positive-weight slack zero and hence its actual F profile one of the six true minimizers. Replacing the physical affine integer chart by the inverse image of the full minimizer integer-affine hull is target-safe. This is not arbitrary nonconvex restriction, nor a near-word claim. It excludes original Eval points: the old projected image was full Z^5 whereas the new image is its odd parity coset.

## 3. New integer readout and exact NO on the restricted chart

The new parity hull makes ell(q_new) integral, with

q_new=(p_0+p_1+p_3+p_5−P1)/2=−(e1+e2+e3+e4)/2.

Define q'=P1/2−h/2. Then q'−q_new belongs to Λ. Independently verified genuine integer coordinates in the original seven-column Λ basis are (−1,1,1,1,0,1,0), with doubled vector (−1,1,1,1,−1,−1,−1). Thus n=ell(q') is a true affine integer readout on every point of the restricted integer chart. Since ell(P1)=1 and h⊥P1,

n−1/2=−theta·h/2,

so physical one-dimensional complementary aggregate projector norm² equals

120K (theta·h)^2/2 = 240K (n−1/2)^2 ≥ 60K.

This readout was not previously integral, and its acquisition is due to full tight hull, not the numerical affine lower alone.

The independently checked pair-member secant frame from the earlier rank-six exact result has resource P_anti+P_agg/4, intercept 120K, no net slope. Pack the joint F lower (100K) and new scalar h lower (60K), using weight3/4 of each complementary projector; resource adds exactly to full identity. Physical norm² lower becomes

120K+(3/4)(100K+60K)=240K.

The actual binary radius is 210K, so exact integer excess E≥30K after target-safe refinement, proving NO. Exact attainment of E30K in this restricted chart is also checked: ell*=e5−d/2 is integral on the genuine seven-column Λ basis (values 0,0,0,0,1,0,−1), ell*(P1)=1, profile y=10000, n=0. All 27 evaluations histogram sixteen zeros, ten ones, one minus-one, base excess2. Balanced actual pair splits lift to genuine physical integer word of centered norm²240K and E30K. Thus neither the refined chart lower nor its attainment used a fake aggregate domain.

## 4. Final audit verdict

PASS exact fixed flat, local image rank/index, complete six-menu minimizer hull, q' new lattice integrality, physical projector scaling, target-safe replacement and final lower/attainment. The rank≤5 one-shot affine lower obstruction holds on the **original** chart; it does not hold after the full rank-five tight minimizer integer hull has been imposed. This is a genuine distinction between affine lower certificates and integer lattice chart refinement. It does not demonstrate persistence or failure of every rank-four tight joint hull, which requires a separate argument. No robust near-word transfer implied; no high-girth or universal solver lower.
