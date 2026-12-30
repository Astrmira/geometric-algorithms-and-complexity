# C5: exact pair compatibility, genuinely three-way obstruction, and Helly bound

## Scope and setting

Work in the already established four-block Tverberg direction normal form for 16 labels in R^4. Four disjoint positive simplex blocks have size profiles (4,4,4,4), (3,4,4,5), (3,3,5,5), (2,4,5,5); all <=4 subsets not containing a full smaller block are independent. Their only <=4 minimal circuits are the homogeneous positive smaller blocks. All mixed minimal circuits therefore have five labels. An allowed triple contains no full positive block. Every triple cap in a radial stock p_i=v_i/s_i, s_i>0, has intercept negative at 0 because one block entirely misses the triple and the origin is in its convex hull. It can consequently be expressed as a.v_i-s_i>0 on selected labels and <0 on the others. For a shared SPD metric the s_i are sqrt(v_i^T Q v_i), up to invertible affine coordinates; a common spherical pole is an additional condition. We first allow any positive s, a *relaxation* of inscribed stocks, then give actual sphere and ordinary-ball controls.

## 1. Eliminated reciprocal lengths and exact dual

For a family of triple requests T_h, choose normals a_h. There exists positive s common to all requests exactly when the following homogeneous strict linear system is feasible:

(a) a_h.v_i>0 whenever i in T_h;
(b) (a_h-a_k).v_i>0 whenever i in T_h and i not in T_k.

Necessity follows by comparison with the same positive s_i. For sufficiency, if at least one request includes i, choose s_i strictly between max(0, max_{k not including i} a_k.v_i) and min_{h including i} a_h.v_i; if no request includes i, choose s_i greater than 0 and every score. The strict inequalities make each interval nonempty. All these are finite strict homogeneous linear inequalities. The theorem of alternatives says they fail exactly if their row vectors admit a nonzero nonnegative dependence (in the variables of all normals). This can be pictured as vector-current balance on request nodes: a difference row for (i,h,k) contributes +v_i at h and -v_i at k; a positivity row contributes +v_i at h. An exact positive integer circulation among chosen difference rows alone is a particularly simple obstruction; it does not even use positivity of s.

## 2. Pair compatibility is exactly the previous geometric conflict graph

For allowed triples T,U put A=T\U and B=U\T. If T=U it is a single feasible request (no positive circuit in T). For distinct requests, write the two normals a,b. The preceding system comprises a.v_i>0 for i in T, b.v_i>0 for i in U, (a-b).v_i>0 for i in A, and (b-a).v_i>0 for i in B.

Suppose this system is infeasible. The strict alternative gives nonnegative coefficients alpha_i, beta_i, gamma_i, delta_i on these four families. Write G=sum_{i in A} gamma_i v_i and D=sum_{i in B} delta_i v_i. Balancing the a,b coordinates gives

D=G+sum_{i in T} alpha_i v_i in cone(T),
G=D+sum_{i in U} beta_i v_i in cone(U).

Both G and D are nonzero: otherwise the corresponding equation is a positive dependence on one allowed triple, forcing all its coefficients zero; the other equation and allowedness force every remaining coefficient zero. Thus D lies nontrivially in cone(B) intersect cone(T), and G in cone(A) intersect cone(U). These are mixed dependences between disjoint sets. Their conformal minimal circuits must both be mixed five-circuits. If T,U intersect in >=2 labels their union has <=4 labels, impossible. If they share one label, their union has five labels, and the two circuits must have the entire union as support. Every four-subset of a minimal five-circuit is independent, so the relation is unique up to scale. The first relation oriented positive on B is negative on A and the shared label; the second, oriented positive on B by reversing it, is positive also on the shared label and negative on A. This contradicts uniqueness. If T,U are disjoint, both nonzero cone intersections would be cone(T) intersect cone(U), so they cannot exist precisely when that intersection is {0}.

Conversely disjoint triples with a nonzero common cone vector cannot satisfy (a-b) positive on T and negative on U: evaluating on two nonnegative representations of the same nonzero vector gives contradictory strict signs. Therefore **any two allowed requests have simultaneous strict affine realization on a common positive radial stock iff there is no edge between them in the previously proved wall-free conflict graph**. This includes every intersecting pair. It does not say every such pair admits a shared SPD metric or that every positive radial realization is convex; those are additional restrictions.

## 3. The first genuinely higher-order obstruction is three, even with physical pair controls

The graph condition for >2 requests is not sufficient for common positive radial lengths. Two independent exact sixteen-direction examples are in this packet. Their four blocks all have size four and respective zero coordinate; block vectors sum to zero exactly, and every non-block direction four-minor is nonzero (1820 checks per stock including structural zeros). Thus these are within the exact generic direction skeleton, not an abstract nonrealizable oriented matroid.

### Convex pair controls

input.json gives 16 integer vectors and T0={0,5,8}, T1={1,7,11}, T2={0,10,15}. It also records nine eligible strict score-difference rows (i,h,k) with strictly positive integer weights. For each request node, the sum of weighted +v_i outgoing minus weighted v_i incoming is exactly zero in all four coordinates. Hence if all three requests held, each corresponding row scalar product with the tuple of normals would be positive; their weighted sum is zero, contradiction.

convex.json gives separate common positive rational s_i and rational normals for each of the three pairs. On each stock p_i=v_i/s_i, the two requested triples and **all sixteen singleton caps** hold strictly. In particular every label is an exposed vertex and the stock really is in convex position. The exact verifier checks all 3*18*16=864 scores and the positive minimum margin. sphere.json supplies two extra actual ellipsoid controls for this first stock only; no assertion about its third pair with a shared metric is made.

### Three true spherical / ordinary-ball pair controls

sphere-family.json gives a second integer 16-direction stock with T0={0,2,10}, T1={0,4,15}, T2={3,5,12}. Once again nine integer positive weights cancel every coordinate of the three normals exactly. Hence there can be no common positive s, in particular no one SPD metric and no one spherical realization on these rays, even for unsigned affine caps.

For **every pair**, the data gives a separate invertible integer matrix A and two rational normal vectors a_h. Let R_i=v_i A, Q=A A^T positive definite, q_i=||R_i||^2. Let X_i=R_i/sqrt(q_i) in the unit S^3. The cap in transformed coordinates is g_h.X_i>1 with A g_h=a_h (column notation). This is equivalent to a_h.v_i>sqrt(q_i). The verifier directly compares rational squared scores with q_i, retaining the score sign, for all 3*2*16 labels. These are actual distinct sphere stocks, automatically convex, not only order-type controls.

For an independent ordinary-ball verification, balls.py solves g_h exactly, selects a rational unit pole p outside both caps and distinct from all sites, and constructs the rational orthogonal Householder transform carrying p to e4. Write transformed R_i as W_i. Stereographic sites are actual real algebraic points

y_i = W_i[1:3]/(sqrt(q_i)-W_i[4]).

The transformed cap vector n_h has n_h[4]<1. Substitution in the standard inverse stereographic formula gives precisely the ordinary open ball with rational center c=n_h[1:3]/(1-n_h[4]) and squared radius r^2=(||n_h||^2-1)/(1-n_h[4])^2>0. For every site, multiply the ordinary ball power by the positive factor (sqrt(q_i)-W_i[4])^2. If P=W_i[1:3]+c W_i[4], this is

||P||^2+||c||^2 q_i-r^2(q_i+W_i[4]^2)
+ sqrt(q_i) (-2 P.c+2 r^2 W_i[4]).

The verifier determines its sign exactly via rational square comparisons in the individual quadratic field, and compares independently to the original sphere cap inequality. All 96 ordinary-ball powers are strict and exactly correct. The three pairs of ordinary ball stocks are separately realized via their different A and poles; a simultaneous triple stock is provably impossible **within this fixed direction stock and arbitrary positive radial lengths**. This is not an unrestricted ordinary-ball nonrealizability claim, nor a counterexample to free H(16,3). It establishes a genuinely higher-order physical-pair obstacle to treating the wall-free graph as a sufficient compatibility model.

## 4. Finite Helly bound after eliminating the translation gauge

More generally let v_i span rank d and admit an everywhere positive dependency lambda0 (in the block normal form use all ones). K=ker V^T (V is n-by-d with rows v_i). For any reciprocal vector s, all cap constraints depend only on its class in R^n/im V, naturally identified with K^*. Indeed replacing s by s+Vb and each normal by a_h+b keeps every score unchanged. Scaling s by positive t and normals by t does so up to a positive scale. Normalize lambda0.s=1, possible for each strictly positive s. The space of such projected classes has affine dimension n-d-1.

For each requested trace, the set of s>0 satisfying its strict linear feasibility condition is a convex cone (projection of the strict linear system in (s,a)). Project to the quotient and normalize: this is convex inside the common affine space. Intersecting these projected sets is equivalent to common positive s: choose a positive representative from any one request; every other request has a positive representative of the same projected class, differing by Vb, whose witness normal can be shifted by b. Thus no consistency is lost by quotienting. By finite Helly in dimension n-d-1, failure of common positive radii always has a subfamily of at most n-d requests. For C5 this is at most 12. The same argument applies if every stock must be in convex position, by adding all singleton trace requirements as a shared convex domain before taking intersections. Every extreme vertex admits a strict singleton separation; conversely those requirements force convex position. The common domain may be empty, in which case no requests are realizable. The Helly statement is for the linear positive-radial model, NOT the nonlinear shared-SPD model. The upper 12 is not asserted sharp; the two exact examples above prove that the universal lower is at least three.

## Replay

Run with Python 3, assertions enabled: python3 verify.py && python3 balls.py. No numerical solver is used to verify the supplied data. There are two independently distinct exact direction stocks, 3640 rank checks, 18 integer dual rows, 864 affine convex-pair strict scores, 160 squared sphere score checks (64 on first, 96 on second), and 96 independent exact ordinary-ball powers. Two native replays are byte-identical. Exploratory discovery was numerical; all claims in this packet follow from the replayed exact witnesses or the proofs above.
