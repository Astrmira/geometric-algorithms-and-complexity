# A4 / A5: uniform fixed-dimensional simplex-cluster family, K3 gap 3d/(d+1) in the limit

## Theorem
For every integer d≥3 and integer m≥1, there is a partially specified but fully explicit rational construction (the only linear-system choice is a rational null vector) of N=(d+1)(d+2)m/2 distinct nonzero sites in ordinary Euclidean R^d with source 0, every site both target and candidate, strict predicate 2u·t>|u|², integral optimum K=3 and exact unweighted LP optimum W=(d+1)m/(dm−1). Thus the fixed-K3 gap in dimension d is at least 3d/(d+1) as a supremum. In particular d=4 gives 12/5 and d tends to infinity gives 3, the trivial maximum for fixed K3. This is not an algorithmic lower bound or hardness statement. It gives a uniform low-description geometric mechanism; for d=3 the main monograph already has the stronger 33/14 lower limit by its more intricate 28-cluster disk scheme (R17B, G23). The four-cluster 9/4 family is therefore independent and simpler, not a global improvement in 3D.

## 1. Exact rational regular simplex and base normal bank
Write J=(1,...,1) in R^d and v_i=e_i−J/d for i=0,...,d−1. All v_i⊥J, |v_i|²=(d−1)/d, v_i·v_j=−1/d for i≠j. Decompose any P as XJ+y, X=P·J/d, y⊥J. Use H=10, outer group centers P_i=HJ+v_i and one extra center P_D=(H−1)J. Put ε=1/(1000d²).

For each unordered outer pair {i,j} set prototype Q_ij=−d(v_i+v_j)/(d−2). Then Q_ij·v_i=Q_ij·v_j=−1 and Q_ij·v_k=2/(d−2) for k outside pair. The plane normal J/d+Q_ij has its three least center values tied at H−1 (outer i,j and extra D); the other centers are strictly higher.

Orient external pairs by i→j when i<j except d−1→0. This orientation contains the outer directed cycle 0→1→...→d−1→0. Orient inner edges D→i for i<d−1 and d−1→D. The combined complete orientation contains Hamilton cycle D→0→1→...→d−1→D; every group has at least one outgoing edge and between 1 and d−1 entering edges.

Choose normals of the form N=J/d+q_r.
- For an outer edge i→j, q_r=(1+2ε)Q_ij−ε(v_i−v_j); its center values at i,j are H−1−3ε,H−1−ε and all others strictly higher.
- For D→i, choose cyclic neighbor j=(i+1) mod d and q_r=(1−2ε)Q_ij−ε(v_i−v_j); D value H−1, i value H−1+ε, j value H−1+3ε, others strictly higher.
- For i=d−1→D, choose j=0 and q_r=Q_ij−ε(v_i−v_j); i value H−1−ε, D value H−1, j value H−1+ε, all others higher.

Each edge r:a→b thus has exactly its source center a below its destination center b and all others above, strict gaps at least ε. The base threshold β_r=N_r·P_b lies in (8,10) and differs from 9 by at most 3ε. Also N_r·J=1.

Assign the prototype class {i,j} to each test for an external pair and to the indicated cyclic neighbor pair for each inner edge. Every prototype has at most two edge groups (its external edge and possibly one extra-center edge). Every group has incident edges of at least two distinct prototype classes, since each outer center has d−1 external pair prototypes and extra center has d distinct cyclic pair prototypes.

## 2. Strict tangent separation of distinct prototypes
All Q have equal squared norm 2d/(d−2). For two distinct unordered pairs sharing a vertex their dot is d(d−4)/(d−2)²; for disjoint pairs it is −4d/(d−2)². Consequently for distinct prototypes
2 Q_r·Q_s−|Q_r|² ≤ −4d/(d−2)².
After dividing both by 9, this is ≤−4/(81d). Our perturbed q_r differs from Q_r by norm ≤ 2ε√6+ε√2<7ε. Normalizing by β_r near 9 preserves a fixed negative score margin; the full local perturbation below is explicitly included in the estimate.

## 3. Local parabolic chain per group
For group b let E_b be any nonzero rational vector in the common kernel of its entering normals N_r. This exists by d−1 incoming bound; Gaussian elimination over Q supplies it. Normalize |E_b|_∞=1, so 1≤|E_b|≤√d. Set W_b=J−(J·E_b)E_b/|E_b|². Then W_b⊥E_b, |W_b|≤√d, and N_r·W_b=1 for incoming r.

Let η=ε/(100d²), h=η/m and t_j=jh, 0≤j<m. Put P_bj=P_b+t_jE_b+t_j²W_b.
For edge r:a→b and each j let
N_rj=N_r−2t_j E_b/|E_b|²,
β_rj=N_rj·P_b−t_j²+h²/2.
Test includes P iff N_rj·P>β_rj.
For a same-group point P_bk, exact signed difference is (t_k−t_j)²−h²/2, so only j is omitted. For other groups, compare to base N_r·(P_c−P_b). Since |N_r|<4, |N_rj−N_r|≤2η, center distances ≤√(d+1), and point displacement ≤η√d(1+η), the error is bounded by
2η√(d+1)+(4+2η)η√d(1+η)+1.5η² < 10η√d < ε.
All other-group signs persist strictly. Every test precisely omits the m points in its source group plus one point in its destination, and includes the remaining dm−1 points.

Normalization remains valid: |β_rj−β_r|≤2η(10√d+1)+1.5η²<25η√d. Hence 8<β_rj<10. Let a=N_rj·J/β_rj and q=(N_rj−(N_rj·J)J/d)/β_rj. The normalized normal is (a/d)J+q, q⊥J. Since |N_rj·J−1|≤2η√d, 0<a<1.
The tangent perturbation from Q_r/9 is bounded by
(7ε+2η)/8 + √6*(3ε+25η√d)/(8*9) <2ε.
The score involving two local normalized tangents from distinct prototypes then differs from that of Q_r/9,Q_s/9 by at most
6(√6/9)(2ε)+3(2ε)² <4ε.
Thus it is ≤−4/(81d)+4ε<−1/(25d). Also every |q|>√2/9−2ε>0.15. These are uniform over all m.

## 4. Actual shared-site physical lift (no irrational coordinate change)
Use c=1000d. For core point P=XJ+y (y⊥J) put
B_P=(XJ+y/c)/(1+X), U_P=B_P/|B_P|².
For a test with normalized coefficients a,q define actual outer site
V=((1+a)/(2d))J+(c/2)q.
All coordinates are rational in standard R^d. Substitution gives
2B_P·V−1 = ((N_rj·P)/β_rj−1)/(1+X).
So core-to-witness strict signs equal the affine tests.

All cores mutually cover. Indeed 8<X<11, |y|<2. For B_P its axial part B₀=XJ/(1+X) has norm≥(8/9)√d; tangent size <2/(9c). The inversion distance identity |B/|B|²−B₀/|B₀|²|=|B−B₀|/(|B||B₀|) yields difference <1/(3cd). The inverse of B₀ is (1+1/X)J/d, within 1/(8√d) of J/d. Hence |U−J/d|<0.126/√d. Any two cores have distance<0.252/√d and norms≥0.874/√d, so strict mutual cover. Witness norm≥(c/2)*0.15 exceeds twice every core norm, thus witnesses cover no core target.

For two witnesses of distinct prototype classes, their physical score equals (c²/4)(2q·q'−|q|²) plus axial score contribution, with absolute latter <3/d because 0<a<1. This is strictly negative from the margin −1/(25d). Witness coverage *within* one prototype need not be specified; the theorem uses only the bound that a witness covers no witness outside its prototype and no core. The replay observes zero ties in all tested cases, but the general proof only requires strict comparisons just stated; same-prototype ties could be removed by sufficiently small independent rational point perturbations preserving all used finite strict signs.

All sites distinct: core clusters are separated in affine seed by center distance≥√2 and tiny perturbations; within cluster E_b-projection strictly orders j, and the map P→B→U is injective. Witnesses of different tests have different core omission patterns: each is the specified source group plus a destination index, or for m=1 the unique unordered pair. Thus normalized test normals and actual V cannot coincide, since coincidence would force identical core traces. Norm bounds disjoint core and outer, all nonzero.

## 5. Exact integer and fractional optima
For two core candidates in different groups use the directed edge test of that unordered pair at the chosen destination index. For two in same group use any outgoing test. Thus no two cores cover. Two witnesses miss every core. For a mixed pair, the core in group b belongs to omitted tests from each incident edge (any test for outgoing, its own index for incoming). At least two different prototype classes incident; take one different from witness's own class. The core is omitted by that test and witness misses it strictly. Therefore K≥3 including repeated candidates. Choose one core in each of any three distinct groups. Each test omits points in at most two groups, so these cover all witnesses and all cores. Thus K=3.

Primal weight 1/(dm−1) on every core, zero witnesses, is feasible because every core target sees (d+1)m core candidates, every witness target sees exactly dm−1. The dual places equal weight 1/(dm−1) on every witness belonging to the Hamilton cycle D→0→1→...→d−1→D and zero elsewhere. Each core is omitted by exactly its m outgoing-cycle tests and one incoming-cycle test. Hence its weighted covered target count is exactly dm−1 and dual load 1. An outer candidate covers only one prototype, with at most two edge groups (therefore at most 2m weighted targets); 2m≤dm−1 for d≥3 and m≥1. Thus all dual columns feasible, and primal/dual objectives both (d+1)m/(dm−1). This proves exact W.

## 6. Independent rational controls and scope
The replay has rational simplex centers, exact rational nullspace Gaussian elimination, all affine and actual points, a separate integer-coordinate score classifier, all pair failures, primal and dual loads. It tests every d=3,...,10 and m=1,2,5,12: 32 banks, 5520 sites, 30448 base cross-prototype controls, 333036 affine strict comparisons, 2131848 true physical comparisons (55680 same-prototype, zero ties found), 1068684 candidate-pair failures, 5520 primal rows and 5520 dual columns. Data includes selected full small-bank coordinates and masks and all totals.

This is a dimension-dependent explicit family rather than a claim of sharpness in any finite dimension. The stronger monograph 3D G23 bank remains the general lower benchmark there. Unlike direct use of arbitrary high-dimensional incidence matrices, the construction uses exactly d-dimensional ordinary Euclidean sites and a quadratic local chain, with all site roles shared.
