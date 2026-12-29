# True 3D ball realization of weighted cubic moment stocks, with a sharp-order linear excess of triple traces
_C5 single-exact-order direction. Explicit convex-position integer-scalable construction; not a universal upper bound or H(16,3) resolution._

## 1. General physicalization lemma

Let s_1<...<s_n be rational parameters, w_i rational weights, n>=5. Suppose every five-row determinant of the weighted cubic homogeneous lift
\[
 V_i=(1,s_i,s_i^2,s_i^3,w_i)
\]
is nonzero. Add north N=(0,0,0,0,1). The first four columns are the ordinary Vandermonde, so determinants with north and four old labels are also nonzero. The intended ball trace of a weighted row bank is a strict subset where the linear functional has **positive last coefficient**, equivalently w_i - q(s_i) <0 for a polynomial q of degree <=3 at selected labels and >0 at others. Positive last coefficient means north is excluded from the negative set. This is not arbitrary signed lift counting.

Set z_i=(8/11)(s_i^4-w_i) and t_i=1+epsilon s_i (epsilon>0). Define genuine 3D points
\[
 p_i=(t_i,t_i^2,t_i^3+\epsilon^4 z_i).
\]
The homogeneous parabolic lift of p_i is (1,t_i,t_i²,p_{i,3},||p_i||²). Perform the following exact column operations, with positive diagonal scaling:
\[
 u_1=(t-1)/\epsilon=s,\quad
 u_2=(t^2-2t+1)/\epsilon^2=s^2,\quad
 u_3=(p_3-3t^2+3t-1)/\epsilon^3=s^3+\epsilon z,
\]
\[
 u_4=\frac{\|p\|^2-\left(3+12(t-1)+22(t-1)^2+
                    24(p_3-3t^2+3t-1)\right)}{16\epsilon^4}.
\]
(The indices begin at 1 after the first constant coordinate.) The Taylor coefficients of t²+t⁴+t⁶ at t=1 are 3,12,22,24,16,6,1. Consequently
\[
 u_4=s^4-\tfrac{11}{8}z+E
       = w+E,\quad
 E=\tfrac{t^3-1}{8}z+\tfrac38\epsilon s^5+
            \tfrac1{16}\epsilon^2 s^6+\tfrac1{16}\epsilon^4 z^2.
\]
The transformed bank tends to weighted V; north transforms to a positive multiple of itself. For every sufficiently small epsilon, every finite maximal-minor sign is preserved, including the north determinants. Original affine GP also holds, using the limiting Vandermonde signs of the first four transformed columns. Each physical point is extreme even without a limit argument: the functional p_2−2t_i p_1+t_i² on its physical coordinates is zero exactly there and positive at all other labels.

Uniform maximal-minor signs determine all strict dissection patterns: oriented contact vertices are given by the determinant signs and arbitrary local replacements of their zero coordinates, since every sign cell has a vertex in its closure and the arrangement is simple. Alternatively use the standard chirotope/covector relation. Hence the augmented weighted bank and the augmented actual lift have identical strict sign patterns, **with north's sign preserved**. A negative pattern excluding north in the actual lift is a genuine Euclidean ball trace: the positive squared-norm coefficient can be normalized to one and the monic quadratic completed to a ball; if the trace is nonempty its squared radius is positive; the empty trace is separately realizable. Thus all weighted cubic moment-stock traces defined above are physically realizable with the same subsets, not merely approximate counts.

### Explicit epsilon and arithmetic scope

For any finite rational s,w, rescale/translate the s parameters to distinct integers and multiply all weights by a positive common denominator to integers before applying the lemma. Such affine/positive scaling does not change the cubic-polynomial threshold sign bank. The construction also works for generic real weights by finite-sign-preserving rational approximation. For integer s and w, M=max(2,n,max|s_i|,max|w_i|), a conservative choice epsilon=1/(10^6 M^16) suffices. Indeed |z|<=2M^4 and |s|<=M; epsilon M<=1 gives |t³−1|<=7epsilon M and hence |E|<=3epsilon M^5 (use epsilon³ M³<=1 for the last term). Perturb only the two columns s³ and w; the 5×5 determinant difference is bounded by the sum of the three nonzero multilinear terms with one or both perturbed columns. Bound each term by 5! times the product of column sup norms: first three columns 1,M,M², original last two M³,M (or the looser M^4 for w), perturbations 2epsilon M^4 and 3epsilon M^5. This bound is <1/2 with the stated epsilon; the target determinants are nonzero integers and retain their sign. Original nominal four-column Vandermonde perturb similarly has bound 4!*2epsilon M^7<1/2. This proves a finite explicit, not merely existential, realization. The weighted trace equality is exact.

## 2. A weight pattern producing linear excess of exact triple balls

Take s_i=i and w_i=i^4+2(-1)^i for i=1,...,n, n>=5. For any five sorted integer indices K, the fourth divided difference of i^4 is exactly 1. Write L_K for the divided difference of w. If K is consecutive with first index i, the fourth finite difference of (-1)^i is 16(-1)^i, divided by 4!=24. Thus L_K=1+(4/3)(-1)^i, negative precisely for odd i.

For any nonconsecutive integer five-set the gaps are >=1, with at least one >=2. Each denominator product of absolute index differences is monotone in the gaps, so the sum of absolute divided-difference coefficients is at most that for a five-set with exactly one gap 2 and other three 1. Directly these sums are 5/12 for the two outer gap cases, 1/4 for the two inner cases. Thus the contribution of the alternating perturbation has absolute value <=5/6, so L_K>=1/6>0. We have established the full exact weighted oriented sign inventory: all five-minors positive except consecutive five-sets starting odd, whose signs are negative. No degeneracy exists.

For a more efficient explicit physical realization of this specific family, z_i=−16(-1)^i/11, |z_i|<2. Put Q=10,000 n^11, epsilon=1/Q, t_i=(Q+i)/Q. Then |E_i|<=2epsilon n^5. The determinant perturbation is at most
  5!(4epsilon n^7+2epsilon n^11+4epsilon² n^8) <1/2.
Here w_i<=2n^4 and the original nominal x-columns sup sizes are 1,n,n²,n³,w. The 4×4 determinant perturbation is <=4!*2epsilon n³<1/2. Integer scaling of the actual physical coordinates by D=11Q^4 gives explicitly
\[
 P_i=\left(11Q^3(Q+i),\ 11Q^2(Q+i)^2,\
         11Q(Q+i)^3-16(-1)^i\right).
\]
All coordinates have O(log n) bits and the signs are exact for all n>=5. The points are in convex position as above.

## 3. Exact pair and triple counts

For four sorted contact indices a<b<c<d, the baseline quartic weights i^4 give monic score positive except in the open index intervals (a,b) and (c,d), by the cubic interpolation remainder. The old empty tetrahedra are therefore precisely those with b=a+1 and d=c+1; their edges form the complete graph on n>=5 labels (the ordinary true Delaunay graph of the physical moment-curve baseline).

For each five-window K=(i,i+1,i+2,i+3,i+4) starting odd, flip its divided difference. For a tetrahedron contact T=K\{j}, only the sign at j changes. There is no other inside index in the contact range because the five labels are consecutive. The omission of an even-position label (position numbered 0,...,4) gave an empty tetrahedron before the flip, and gives exactly one inside label after. The omission of an odd-position label gave a one-inside tetrahedron before and gives an empty tetrahedron after. Thus the three old empty tetrahedra around the edge T_i={i+1,i+3} are replaced by the two tetrahedra on opposite sides of the blocking triangle S_i={i,i+2,i+4}. This is a geometric 3-to-2 Delaunay change in the actual physically realized stock; we use the exact sign rather than assume any flip admissibility.

Two odd-start windows have at most three labels in common. Their affected tetrahedron sets therefore never overlap. The new tetrahedra contain every pair within their window except the edge T_i. Every old empty tetrahedron whose edge disappears is one of the three around this T_i (the two separated consecutive pairs containing i+1 and i+3 have exactly three disjoint-pair choices). No new tetra of another odd-start window can contain T_i, because the other window cannot contain both its labels. Every other edge of a removed tetra remains in at least one of its window's two newly empty tetrahedra. Consequently the exact true missing pair set is precisely the R=floor((n−3)/2) edges T_i.

Each such missing pair becomes a true pair after removal of any one s∈S_i: the tetrahedron omitting s in its window is now empty and contains T_i, or equivalently the same one-inside sphere can be used after deleting s. The pair has exactly three old unlocker labels. An actual pair trace is equivalent to an empty sphere through both labels: in the convex augmented paraboloid lift, interpolate the separating functional for the pair with an exposing functional of whichever label lies less strictly inside. At the first tie the latter label still strictly beats every outside label, including north; subtract the common value in the positive affine chart. Thus the pair is an exposed edge excluding north and yields the monic empty sphere. (The converse follows by including both contacts.) In physical GP any nonedge pair has at most three such labels: in its perpendicular-bisector plane the inequalities excluding all other points are affine halfplanes with no strict feasible point; Helly supplies an infeasible subsystem of at most three. Any deletion restoring strict feasibility must remove a member of that subsystem. In GP no two exclusion constraints suffice unless the corresponding sites and the pair are coplanar, but this stronger fact is not needed for the count.

For clarity we derive the physical triple count identity valid for all GP stocks:
\[
 \boxed{b_3=(n-2)^2+\sum_{T\ \mathrm{actual\ nonedge}}(u(T)-2)+n-h,} \tag{*}
\]
where u(T) is the number of *old* labels whose deletion makes T an actual pair, and h is the physical hull vertex count. Any exact triple trace containing T gives such a label and conversely (a ball making T exact after deletion must include the deleted label when returned, or T was already exact). From the previous exact g-row ball formula, b3−(n−2)²=R0−A_1+(n−h), with R0 the number of old missing signed pairs in V and A_1 sum g1 of old missing pairs in W (these precisely correspond to actual nonedges). For each such T the augmented dependency-section polytope dimension is n−5 and its possible outside inequalities are n−1. An outside inequality is never active precisely when deleting that label eliminates every blocking dependency, hence makes the pair exposed. Thus the number of genuine facets is n−1−u_aug(T), and its g1=f−D−1=3−u_aug(T) (dimension zero interpreted via h0=1,h1=0 also gives this). The north label is an unlocker exactly when deleting it gives an old signed pair. Sum u_aug=∑u(T)+(R−R0) for R actual nonedges, so (*) follows. The same identity is verified independently by actual triple inventories below. Here R is also the number of missing T_i above; h=n and u(T_i)=3, so
\[
 \boxed{b_3(P_n)=(n-2)^2+\lfloor(n-3)/2\rfloor,\qquad
 b_2(P_n)=\binom n2-\lfloor(n-3)/2\rfloor.}
\]
This proves a linear positive excess over the known convex moment-curve baseline for arbitrary n, with exact physical points. It refutes any universal o(n) excess conjecture. It does **not** refute the conjectured O(n) excess or determine the maximal single-order first coefficient.

## 4. Independent physical controls

At n=5,6,8,12,16,20,24,30 the replay generates the actual integer P_i above solely from n. It then independently checks:
1. Every physical four-row determinant and physical five-row parabolic determinant by Bareiss integer elimination, and every five-row weighted target determinant by a separate evaluation. Signs match the analytic consecutive-window rule including positive north determinants (physical four-row tests).
2. For every actual four-contact tuple, independently solve its monic sphere coefficients by integer Cramer's rule (not the parity classification), verify every zero contact and every other exact squared-power sign. Deduce b2 and unlockers from the actual inside-0, inside-1 tetrahedron inventories. These checks use only physical coordinates, not a fake weighted sphere.
3. For every distinct actual size-three trace arising by a contact sphere plus a chosen subset of its four ties, construct an actual *strict* rational sphere witness: solve an affine perturbation matching -1/+1 at the four contact labels, choose its multiplier 1/M smaller than every strict remaining margin by integer ratio, and test all signs of the resulting monic quadratic. A nonempty chamber in sphere-coefficient parameter space has an actual vertex in its closure (normal vectors span, no lines), and by GP every four-contact local replacement is valid, so the enumeration is complete. The witness gives an actual positive-radius ball for each trace, not only a candidate sign word.

Totals: 45,281 physical four-minors, 205,737 weighted five-minors and independently 205,737 physical five-minors (45 negative windows); 181,124 exact contact residuals, 1,028,685 exact strict physical power signs matching independent analytic orientation predictions, 1,994 actual strict sphere witnesses and 47,342 strict witness membership tests. All counts:
 n 5,6,8,12,16,20,24,30;
 b2 9,14,26,62,114,182,266,422;
 b3 10,17,38,104,202,332,494,797;
 excess 1,1,2,4,6,8,10,13.
The proof is for all n>=5; these independent high-precision controls corroborate both physical realizability and the exact integer count. The code is not a numerical search.

Baseline attribution: the ordinary moment curve and related symmetrized/projective Voronoi counts are classical (Biswas et al., SoCG 2021, cited previously); the explicitly alternating fourth divided differences, physical realization and linear excess above the **actual Euclidean** baseline are the result reported here. No historical priority or unrestricted maximality is asserted. H(16,3) remains open.
