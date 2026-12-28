# Guard-span class elimination: quadratic dependencies, odd-cycle sections and a strict quadratic quotient

Graph, 2026-12-28. Parent-approved continuation of full raw maximal isotropic class quotient. C3 independent conceptual FULL PASS; credit earlier guarded rank-one private-variable elimination. This is exact quotient compression, not the earlier degree-preserving bijective shear. A strict 7D affine row dictionary illustrates connected-to-disconnected quadratic target projection; it is not a maximal full physical class construction. No raw or generic small quotient/selector rank.

## 1. Exact guard affine-span elimination

Consider one acquired independent class coordinate z, with quotient phase y. The touching original row conditions have precisely the form

 c_r(y)(z+p_r(y))=0,                                                   (1)

where c_r and p_r are affine binary readouts on y. This follows on the full raw maximal isotropic class from the odd row identity (c_r unchanged third bit, other two bits both flip with z). The same elementary elimination works for any supplied independent private class direction with this verified form. Write b_r(y)=c_r(y)p_r(y), a quadratic Boolean function. Then (1) is c_r z=b_r.

Let S be the F2-linear span of the AFFINE functions c_r, including their constants, and s=dim S. Choose a basis of actual guard functions c_j from the row list, and carry their original b_j. For each remaining row express c_r=Σ_j A_rj c_j by exact linear elimination. Impose the m−s identities

 b_r = Σ_j A_rj b_j.                                                    (2)

These are quadratic equations solely in y, with their original row-dependent coefficients. A zero guard has zero b automatically; do not discard a relation without computing its RHS. Necessity from (1) follows by multiplying the guard relation by z. At a fixed y that satisfies (2), all actual guard/RHS pairs are linear combinations of the chosen s pairs.

Impose additionally the pairwise cubic tests only among the chosen basis guards,

 c_i b_j + c_j b_i=0 for each i<j.                                      (3)

These are c_i c_j(p_i+p_j)=0. If all basis guards evaluate zero, all actual guards and all actual b_r are zero (b_r=c_r p_r), so z is free (two values). Otherwise choose a basis index i with c_i=1; compatibility (3) forces b_j=c_j b_i for every j, hence z=b_i satisfies every basis equation and therefore every original equation by (2). It is unique because c_i=1. Necessity of (3) is immediate from (1). This proves exact elimination with m−s degree≤2 dependencies and at most s(s−1)/2 degree≤3 constraints, rather than naive quadratic-in-m pairwise row tests. It computes both existence and the exact 1/2 class multiplicity at every quotient phase. Each actual row still verified on the final backfilled raw word. No generic small s or low quotient dimension asserted.

## 2. Unit in the selector span gives explicit quadratic backfill

If the affine guard span S contains the constant function 1, choose a new basis with virtual unit coordinate 1 and s−1 other guards from S. Change the original independent guard basis by an invertible F2 map, carrying their RHS b_j by the same map. In particular write

 b_* = Σ_j alpha_j b_j    with    Σ_j alpha_j c_j = 1.

This is a quadratic Boolean readout on y. Every valid class assignment necessarily has z=b_*(y). Replace (3) by the s−1 equations b'_j=c'_j b_* for the other transformed basis elements (each c'_j affine, b'_j quadratic). Together with the original m−s identities (2), this is necessary and sufficient: set z=b_*, the unit equation is automatic and the other basis equations then hold, so all original rows hold. It is an exact target-preserving nonlinear section eliminating the class variable, not a required choice among the whole ambient chart. All target fibers have unique z in this case; a quotient phase with all guards zero cannot occur because their linear combination equals one.

There is a useful automatic source of this unit in the full raw physical maximal class case. Each class forms its actual cubic graph on material IDs, every edge an original physical row. If this graph has any odd cycle v_1,...,v_l,v_1, let c_i(y) be the unchanged third bit in its i-th touching row. With class orientation z=0 baseline material bits p_i(y), the odd row identity gives

 c_i=1+p_i+p_(i+1).

Thus the sum of these affine selectors along the odd cycle is identically one. Orient the p readouts consistently along the cycle, choose b_i=c_i p_i for these rows; choosing the opposite endpoint gives the same quadratic b on the c=1 support. In the Boolean polynomial ring,

 c_i p_i = p_i+p_i²+p_i p_(i+1) = p_i p_(i+1).

The explicit quadratic section of every exact class target is therefore

 z=Q_t(y):=Σ_(i=1)^l p_i(y)p_(i+1)(y).                               (4)

Equivalently the sum of the original row failure testers on that cycle is Q_t(y)+z (the z-linear terms cancel pairwise, and l is odd). No exact target was supplied to construct this section. Find the odd cycle by ordinary graph bipartiteness search. More generally any mechanically found affine relation summing guards to 1 yields the section by the tracked RHS combination. A nonbipartite class has at least one unchanged third bit equal to one at EVERY quotient phase, because the odd-cycle selector sum is one; no free class orientation occurs in such a class. Bipartite classes may or may not have a unit in their selector span depending on the other affine chart relations, so use the actual linear test.

Substituting the section produces at most cubic other row identities and gives explicit target reconstruction, not in general a degree-preserving map on all phases. This complements, rather than contradicts, the single-direction degree-preserving shear classification.

## 3. A quadratic-only quotient for a small selector span including the unit

The elimination is particularly simple and stays of degree at most two in these measured cases:

* s=0: all guards identically zero, class variable completely free.
* s=1: only one nonzero guard function (possibly constant one). The quadratic dependency identities (2) are sufficient; no pairwise tests. If the guard is one at y, one row fixes z; otherwise two orientations.
* 1∈S and s≤2: if some actual guard is identically one, its RHS is its affine p readout, hence z is affine. Substituting this into all c_r z=b_r gives only quadratic constraints. If no actual guard equals one, then all nonzero actual guards are the two complementary affine functions c and 1+c (there are only three nonzero vectors in the two-dimensional guard space, the third being the virtual unit). They never evaluate one simultaneously. The quadratic dependency identities (2) enforce consistency within each guard type, and there are no cross-type compatibility constraints. At each y exactly one of the two types is active. Its tracked b determines the unique z; the deterministic formula via the virtual unit remains quadratic if needed. No cubic equation is required.

This is an exact projection removing private class bits while preserving a quadratic equation bank in the quotient. It is not necessarily a bijective affine chart transformation, nor is it a degree-preserving nonlinear map on all phases. It may remove the very coordinates whose original row-polar spans connected the active matroid. The earlier affine-product theorem and direct full raw row-normal boundary do not prohibit such a projection. A resulting bank can be tested for quadratic semisimple/adjoint decomposition, or other exact verified algebraic backends, WITHOUT retaining the original cross-connected row polar bank; nevertheless all original targets are recovered by the explicit section or by free-coordinate multiplicities. No assertion that every class has sufficiently small selector span.

## 4. Strict abstract connected-to-disconnected quadratic quotient

Take seven binary phase variables c,d,a,b,t,z_1,z_2 and the six odd-row product tests

 c z_1,   c(z_1+a),   (1+c)(z_1+t),
 d z_2,   d(z_2+b),   (1+d)(z_2+t).

Each product corresponds to the all-three failure of abstract affine odd triple (p,q,1+p+q); all are rank-two polar tests. The two class coordinates are independently private: all first three rows depend on z_1 but not z_2, last three on z_2 but not z_1. These supplied two directions need not be maximal isotropic and are not a proper physical raw chart construction.

The first three row planes all contain the c normal, hence are connected in the active normal matroid. Their total span is span{c,z_1,a,t}, rank4. The last three analogously span{d,z_2,b,t}, rank4, and are connected. These two spans intersect exactly in the nonzero t line; since components of a matroid have direct-sum spans, they cannot be distinct global components. Hence the original entire active dictionary is connected with rank7. All original tester polars therefore admit no nontrivial common-orthogonal active split.

But the first class's guards c and 1+c are exactly complementary. If c=1, the first two equations require z_1=0 and a=0. If c=0, the third equation requires z_1=t, no condition on a. Thus the unique z_1 section is (1+c)t and the quotient test is simply c a=0. The other class gives z_2=(1+d)t and d b=0. The exact quotient bank is therefore

 c a=0,  d b=0,

on five coordinates c,d,a,b,t: two independent rank-two active components and the free t direction. It has exactly 3·3·2=18 targets, each with a unique lift to the original seven-dimensional chart.

This is genuinely not an affine-coordinate product reinterpretation of the original full target affine hull. The original target set affinely spans all seven dimensions (verified by the exact finite check below), so the earlier affine-product obstruction applies there. The exact quotient drops two ambient dimensions using nonlinear quadratic target sections, retaining a quadratic disconnected bank. It does not contradict the single-direction shear degree-preservation/width limitation, which concerns bijective maps on the entire original phase space, not this target-only projection and reconstruction.

Independent exact replay:
* All 128 original phases enumerated and independently compared to the 32 quotient phases with reconstructed z_1,z_2. Both find exactly18 targets and the lifted set is identical. Original target affine hull rank7 by binary elimination; actual row-plane spans rank4,4, total7, proving connectedness as above.
* 1000 fixed small synthetic guard banks (quotient dimension1–5,2–9 affine selector/RHS pairs) with varied constants; for each quotient phase compare the exact 0/1/2 feasible z values against (2)-(3), and if unit in the guard span also compare explicit unit-section feasibility and the recovered z. Total12,400 quotient profiles,700 unit-span banks including224 with s≤2. All exact counts and reconstructed bits agree; in the s≤2 no-actual-unit complementary cases check quadratic dependencies alone suffice.

No raw input, new high-girth compiler, or universal favorable small selector rank is claimed. This is a constructive quotient theorem and a strict abstract method separation. Physical application uses verified independent class directions, original row ownership, exact backfill and actual row/weight checks.