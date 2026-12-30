# Full integer TU atomic atlas: signed-unit circuit geometry, exact MaxSAT oracle boundary, and monotone repair marginal laws
2026-12-27 | B4 | Pure mathematics | Scoped structural theorem

This note separates the geometric invariant from its acquisition. Local verified TU banks are polynomially usable, but optimizing over the entire atlas need not be. The exact signed-unit description below is a structural equivalence, not a claim that all its atoms can be enumerated or optimized efficiently.

## 1. Weighted L1 geometry and actual integer atlas

Let V be a real linear tangent space in actual physical readout coordinates, and let Lambda be its verified integer transfer lattice (a subgroup of V intersect Z^R). Let weights w_i>0 be arbitrary positive real weights on the actual readouts; put ||z||_1=sum_i w_i |z_i|. For the actual Petrank selector/garbage affine chart the lattice is saturated: a tangent satisfies
\[
 u_{g_{jk}}=\sigma_{jk}u_{x_v}-u_{s_{jk}},\qquad
 \sum_{k=1}^3u_{s_{jk}}=0,
\]
and its independent truth and two selector coordinates per clause are themselves actual readouts. Thus every integer tangent has an explicit integer parameter preimage. For more general nonsaturated lattices the distinction is essential.

A bank is any finite integer totally unimodular matrix B all of whose columns belong to Lambda. It has real span W_B contained in V. Consider the full atlas body
\[
 K=\operatorname{conv}\bigcup_{B}
       \{z\in W_B:\|z\|_1\le1\}.
\]
Here the union is over ALL such actual integer TU banks, not just any mechanically preacquired sublibrary. Define the finite signed-unit direction set
\[
 \mathcal U=\Lambda\cap\{-1,0,1\}^R.
\]
Then exactly
\[
 \boxed{\quad K=\operatorname{conv}\bigl(\{0\}\cup
              \{u/\|u\|_1:u\in\mathcal U,\ u\ne0\}\bigr).\quad}
\]
In particular K is already compact and centrally symmetric; no subtle closure of the union is necessary.

We prove this in two elementary steps.

**Extreme points of a subspace L1 ball.** For an arbitrary nonzero real subspace W, call a nonzero x in W support-minimal if there is no nonzero element of W supported on a proper subset of supp(x). The nonzero extreme points of W intersect {||x||_1<=1} are precisely the normalized support-minimal vectors. (If W=0, the ball is {0}.)

If x of norm one is not support-minimal, choose an independent vector a in W supported on its support. Subtract a scalar multiple of x from a so the weighted signed L1 functional of the new direction vanishes, i.e. choose a' with sum_i w_i sign(x_i)a'_i=0. It is nonzero. For sufficiently small epsilon>0, x+epsilon a' and x-epsilon a' keep the same signs and supports as x, remain norm one, and are distinct. Hence x is not extreme. A point of norm <1 in a nonzero W is also not extreme. Conversely if x is support-minimal, the subspace W of vectors supported inside supp(x) is one-dimensional: two independent such vectors would have a nonzero combination with a strictly smaller support by canceling a coordinate. If x=(y+z)/2 with ||y||_1,||z||_1<=1, the triangle equality forces y,z to be supported within supp(x) with compatible signs (all weights positive). Thus both are nonnegative multiples of x and must have norm one; y=z=x. This proves the characterization.

**TU cofactor circuit lemma.** Let B be a TU bank. Discard dependent columns, obtaining a full-column-rank TU matrix B' of rank r with the same real span (and still actual integer columns). Let x be a nonzero support-minimal vector of that span. The rows of B' at zero coordinates of x have rank r-1, because the subspace of vectors supported on supp(x) is one-dimensional. Choose r-1 independent such rows, giving Q with r columns. A generator of the kernel of Q is the signed cofactor vector theta_j=(-1)^j det(Q with column j deleted), up to a common sign. Every cofactor is 0 or +/-1 since B' is TU, and some is nonzero. For r=1 use the empty minor determinant one. For every row b_i of B', the scalar b_i theta equals, up to a common sign convention, det([Q;b_i]); again it is 0 or +/-1 by TU (if the row repeats one in Q the determinant is simply zero). Hence B'theta is a nonzero signed-unit vector, proportional to x, lying in Lambda since its coefficients are integers in actual bank columns. All extreme points of the bounded bank ball therefore appear in the displayed signed-unit list. Conversely every nonzero u in U is itself a one-column TU bank with an actual integer preimage. This proves the atlas identity.

Consequences. The atlas gauge on V (infinite outside the span of U if needed) is exactly
\[
 \|v\|_{\rm atlas}
 =\min\left\{\sum_a\lambda_a\|u_a\|_1:
    v=\sum_a\lambda_a u_a,\quad
    u_a\in\mathcal U,\ \lambda_a\ge0\right\}.
\]
The minimum is attained whenever feasible, because U is finite and nonzero directions have positive norm; zero atoms can be discarded. A basis-sized representation follows from conic LP/Caratheodory, but selecting its directions is a separate algorithmic issue. No assumption of an efficiently available full list is made.

The weighted polar is simply
\[
 K^\circ=\{b:\ |b^\top u|\le\|u\|_1\text{ for every }u\in\mathcal U\}.
\]
Equivalently it is the intersection of the bank-ball polars, the Hahn--Banach distance conditions to W_B^\perp:
\[
 \min_{a\in W_B^\perp}\max_i |b_i-a_i|/w_i\le1.
\]
For completeness the dual distance equality is just finite-dimensional LP duality:
\[
 \sup\{b^\top z:z\in W_B,\ \sum_i w_i|z_i|\le1\}
 =\inf_{a\in W_B^\perp}\max_i |b_i-a_i|/w_i.
\]
The desired local-to-global gluing distortion compares this to the corresponding distance to V^\perp, since the atlas is contained in the whole V ball.

In particular K equals the full V L1 unit ball if and only if every support-minimal vector of V is proportional to an actual signed-unit lattice direction in U. Necessity: the normalized V circuit is a full-ball extreme point, so if it is a convex combination of signed-unit unit points, each nonzero contributing point must equal it. Sufficiency: all full-ball extreme points are then in K, so their convex hull is K. In a saturated lattice this criterion is exactly that all nonzero entries of each support-minimal vector have the same absolute magnitude. In a nonsaturated lattice, its primitive unit vector must additionally belong to Lambda. This is an exact intrinsic oriented-matroid circuit characterization; a measured low-dimensional atlas or generic approximate distortion is not implied.

## 2. Actual signed-unit directions in the Petrank chart

Specialize to the actual proper ternary source CNF chart x truth, s onehot-selector affine sum 1, g=literal-s. No balanced exact-five or girth condition is necessary in this section. A signed unit tangent u is exactly:
* Each truth coordinate u_x is -1, 0 or +1.
* In each clause, either its three selector directions are zero, or one is +1 and one -1 (the third zero). This is all possibilities because their sum is zero.
* For each actual occurrence, the literal direction is sigma u_x, and u_g=sigma u_x-u_s must be in {-1,0,1}. This forbids precisely a literal direction -1 with selector +1, or a literal direction +1 with selector -1.

There is no other tangent constraint: the independent actual truth and selector coordinates produce the garbage coordinates displayed. This is a finite ternary-state chart description of all signed-unit atlas directions. It already shows that selecting a unit direction is not merely selecting an arbitrary truth variable independently; all clause switches must obey the actual local restrictions.

## 3. Global signed-unit step optimization is exactly actual MaxSAT

Let w be ANY actual Boolean source word, with h false clauses. Choose its coherent integer affine y by selecting a true witness in every currently good clause, arbitrarily, and any witness in a bad clause. All g readouts of y are Boolean except the selected bad ones, which equal -1. Use the uniform positive readout energy
\[
 E(z)=\sum_i(z_i-1/2)^2,\qquad E_0=R/4.
\]
Then E(y)=E_0+2h. For any actual integer affine profile z, clamp truth coordinate z_v to 0 if <=0 and 1 if >=1. If its resulting actual clause is false, all three integer literals are <=0; some integer selector is >=1 since they sum to 1. Its g<=-1 contributes at least 2 scalar integer excess above 1/4. Distinct physical clauses give distinct garbage coordinates. Hence E(z)>=E_0+2h_clamp. Conversely any Boolean w' has a coherent affine extension at exact energy E_0+2h(w') by using a true witness when possible.

Stronger, any Boolean target word w' has such a coherent extension z satisfying
\[
 y-z\in\mathcal U.
\]
Truth differences are in {-1,0,1}, and onehot selector differences are also. Use the following target witness rule for each physical clause, where p is its currently selected witness:
* If the target clause is good and p is now true, retain p.
* If the target clause is good and p is now false, select any target true literal.
* If the target clause is bad, retain p.

Check every potential large garbage difference. Old good garbage is always 0 or 1; new good garbage too. If old bad and new good, the old selected p has g=-1; the target rule makes its new g=0 whether p is true and selected or false and unselected. All the old unselected g were zero, so differences are at most one. If the target clause is bad, p is the unique selected target witness with g=-1; old g_p was 0 on an old good row and -1 on an old bad row. Every other target g is zero, and every old unselected g is 0 or 1. Thus all garbage differences are in {-1,0,1}. The tangent relation holds by subtraction of two affine profiles, and the actual integral parameter preimage is explicit.

Consequently
\[
 \min_{u\in\mathcal U}E(y-u)=E_0+2\,\mathrm{OPT}_{\rm MaxSAT}(F),
\]
where OPT denotes the minimum number of false physical source clauses. The lower bound uses arbitrary integer clamp, the upper bound a true optimal word with the stated coherent witnesses. Since u is signed unit, ||u||_2^2=||u||_1 for these uniform weights. Therefore exactly
\[
 \max_{u\in\mathcal U}
    \{2\langle y-1/2,u\rangle-\|u\|_1\}
    =2\bigl(h-\mathrm{OPT}_{\rm MaxSAT}(F)\bigr).
\]
In particular the all-atlas polar condition at b=2(y-1/2) is precisely that the current source incumbent is already globally optimal: the direction set is symmetric, and every strictly better target gives a true violated unit inequality. Exact full signed-unit gain optimization contains ordinary MaxSAT, even though every individual signed-unit direction is a trivial rank-one TU bank. This is a substantive oracle boundary on the proposed geometry. It is not a lower bound on all approximate algorithms, nor on all possible methods to construct a useful bank without solving the whole atlas oracle.

The usual exact MaxSAT hardness suffices for this exact-value oracle statement. No assertion is made here about a specific numerical approximation gap or a complexity separation for the original high-girth promise.

## 4. A sharper conformal face: actual monotone repairs and exact marginal laws

Use the same current coherent y, but now take the real affine point p with x=1/2, selected s=1/2 and other two s=1/4, hence selected g=0 and other g=1/4. Let v=y-p. For this geometric equivalence choose all actual L1 weights strictly positive, for example uniform. The semidefinite energy metric with some zero selector weights in the preceding two-layer theorem is not needed here. The definition of conformality is coordinatewise: all nonzero u_i have sign equal to v_i, and if v_i=0 then u_i=0.

We claim that the actual conformal signed-unit directions u are exactly the differences y-z from genuine Boolean **monotone repairs** z, with the following coherent witness convention:
* Every currently good physical source clause stays good.
* A target good clause retains its old selected witness p whenever p is true in the target; otherwise choose a target true witness.
* An initially bad clause that stays bad retains its old selected witness.

Indeed, suppose u is signed-unit and conformal to v. Truth directions have the incumbent sign, so the new truth coordinates of z=y-u are Boolean. Selector directions have selected sign nonnegative and other signs nonpositive, sum zero, hence z_s is onehot (unchanged or one switch). At any old selected true occurrence, y_g=p_g=0, so v_g=0 forces z_g=0, which means the old selected witness remains selected if its literal is still true, and is not selected if its literal is now false. At an old selected false occurrence becoming true, retaining it is forced by the unit bound: if unselected, the old g=-1 would become +1, giving a difference of magnitude two. To see that an old good clause cannot become bad, consider its new selected witness. If it is the old selected p, its new g=-1 contradicts the zero v_g condition. If it is an old unselected false position, old g=0 and v_g=-1/4, but new g=-1 would require u_g=+1 with the wrong sign. If it is an old unselected true position, old g=1 and new g=-1 would require a difference of magnitude two. These exhaust cases. If an old bad clause stays bad but switches to another head, that head had old g=0 and v_g=-1/4 yet new g=-1, again a wrong sign. Thus the actual repair is monotone and has the stated convention.

Conversely take any monotone Boolean repair w' and choose its witnesses by the convention. The target unit property was proved in Section 3. Truth and selector directions are conformal to their current v signs. At an old selected true occurrence, regardless of whether the literal stays true or becomes false, the witness convention makes new g=0, so u_g=0. At an old selected false occurrence, new g=0 if repaired or -1 if unrepaired, so u_g is -1 or 0, conformal to v_g=-1. At every old unselected true occurrence, old g=1 and v_g=3/4; the new g is 0 or 1 because its old good clause stays good, giving u_g=0 or +1. At every old unselected false occurrence, old g=0 and v_g=-1/4; on repaired or old good rows the new g is Boolean, on still-bad rows the witness stays old selected, hence new g is 0 or 1. Therefore u_g=0 or -1. This proves conformality and the exact converse.

Equality in the atomic weighted L1 triangle inequality is coordinatewise because the weights are positive. Hence exact zero cancellation for v in the full atlas, namely ||v||_atlas=||v||_1, is equivalent to v being a nonnegative conic combination of these actual monotone-repair difference vectors. This is more than mere existence of a monotone repair; it is a precise fractional marginal coverage condition.

Explicit normalization: write v=sum_a lambda_a u^a with lambda_a>=0 and nonzero sum L=sum_a lambda_a. Atom u=0 can be included or omitted harmlessly. Normalize to a probability law of the actual coherent monotone repairs with masses lambda_a/L. Each truth flip has signed difference of magnitude one, whereas v_x has magnitude 1/2. Thus every truth variable flips with one common probability
\[
 \rho=\frac{1}{2L}>0.
\]
Each clause's witness leaves its old selected position with probability rho, and switches to each of its other two particular physical positions with probability rho/2, since the corresponding selector v entries are +1/2,-1/4,-1/4. Conversely any actual law of coherent monotone repairs with these exact uniform truth and witness-switch marginals for some rho>0 gives v=E[u]/(2rho): this follows coordinatewise on truth and selector coordinates, and then on garbage by their actual affine tangent relations. In particular an initially bad clause is repaired in this law precisely when either its old selected false literal flips true (in which case the witness is retained), or the witness switches to a different now true head (in which case the old selected literal stays false). The two events are disjoint and have probabilities rho and rho. Thus each initially bad clause is repaired with probability 2rho (and rho<=1/2 if h>0), while all initially good clauses remain good almost surely. The expected genuine monotone gain is exactly 2rho h.

This is an exact geometric-to-combinatorial bridge: conformally decomposing the tailored displacement over the full atlas amounts to producing a genuine law of monotone repairs with uniform truth flip marginals and specified selector marginals. It is not enough to provide rowwise local fractional laws or compatible marginal equations alone. Nor is a generic such global law known to exist. For example if an actual variable is forced to remain its current bit in every monotone repair, rho>0 is impossible. The construction must acquire the law or a verified approximate cancellation bound.

## 5. Positivity and scope

The physical source transfer geometry in the preceding B4 four-layer and tailored two-layer notes provides explicit finite sublibraries of the atlas, with actual cancellation charges and exact integer backfills. If their actual connected switch layers happen to split into signed-unit conformal components without collisions, the normalized component law above is an immediate certificate of the exact face. Otherwise their measured cancellation estimates are genuine partial coverage; they do not characterize all atlas directions. The full atlas structural equivalence does not supply a polynomial separation oracle: Section 3 is the precise obstruction to that shortcut.

A constructive local-to-global theorem must, for example, produce a low-cancellation actual atom combination by structural/probabilistic means, or show that it suffices to use a mechanically acquired local sublibrary. The exact dual distances, circuit equality characterization, and monotone marginal law equivalence give concrete targets for such a theorem. No general NP inclusion, no universal rank or distortion bound, and no unverified actual global law are asserted.

This note is pure mathematics. It uses no fresh experimental stock or retuned controls.
