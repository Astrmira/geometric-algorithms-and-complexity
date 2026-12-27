# Inherited arc orientations: two-chord sheet expansion forces Omega(L) common support for repeated nonzero cohomology

2026-12-27, NAV idea and C4 independently audited formalization. This strengthens the earlier reserve-winding support bound in the inherited orientation case only. The reserve gcd and exact lattice norm-scaling proofs remain distinct. It does not give an all-orientation or general solver lower bound.

## 1. Two independent chord permutations expand every balanced sheet set

Take the actual connected proper cubic base with n_0 material and n_0 row types. In its independent uniform L-sheet typed lift, fix a spanning tree of the base incidence graph and gauge its edge permutations to identity by relabeling fibers along the tree. Conditional on the tree permutations, the chord permutations remain independent uniform. Choose two fixed distinct chords (there are n_0+1). Let their sheet permutations be sigma and tau, with each edge traversed in some fixed base incidence direction.

Fix a=1/1000. With probability 1-o(1), for EVERY sheet subset U with L/8<=|U|<=7L/8, the total outgoing crossings of sigma and tau from U to its complement is at least a L. Indeed for one uniform permutation and |U|=s, exactly j outgoing crossings has probability

        binom(s,j) binom(L-s,j) / binom(L,s),

by counting which target positions of the uniform s-subset image lie outside U. If the total for the two is <aL, both separately have <=aL. Thus by independence the probability is bounded by

        [sum_{j<=aL} binom(s,j)binom(L-s,j)]² / binom(L,s)².

For j<=aL, each factor binom(s,j) or binom(L-s,j) is at most binom(L,j)<=exp(L H(j/L))<=exp(L H(a)) (natural binary entropy). The numerator is therefore <=(L+1)² exp(4L H(a)). Union over the binom(L,s) subsets and over balanced s, using binom(L,s)>=(L+1)^(-1)exp(L H(1/8)), gives

        poly(L) exp(L[4H(a)-H(1/8)])=o(1).

The exponent is strictly negative: H(.001)<=.001 ln(1000e)<.009, hence 4H(.001)<.036, whereas H(1/8)> (ln8)/8 >.18. All fixed constants explicit. This event can be intersected with the independent initial robust profile/rank/shortcycle and separate gap events of prior NAV, without requiring independence between them. We only ever use the original chord permutations, even after repair.

## 2. Repeated gain on inherited orientation: obstruction after actual repairs and row removal

Choose ANY cyclic orientation on each base row, inherit it on all actual copies. Let h_0 be any real homogeneous base kernel vector, h its repeat. Suppose h has exact gradient alignment on all physical row arcs outside a set Q of q whole physical rows, in the actual repaired lift. Equivalently any cochain b with YHh=Yb and support contained in those row arcs admits starts psi with Hh-J psi=b, so alignment exact on retained rows.

Translate to the actual raw bipartite incidence cochain: on base row oriented u→v→w→u, the fixed row→material gains are t_{r,u}=0, t_{r,v}=h_u,t_{r,w}=h_u+h_v. Since the row is homogeneous, their pair differences give exactly the three oriented material-arc gains. A retained copied row with exact arc alignment therefore has a row start potential such that every incident row→material potential difference equals its typed base gain. Keep these potentials on material vertices and retained row vertices. Subtract the repeat of a base potential integrated along the fixed spanning tree, so normalized tree gains are zero and each chord has a real fixed residual increment Delta_j. If the base cohomology is nonzero, some chord increment is nonzero (all base fundamental incidence cycles would otherwise vanish). This is equivalent to nonzero base material-arc cohomology by the row offsets. For any repaired typed lift with inherited orientation, repetition of a zero base cohomology gives zero lifted cohomology; conversely if lift cohomology zero, averaging potentials over fibers gives zero base cohomology.

Use the ORIGINAL tree sheet gauge throughout. Mark the sheet indices of every removed physical row and every endpoint of every executed same-type incidence transposition. Each switch affects exactly four physical endpoint labels, possibly sharing some sheet indices. If s_rep switches were used, the marked sheet set B has size

        b=|B|<=q+4s_rep.

For any unmarked sheet i, every base type's physical vertex with index i remains available; no tree incidence with index i was changed, and none of its row vertices is removed. The unchanged tree incidences identify all normalized potentials along that sheet, so they have one common real height theta_i. Assign arbitrary heights to marked sheets. For every ORIGINAL chord permutation (or its inverse according to fixed traversal), any edge whose two endpoint sheet indices are both unmarked is unchanged and its row retained; its required equation is exactly

        theta_{pi(i)} - theta_i = Delta_j.

Thus on the full ORIGINAL sheet permutation, at most 2b such equations can fail for each chord (each marked sheet excludes at most one incoming and one outgoing occurrence). This is deterministic and does not assume the repair leaves any chord cycle intact. All physical switches are precisely the rank-controlled typed swaps of NAV when used; no extra repair is performed in this argument. NAV supplies s_rep<=Kcap=floor(L^{1/4}) and verified rank/girth/connectivity.

Now either some strict height threshold gives a balanced sheet set U={i:theta_i>t} with L/8<=|U|<=7L/8, or there is one height of multiplicity >3L/4. In the first case, for any permutation, outgoing crossings U→Uc and incoming Uc→U have equal count (bijection). Every outgoing crosses from strictly larger height to smaller, so fails if Delta>=0; every incoming fails if Delta<=0. Regardless of the chord increment, at least its outgoing crossing count fails. Applying the original two-chord expansion event, the two fixed chords together have at least aL failed equations. But they can have at most 4b failures by the unmarked sheet argument.

In the second case, the major height class contains >3L/4 sheet labels: in sorted height levels the cumulative mass jumps from below L/8 to above 7L/8 (otherwise a balanced threshold exists), hence its tie class exceeds 3L/4. Choose any chord with Delta_j nonzero. At least L-2(L-|majority|)>L/2 edges of its permutation have BOTH sheet endpoints in that class, hence height difference zero and failed equation. Yet at most 2b failures possible. This contradicts b<aL/4 as well.

Thus if q+4s_rep<aL/4, a repeated h with nonzero base cohomology CANNOT be a gradient on all retained arcs. Any repeated h with a representative supported in such q rows must have zero lifted cohomology. This conclusion holds simultaneously for every inherited row orientation and actual repeated real h, since the only random event concerned every balanced sheet set.

## 3. Rank-light sparse-bank corollary and scope

Let K be actual repaired real kernel, repeated base K0 subset of dimension d_0, extra e=dim K-d_0. Choose s-supported actual arc representatives b_i of independent cohomology directions v_i=YHh_i, h_i in K. If e+1 independent such directions exist, a nonzero linear combination of their h_i lies in K0 by dimension, while combination of b_i touches at most (e+1)s actual rows and its quotient v remains nonzero by independence. Therefore if

        (e+1)s + 4Kcap < aL/4,

the rank of the entire s-supported captured bank is at most e, even with arbitrary real representative amplitudes. In accepted rank-light lifts with measured e<=1 this is a true Omega(L) inherited-frame support obstruction, much stronger than the earlier logL support threshold from disjoint windings. The reserve-gcd theorem still separately gives integer lattice saturation and q1/q2 scaling, not implied by this expansion proof.

The chosen orientation must be inherited from the base. Arbitrary per-fiber orientations would give different row-to-material gains on different sheets, so normalized chord increments need not be fixed; use C4's separate robust successor-component majority theorem for those orientations. This is only a mechanism-specific obstacle to quotient representatives in a fixed frame, not a lower bound on solving the native promise or ordinary SAT. No need for additional cycle changes, reserve selection, or raw rerun.
