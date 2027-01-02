# Actual plane pair projections and exact generic macro composition

## 1. Every compatible pair extends on the actual plane

Consider actual strict stages a,c,d summing to zero, with arbitrary nonnegative role weights. By cyclic symmetry take compatible role0 and role1 chains. Write x for the first root of role0, p for its last root, q for the first root of role1, y for its last root. Then c(p)<=c(q); in particular c(x)<=c(p)<=c(q)<=c(y).

A role2 singleton x is compatible iff d(y)<=d(x), and singleton y is compatible iff a(y)<=a(x). At least one of these holds: otherwise all three stage values would increase strictly from x to y (using c(x)<=c(y) and strict rank uniqueness), impossible for zero-sum scores. They may both hold.

For singleton x, the cut intervals are a=a(x), c in [c(p),c(q)], d in [d(y),d(x)]. The upper cut sum is c(q)-c(x)>=0, and the lower is T_l=a(x)+c(p)+d(y). Thus this choice has an actual plane cut iff it is compatible and T_l<=0.

For singleton y, the cut intervals are a in [a(y),a(x)], c in [c(p),c(q)], d=d(y). The lower sum is c(p)-c(y)<=0, and the upper is T_u=a(x)+c(q)+d(y). This choice has a plane cut iff it is compatible and T_u>=0.

We always have T_l<=T_u. If x is not compatible, then d(y)>d(x), y is compatible, and T_u>c(q)-c(x)>=0. If y is not compatible, then a(y)>a(x), x is compatible, and T_l<c(p)-c(y)<=0. If both are compatible, at least one of T_l<=0 or T_u>=0 must hold. Therefore in every case a compatible third singleton exists with the closed global cut box crossing or touching the actual zero-sum plane.

The argument does not involve weights. A singleton may have zero weight; the role-pair capacities are preserved in the projection of the CLOSED anchored-box body D_plane, including its boundary. Conversely any two coordinates of a point of D_plane are supplied by compatible role chains (empty chains at zero extent can be filled at the other chain's endpoint). Thus

   projection_{r,r+1} D_plane = D_pair(r,r+1)

for EVERY actual stock and arbitrary nonnegative real weights. A lone role chain extends first by an adjacent singleton at its endpoint, then by the above plane pair extension; hence all unrestricted individual role axis maxima are also attained in D_plane.

For unit weights every face of the positive integer full body with one coordinate equal to one is already in the plane body. In particular an off-plane-only unit degree must have all three coordinates >=2. This is independent of the motif-localization argument, which additionally identifies its witnesses.

## 2. Strict mixed-plane condition for macro centers

Take an arbitrary finite actual macro stock of distinct centers, strict stage ranks. A proper mixed compatible macro triple means that its three nonempty selected role chains together visit more than one center. Its cut box has the lower and upper score sums L,U of the endpoint theorem; plane admissibility is L<=0<=U.

Suppose the macro contains no positive cyclic motif (normalized stage orders 012,120,201 on any three centers). Then every proper mixed compatible macro triple has STRICT L<0<U.

Indeed the motif theorem already implies L<=0<=U. If U=0, repeating the endpoint comparison for the three starts yields the same cyclic score inequalities, now weak in both directions where equality is possible. If all three starts are distinct, strict stage ranks make the inequalities strict, producing the forbidden positive motif. If any two starts coincide, the zero-sum equality U=0 forces the third to coincide: for example x0=x1 implies U=d(x2)-d(x0)=0, hence x2=x0; other pairs are cyclically analogous. But all role chains starting at the same center, together with compatibility, force all three chains to be its singleton. Any actual macro edge after that start would strictly increase the shared last score above the next chain's same-center first score. This contradicts proper mixedness. Thus U cannot be zero. The same argument for the ends gives L<0. Here all three ends equal likewise force singleton chains.

A second sufficient strict-margin hypothesis, even when motifs occur, is generic nonvanishing of every sum s_0(x)+s_1(y)+s_2(z) with three distinct macro centers. If two centers coincide, a sum at zero implies all three coincide by strict stages and root zero-sum. Therefore every proper mixed macro triple has L and U nonzero, and is plane admissible iff L<0<U. This hypothesis is valid after arbitrarily small generic perturbations of actual centers within their strict rank orders; its use must retain the actual sign pattern, not substitute a metric-independent guess.

## 3. Exact plane body of sufficiently separated clusters

Replace each macro center v by a nonempty finite actual cluster P_v, with all root stage scores sufficiently close to the center's scores and all combined stage ranks strict. Let K_v denote that child's CLOSED actual plane body (not unrestricted triple body). Its projections onto two adjacent role coordinates equal its unrestricted pair bodies by Section 1; one-coordinate maxima are its unrestricted role maxima. These equalities are proved, not assumptions about the plane-count conjecture.

Suppose either the macro is motif-free or the generic nonvanishing condition above holds. For every proper mixed compatible macro triple with L<0<U, form the Minkowski sum over visited centers of projections of K_v onto precisely the roles used at that center, embedded with the other coordinates zero. Own child bodies are also included. Let H be the union of all such mixed Minkowski sets and own child bodies.

**Exact composition theorem.** With sufficiently small clusters under the stated strict margins, the actual global plane body equals H.

No child is assumed to satisfy any volume lower bound. This is structural equality of degree bodies.

First note any macro center visited in all three roles forces the entire triple to be the three singleton chains at that center. For each role containing v and following role containing v, compatibility forces the shared last and first macro scores to equal the score of v (one is >= and the other <=), so v is last of the former and first of the latter. If all three contain it, each chain both begins and ends there. Thus every proper mixed pattern uses at most two roles at each center.

### Inclusion of H in the global plane body

For each center's projected contribution choose actual local compatible pair chains, or a single chain, realizing or dominating its requested coordinates. Section 1 ensures any projected pair is legitimate. If one requested width is zero, use an appropriate singleton at the other chain's endpoint; if both zero, use the same arbitrary root. This fills all designated nonempty visits without breaking local compatibility and cannot reduce the requested width.

Concatenate chains within each role in the macro visit order. Small fluctuations of root scores preserve all strict inter-center rank orders. At cuts between two different centers, the macro's strict gap persists. At a cut common to two visits of the same center, local pair compatibility ensures exact endpoint compatibility even when the macro bounds coincide. The resulting actual triple is compatible.

Its three lower cut endpoint scores and three upper endpoint scores each differ from the corresponding macro sum by at most three times the maximum stage-score perturbation. Since only finitely many proper mixed patterns exist and the ones used have strict L<0<U, choose the perturbation uniformly smaller than their positive margins and the inter-center rank gaps. Then each resulting cut interval still crosses the actual zero-sum plane. The global plane body contains the corresponding Minkowski point and its down-closure. Every own child plane body also remains feasible at its original actual cuts when other children are added. This gives H subset.

### Reverse inclusion

Take any compatible actual plane witness. Contract each role's consecutive local chain blocks to distinct macro centers. Each center is visited only once in that role (stage rank blocks are consecutive), so this gives valid compatible macro chains. If all visits are to one center, the witness belongs to its child plane body: the original cut still lies on the actual plane when restricting to that child.

Otherwise it is a proper mixed compatible macro pattern. The actual lower and upper cut sums differ from its macro L,U by at most three times the perturbation. By the strict-margin hypotheses no proper mixed pattern has a zero endpoint. Choose the perturbation uniformly smaller also than the absolute nonzero endpoint values of all proper mixed patterns. Since the actual cut interval contains zero, the macro must have L<0<U. At any child used in two roles, extraction of its local blocks gives compatible chains (they meet at the shared rank cut, with the common child last/first at that boundary). Its role widths therefore lie in that child's actual plane projection, by Section 1, regardless of whether these particular local chains used an actual plane cut. Single-role contributions likewise lie in the child's axis projection. Their sums lie in the corresponding mixed Minkowski set. This proves the reverse inclusion for positive witnesses. Any zero widths or empty local chains can be handled by singleton extension and down-closure as above, so the closed box bodies agree in full.

## 4. Consequences for recursive gluing

For a motif-free actual macro, EVERY proper compatible pattern is included in the exact plane composition, with no additional sign restriction. Therefore any previously established full-downset packing inequality for that macro pattern set immediately applies to arbitrary child plane bodies. This is a useful transfer mechanism for arbitrary motif-free prime shapes, not a restatement of plane-count conjecture.

For a generic macro containing motifs, only its patterns with strict zero-sum crossing are included, and the exact composition depends on its actual median/mixed score signs. The preceding positive cyclic three-center slab theorem proves the volume sum lower bound for both strict signs, with arbitrary child downsets. Thus inductive recursive gluing along positive cyclic ternary motifs is also available. Degenerate median-sum clusters without strict margins are not covered by the generic theorem.

Combining these composition rules with any independently established macro packing theorem gives preservation of the plane-count inequality up a corresponding hierarchy (provided the leaves satisfy it). We do not assume all arbitrary large macro primes obey the packing inequality.

## 5. Controls

The companion checker independently enumerates unit/weighted compatible pair bodies and exact plane projections for random actual stocks (including zero widths). It also uses actual small-child clusters replacing explicit motif-free and generic motif-containing macro centers; it computes the allowed mixed patterns directly from macro chain cut sums, forms the exact Minkowski union of child plane projections, and compares the entire positive degree body to exhaustive actual plane-cut enumeration. Strict mixed-margin hypotheses are checked before constructing clusters. These controls exercise both inclusion directions; the mathematical proof handles arbitrary real widths and closed boundaries.
