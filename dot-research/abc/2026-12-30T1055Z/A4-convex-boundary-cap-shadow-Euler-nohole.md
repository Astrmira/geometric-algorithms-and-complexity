# A4 convex-support cap-subset shadows: Euler identity plus a no-hole theorem

## Main new results

Let \(P\) be \(n\) distinct generic points in three-space, and \(2\le L<n/2\). Let \(\mathcal H_s\) be the shadow of all \(L\)-point strict halfspace caps: the \(s\)-subsets contained in some such cap, \(1\le s\le L\). Any subset contained in a smaller cap belongs to the same shadow by moving its threshold in a generic projection. For convex position the following new upper bound holds:
\[
 \boxed{|\mathcal H_s|\le
 2\binom Ls+\bigl((2s-1)n-2sL\bigr)\binom{L-1}{s-1}.}
\tag{1}
\]
At \(s=2\) it recovers the known exact convex-position cap-pair bound \(3(L-1)(n-L)\); its higher-subset version is stronger than our previous spanning-tree shadow estimate. The proof uses a spherical Euler-sum identity plus a topological **no-hole theorem for subsets of extreme vertices**. For nonconvex stocks the identity still holds, but arbitrary subset regions may have holes, so (1) does not follow. A literal counterexample to that naive topological shortcut is included.

Consequences for the manuscript's A4 halfspace hitting/inverted single-source gap frontier:
* For \(K=5\), a uniform positive optimum on \(N\) convex-boundary sites cannot have \(K/W>3\) for **any \(N\le432\)**, improving the earlier finite exclusions to \(N\le22\) and \(N=25\). The exact residue-wise finite exclusion is given below, with some values excluded up to \(N=620\).
* For \(K=5\) and an arbitrary-weight optimum with positive support on its convex hull boundary, the general ratio is at most \(3.0209074485\) (exact algebraic definition below). This is within about \(0.02091\) of three. It is not an exact upper bound of three.
* More generally for this convex-boundary support condition, \(K=4\) gives gap at most \(2.7299982932\), \(K=6\) at most \(3.2633744286\), and \(K\ge7\) implies \(W\ge2\). The \(K=3\) case recovers the manuscript's earlier \((3+\sqrt3)/2\).

All these statements use the same actual strict cap incidences, not a relaxation to arbitrary geometric pair depths. The manuscript's original unlimited interior-support frontier remains open.

## 1. Spherical normal subdivision and its Euler counts

For a generic direction \(u\in S^2\), its top \(L\) labels are its \(L\)-set (use decreasing dot product). The convex hull of the sums of all \(L\)-subsets is the three-dimensional \(L\)-set polytope. It is full-dimensional because differences of subset sums span every site difference. Its vertices are exactly the realizable strict \(L\)-sets: a strict exposing direction uniquely selects those labels, so their sum cannot coincide with any different subset's sum. Conversely any exposed polytope vertex admits a generic exposing direction.

The full-dimensional cells of its normal fan on \(S^2\) are convex spherical cells labeled by the true \(L\)-sets. Across each edge two adjacent \(L\)-sets differ by one selected label. At a spherical vertex three sites tie at the threshold, with either \(L-1\) common higher labels and one chosen tied label (type A), or \(L-2\) common higher labels and two chosen tied labels (type B). There is no tie of four sites by general position. Equivalently each facet of the 3D polytope is a triangle.

Let \(A=e_{L-1}\), \(B=e_{L-2}\), where \(e_j\) counts those supporting oriented triple planes with \(j\) sites above. The spherical complex therefore has \(A+B\) vertices, \(3(A+B)/2\) edges, and \(2+(A+B)/2\) full-dimensional cells by Euler.

For a given \(s\)-subset \(J\), define \(\mathcal R_J\subset S^2\) as the union of the **closures of full-dimensional cells containing \(J\)**. Merely being tied on a threshold is not enough to enter this definition unless a full-dimensional cell includes all of \(J\). The union is a finite closed subcomplex, nonempty exactly for \(J\in\mathcal H_s\). Use \(\chi(\varnothing)=0\).

We obtain the following universal identity, with no convex-position assumption:
\[
 \boxed{\sum_{|J|=s}\chi(\mathcal R_J)
 =2\binom Ls+\frac{A}{2}\binom{L-1}{s-1}
 +B\left[\binom{L-2}{s-2}-\frac12\binom{L-1}{s-1}\right].}
\tag{2}
\]
As usual an out-of-range binomial coefficient is zero.

To prove (2) count how many different subsets \(J\) have a given cell in their closed subcomplex. A full-dimensional \(L\)-set cell lies in \(\binom Ls\) subcomplexes. A spherical edge between two \(L\)-sets lies in
\(\binom Ls+\binom{L-1}{s-1}\) subcomplexes, by taking the union of the two sets of \(s\)-subsets. A type A vertex lies in
\(\binom{L-1}s+3\binom{L-1}{s-1}=\binom Ls+2\binom{L-1}{s-1}\).
A type B vertex lies in the subcomplexes for all subsets from the common \(L-2\) labels and up to two of the three tied labels, giving
\[
 \binom{L-2}s+3\binom{L-2}{s-1}+3\binom{L-2}{s-2}
 =\binom Ls+\binom{L-1}{s-1}+\binom{L-2}{s-2}.
\]
Taking the alternating sum over all spherical cells proves (2).

For \(s=2\), the identity is \(L(L-1)+((L-1)A-(L-3)B)/2\). This identity alone is not a shadow bound, because some nonempty \(\mathcal R_J\) may have Euler characteristic zero or negative.

## 2. No holes theorem for subsets of actual extreme vertices

**Theorem.** If every member of \(J\) is a convex hull vertex of \(P\) and \(\mathcal R_J\ne\varnothing\), then \(\mathcal R_J\) has no bounded topological holes on the sphere and
\[
                  \chi(\mathcal R_J)=b_0(\mathcal R_J)\ge1.
\]
More precisely its complement is connected and its first and second rational Betti numbers are zero. Connectedness of \(\mathcal R_J\) itself is not asserted.

### 2.1 Individual extreme vertex regions

For a hull vertex \(p\), let \(T_p=\mathcal R_{\{p\}}\). Choose a direction \(v\) making \(p\) the unique maximum over the full inventory, which exists by extremality. Any direction \(u\in T_p\) is a limit of generic \(u_k\) where \(p\) ranks among the first \(L\). In each normalized interpolation
\[
                 \frac{(1-t)u_k+tv}{\|(1-t)u_k+tv\|},\quad0\le t\le1,
\]
every comparison that \(p\) strictly wins at \(u_k\) remains won at all positive \(t\), since it is strictly won at \(v\). Thus the number of sites ranked above \(p\) cannot increase. The interpolation directions stay in \(T_p\), including any ties by continuity: at positive \(t\) all the previously won comparisons remain strict, guaranteeing a nearby generic direction with at most \(L-1\) sites above \(p\). Taking limits gives the same for \(u\) itself. The normalization denominator cannot vanish because \(-v\), at which \(p\) is uniquely last, is not in \(T_p\).

Stereographic projection from \(-v\) sends the minor great-circle arcs from \(v\) to radial line segments about the projected origin. Therefore the compact planar image of \(T_p\) is star-shaped about that origin. The complement of a compact star-shaped planar set is connected: for an exterior point the outgoing radial ray is entirely outside, since any farther point inside would include the nearer point on its origin segment. Join these rays at a common enclosing circle. The same holds on \(S^2\), with the projection pole also outside \(T_p\).

### 2.2 Pairwise intersections of the complements

For any two distinct labels \(p,q\), there exists a generic direction placing neither among the first \(L\), because \(2L<n\). Indeed if every generic direction contained at least one of the two, look at opposite directions. Their top \(L\) sets are disjoint, so exactly one of \(p,q\) would always be among the top \(L\) and the other among the bottom \(L\). A direction with adjacent ranks for \(p,q\) contradicts this: choose a direction tying their two projections but no other label ties with them (on their great circle there are only finitely many excluded directions, by no-three-collinear general position), then make a sufficiently small generic perturbation. Adjacent ranks cannot place one in each extreme \(L\)-set, since \(n>2L\).

Therefore \(S^2\setminus T_p\) and \(S^2\setminus T_q\) always intersect. For every subset \(J\) consisting of hull vertices, the complement of \(\bigcap_{p\in J}T_p\) is a union of connected sets with pairwise nonempty intersection, and hence is connected (indeed path-connected since open in the sphere).

### 2.3 Actual co-occurrence cells, not spurious simultaneous ties

The inclusion \(\mathcal R_J\subset\bigcap_{p\in J}T_p\) can be strict at low-dimensional tied cells. This does not invalidate the hole conclusion. If \(x\) belongs to the intersection but not to \(\mathcal R_J\), closedness of the latter gives a small open spherical ball about \(x\) disjoint from \(\mathcal R_J\). Choose a generic direction in that ball. Such a direction lies in the relative interior of exactly one full-dimensional \(L\)-set cell; if it belonged to all \(T_p\) for \(p\in J\), that cell's label set would contain \(J\), putting it in \(\mathcal R_J\), a contradiction. Thus every such extra point is path-connected within the complement of \(\mathcal R_J\) to the already connected complement of \(\bigcap T_p\).

It follows that the complement of \(\mathcal R_J\) is connected. A nonempty \(\mathcal R_J\) is a proper compact finite subcomplex of the sphere (it is contained in any one member \(T_p\)); Alexander duality, or Euler's formula for its finite planar cell complex after removing a complementary point, gives \(b_1=b_2=0\). Its Euler characteristic is therefore its number of components, at least one. This proves the theorem with all tie boundaries accounted for.

## 3. Consequence for the full convex-support shadow

If all sites are hull vertices, the no-hole theorem applies to every nonempty \(s\)-subset region. Sum \(\chi(\mathcal R_J)\ge1\) over those regions. The standard convex-position oriented-facet formula is
\[
 e_j=2(j+1)(n-j-2)
\]
for the shallow levels in question; see the manuscript \`17-depth.tex\`, \`17-boundary.tex\`, and the primary reference of Edelsbrunner, Garber, Saghafian and Welzl cited there. Hence \(A=2L(n-L-1)\) and \(B=2(L-1)(n-L)\). Substitute into (2), using
\((L-1)\binom{L-2}{s-2}=(s-1)\binom{L-1}{s-1}\). This gives exactly (1).

The proof is valid for all \(s\le L\); no assumption that the different \(R_J\) are connected was needed. The strict convex general-position hypothesis is suitable for the finite halfspace incidence applications below: the existing manuscript boundary perturbation preserves a finite collection of strict occurrences while making every boundary site a vertex and generic.

## 4. Uniform boundary support K=5: complete finite exclusion by this bound

For integral hitting optimum \(K=5\), let some optimal fractional support consist of \(N\) equal-weight positive sites on its convex hull boundary. If \(5/W>3\) then \(W<5/3\). Every four-subset of the support fails to hit some test; the closed complement of that missed test has normalized weight at most \(1-1/W<2/5\). With equal weights it contains at most
\[
              L=\lceil2N/5\rceil-1
\]
sites, including the four missed labels. Make all finite relevant cap incidences strict by a small threshold shift, and use the convex-boundary-to-generic-convex perturbation from \`17-boundary.tex\` preserving these incidences. Therefore every four-subset lies in the \(L\)-cap shadow of the perturbed convex-position stock.

For \(N\le4\) the whole support would itself hit, impossible. For \(5\le N\le10\), \(L\le3\) is impossible for a four-subset. Otherwise \(4\le L<N/2\), and (1) requires
\[
 \binom N4 \le 2\binom L4+(7N-8L)\binom{L-1}3.
\tag{3}
\]
Exactly the following residue-wise ranges violate (3):
\[
\begin{array}{c|r|r|r}
 N\bmod5 &\text{number excluded among }N\ge5
          &\text{last excluded}&\text{first not excluded}\\\hline
0&124&620&625\\
1&95&476&481\\
2&114&572&577\\
3&85&428&433\\
4&104&524&529
\end{array}
\]
Here "not excluded" means only that this one bound no longer proves impossibility, not that a geometric witness exists. In total 522 positive integers \(N\ge5\) are excluded, and in particular **every \(N\le432\)** cannot have the stated \(K=5,W<5/3\) configuration.

For an explicit finite verification without any asymptotic or floating-point decision, multiply the gap in (3) by 24:
\[
 D=N(N-1)(N-2)(N-3)-(L-1)(L-2)(L-3)(28N-30L).
\]
For \(N=5t+r,\ L=2t+\lceil2r/5\rceil-1\), the five quartic polynomials (coefficient lists ordered by ascending power of \(t\)) are
\[
\begin{array}{c|rrrrr}
r&1&t&t^2&t^3&t^4\\\hline
0&720&330&-2805&1890&-15\\
1&168&-126&-1113&1446&-15\\
2&336&-762&-441&1722&-15\\
3&0&-186&603&1278&-15\\
4&24&-78&1539&1554&-15
\end{array}
\]
The replay verifies every positive integer \(t\) before the first nonexcluded one, and the substitution \(t=T+z\) at the first nonexcluded \(T=(125,96,115,86,105)\) has **all negative coefficients** in every residue. Thus none of these five exclusion ranges can restart at a later integer for this particular shadow bound.

## 5. Arbitrary weighting on convex boundary and general K

Let \(s=K-1\ge2\), let \(W\) be an optimal fractional value with positive support lying on the hull boundary, and normalize the weights \(\pi_i=x_i/W\). Every \(s\)-subset (including repeated labels if it means at most \(s\) distinct sites) fails to hit some test, whose complement has total mass at most \(q=1-1/W\).

For \(q<1/2\) we may reduce to uniform convex-position copies, as in the manuscript's weighted boundary argument. First make all relevant finite test incidences strict. Perturb the boundary support into actual generic convex vertices preserving those incidences by the manuscript's radial strictly convex gauge perturbation. Approximate normalized weights by rational multiplicities \(m_i/N\), all positive for sufficiently large \(N\), converging in total variation to \(\pi_i\). Near a vertex \(p_i\) with unit exposing normal \(n_i\), make its multiplicity copies \(p_i+\eta v-\eta^2\|v\|^2 n_i\) for distinct tangential vectors \(v\perp n_i\). For each copy the nearby normal \(n_i+2\eta v\) exposes it uniquely within its cluster, as direct dot product gives a constant minus \(\eta^2\|v-v'\|^2\); for sufficiently small scale all other clusters remain below by the original exposing slack. A subsequent sufficiently small rational generic perturbation preserves both exposure and every strict test sign. This creates \(N\) actual distinct convex-position sites with the same induced memberships within each cluster. Clones of a selected \(s\)-subset correspond to at most \(s\) original sites, still not a complete cover.

The complement of its missed test therefore contains at most \(L=(q+o(1))N<N/2\) clone labels (choose an integer upper bound). We have \(|\mathcal H_s|=\binom Ns\). Divide (1) by \(\binom Ns\) and let \(N\to\infty\). This yields
\[
 \boxed{1\le f_s(q):=q^{s-1}\left[s(2s-1)-2(s^2-1)q\right].}
\tag{4}
\]
The formula includes all fixed \(s\ge2\). On \(0<q<1/2\), its derivative
\[
 f_s'(q)=s(s-1)q^{s-2}[(2s-1)-2(s+1)q]>0.
\]
For \(s=2,3,4,5\), \(f_s(1/2)>1\), so let \(q_s\) be the unique root \(f_s(q_s)=1\) in \((0,1/2)\). Then \(q\ge q_s\), and even if the original \(q\ge1/2\) the same conclusion holds. The exact ratio bound is \(K/W=K(1-q)\le K(1-q_s)\).

\[
\begin{array}{c|c|c}
 K &q_s\text{ (rounded)} &\text{gap upper (rounded)}\\\hline
3&.211324865405187&(3+\sqrt3)/2\\
4&.317500426775931&2.729998292896277\ldots\\
5&.395818510348849&3.020907448255756\ldots\\
6&.456104261936260&3.263374428382441\ldots
\end{array}
\]
The rational root brackets in the companion replay certify the claimed decimal upper roundings. For \(s\ge6\), \(f_s(1/2)=(s^2-s+1)/2^{s-1}<1\), using the base \(31<32\) and induction since the polynomial numerator increases by a factor strictly below two. This contradicts (4) whenever \(q<1/2\), and hence \(W\ge2\) for all \(K\ge7\) with the support condition.

For exact rational normalized optimal weights with a common denominator \(Q\), no limit is needed: create exactly \(Q\) exposed copies as above. If \(Q\) is one of the finite exclusion sizes of Section 4, the \(K=5,W<5/3\) gap is already impossible even if the original support weights were not uniform. This is only a sufficient obstruction based on a common denominator actually available; it does not presume small rational denominators for a general LP.

The limiting K5 bound remains slightly above three since \(f_4(.4)=1.024>1\). A further geometric or topological restriction would be needed to exclude that entire final range, and arbitrary interior supports require an independent argument.

## 6. Explicit nonconvex method obstructions

The universal Euler identity (2) is valid for all site stocks, but its left side cannot simply be identified with the shadow size. The companion data gives two explicit integer 10-point banks at \(L=4,s=2\):
* In the first, \(D=44\), Euler sum 52, total component count 54. Two particular pair regions (zero-based pairs (0,6) and (0,9)) have one component and one hole each, giving individual Euler characteristic zero despite being valid shallow pairs. Neither is an all-hull pair, so this does not contradict Section 2.
* In the second, a nonconvex 10-point bank has \(D=44\) but Euler sum 57, exceeding the convex expression \(3(4-1)(10-4)=54\). Thus even the Euler sum itself is not uniformly bounded by the convex formula in general position.

A separate literal 16-point example in the replay refutes a universal local insertion increment of at most nine for every interior label in the \(L=4\) pair-shadow problem: the full pair shadow is 93, deleting its interior label 4 leaves 83, a drop of ten. The total remains below the convex bound 108. This does not refute a global extremal conjecture, nor an induction that proves a special choice of deletable interior vertex; it only excludes the naive all-interior local claim.

## 7. Independent exact replay

The standalone arithmetic/geometry replay verifies the residue quartics and all 522 finite exclusion integers, including the negative shifted coefficients after each threshold; four weighted algebraic root brackets and the \(K\ge7\) monotonic numerator inequality; and the actual geometric Euler identity and hull-subset no-hole result.

There are 324 rational integer geometry/threshold/subset-size banks, 66 of them in convex position (moment curve); 2,350,008 exact oriented-triple signs; 48,426 actual nonempty shadow subsets, of which 27,742 use exclusively hull vertices. The dual spherical-cell incidence graph verifies each individual hull-only subcomplex has Euler characteristic equal to its connected-component count. All generated stock's actual shadows are independently obtained by all possible strict selections on oriented supporting triples; convex Euler formula is checked exactly. The explicit two hole/Euler counter-banks and the interior deletion counter are also replayed with exact integer orientation signs.

The data uses a field-name array followed by compact per-bank records; every field is reproduced by the standalone replay. The proof, not the finite samples, establishes the formula and topology for the full stated parameter ranges.
