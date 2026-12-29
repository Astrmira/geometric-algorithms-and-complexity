# A4 — Genuine equal-radius S² fixed-K=3 gap lower 9/5

**Theorem.** For every integer \(m\ge1\), there is a strictly comparison-tie-free set of distinct rational unit points in \(\mathbb R^3\), source at zero, with
\[
 K=3,\qquad W=\frac{5m-1}{3m-1}.
\]
It has at most \(2m^2+9m+6\) non-source sites and each rational coordinate has \(O(\log(2m))\) bits. Thus on the true shared-site, same-radius \(S^2\), the fixed-\(K=3\) worst ratio is at least \(9/5\). Combined with the independent radial-boundary theorem it now lies in \([9/5,2]\). Matching exact primal and dual certificates are given below. The construction does not use separate target roles or radial freedom: all target witnesses and guards below are genuine candidates and targets simultaneously.

The planar starting idea is the arc-plus-far-cluster two-point strong-net lower bound of Ashok–Azmi–Govindarajan, Lemma 17 in *Small Strong Epsilon Nets* (arXiv:1208.2785). We explicitly implement a parabola version and then solve the nontrivial shared-role obstruction with four spherical angular groups and four actual guard vertices. In particular merely transferring independent planar halfspaces would not suffice.

## 1. Planar support and exact small-miss halfplane inventory

Let \(n=3m\), \(\Delta=1/(100n)\), \(\mu=\Delta^2/4\), \(\eta=1/100\). Set
\[
 S_i=(t_i,t_i^2),\quad t_i=i\Delta,\quad 1\le i\le n,
 \qquad T=(0,-1000).
\]
These will give the small, weighted support points after lift. A planar test corresponds to an affine score \(L(x,y)=a x+b y+c\), and it covers a planar support label iff \(L>0\). We include the following finite inventory; the named directional group is the cardinal direction of its \((a,b)\) normal, up to a small tilt.

1. **Up, tangents.** For each \(i\), \(L_i=y-2t_i x+t_i^2-\mu\). On the \(S\)-points this is \((t_j-t_i)^2-\mu\), hence misses exactly \(S_i\) and covers all other \(S_j\). It misses \(T\).
2. **Left, prefixes.** Let \(\ell_i=-t_i-\eta t_i^2\), strictly decreasing. For each \(k=m,\ldots,n-1\), take \(L=-x-\eta y-(\ell_k+\ell_{k+1})/2\). It covers exactly the first \(k\) points of \(S\), and covers \(T\).
3. **Right, suffixes.** Let \(r_i=t_i-\eta t_i^2\), strictly increasing. For each \(\ell=1,\ldots,n-m\) take \(L=x-\eta y-(r_\ell+r_{\ell+1})/2\). It covers exactly \(S_{\ell+1},\ldots,S_n\), at least \(m\) points, and covers \(T\).
4. **Down, middle chords.** For each \(i<j\) with \(j-i-1\ge m\), put \(L=(t_i+t_j)x-y-t_it_j-\mu\). On \(S\) this is \((x-t_i)(t_j-x)-\mu\); it covers exactly the strictly intermediate \(S\)-indices, and covers \(T\). Endpoints are strictly missed.
5. **Right, T-only missed.** Add \(L=x+\eta y+1/50\), covering every \(S_i\) and missing \(T\).

All comparisons on these planar support labels have an absolute score of at least \(\mu\). For tangents/chords the product gaps are at least \(\Delta^2\) at every relevant nonendpoint separated grid index. For prefixes/suffixes the derivative magnitude of the score along the parabola is at least \(0.99\) on \(0<t\le0.01\), hence the half-step margin is at least \(0.495\Delta>\mu\). At \(T\) all scores have absolute value greater than 9; the last score is positive by at least \(1/50\) on \(S\). Each normal has Euclidean length in \([1,2]\), secondary cardinal component of magnitude at most \(2/100\), and \(|c|<1\).

**Every pair of small support labels has a common missed test.** For \(T,S_i\), take its tangent. For distinct \(S_i,S_j\) with \(i<j\), the three index intervals strictly left of \(i\), strictly between \(i,j\), strictly right of \(j\) contain \(n-2=3m-2\) labels in total, so at least one has at least \(m\). The corresponding included prefix, chord or suffix covers that interval and \(T\), but misses \(S_i,S_j\).

**Every small label is missed in at least two different directional groups.** \(T\) is missed by an up tangent and the additional T-only right-group test. Each \(S_i\) is missed by its up tangent and at least one side test: the prefix covering the first \(m\) labels misses \(i>m\), while the suffix covering the last \(m\) labels misses \(i\le m\). Also \(T\) is covered by every test *except* the up tangents and the extra right test.

## 2. Actual rational points on the unit two-sphere, preserving all test signs

For any rational planar vector \(p=(x,y)\) put
\[
 \varepsilon=\mu/10^8,\qquad
 U(p)=\frac{(2\varepsilon x,2\varepsilon y,1-\varepsilon^2\|p\|^2)}
                 {1+\varepsilon^2\|p\|^2}.
\]
These are distinct rational unit vectors close to the north pole. They form all the small support sites. Every planar support norm is at most 1000.

For a test \(L=a x+b y+c\) of the inventory, let \(D_L=\sqrt{a^2+b^2}\), \(e=(a,b)/D_L\), \(h_0=\sqrt3/2\), and construct the ideal *real* unit witness
\[
 z=\tfrac12+2\varepsilon h_0 c/D_L,\quad h_z=\sqrt{1-z^2},\quad w=(h_z e,z).
\]
Since \(1\le D_L\le2\), \(|c|<1\), we have \(|z-1/2|\le2\varepsilon\), \(z\in(0.48,0.52)\), \(|h_z-h_0|\le2\varepsilon\). Direct expansion gives
\[
\begin{aligned}
 (1+\varepsilon^2\|p\|^2)\,(w\cdot U(p)-1/2)
  ={}&\frac{2\varepsilon h_0}{D_L}L(p)
       +2\varepsilon(h_z-h_0)e\cdot p\\
     &-(z+1/2)\varepsilon^2\|p\|^2 .
\end{aligned}
\]
For every small point, the main term has absolute value at least \(0.8\varepsilon\mu\), and the error is less than \(3\cdot10^6\varepsilon^2=0.03\varepsilon\mu\), using norm bound 1000. The denominator is less than two. Hence the sign of \(w\cdot U(p)-1/2\) is exactly the planar score sign, with absolute margin \(>\varepsilon\mu/4\).

Here is an explicit rationalization (so the theorem does not rely on arbitrary real inputs or hidden infinitesimals). For nonnegative rational \(R\) and positive integer \(\kappa\), define
\[
 {\rm sr}_\kappa(R)=
  \frac{\lfloor\sqrt{\lfloor\kappa^2R\rfloor}\rfloor}{\kappa},
 \qquad 0\le\sqrt R-{\rm sr}_\kappa(R)<1/\kappa .
\]
Use \(\kappa=\lfloor10^5/(\varepsilon\mu)\rfloor+1\), and put
\[
 \hat h={\rm sr}_\kappa(3/4),\quad
 \hat D={\rm sr}_\kappa(a^2+b^2),\quad
 \hat z=\tfrac12+2\varepsilon \hat h c/\hat D,\quad
 \hat \tau={\rm sr}_\kappa((1-\hat z)/(1+\hat z)).
\]
Then use the exact rational unit vector
\[
 \hat t=\hat\tau(a,b)/\hat D,\qquad
 \hat w=\frac{(2\hat t,1-\|\hat t\|^2)}{1+\|\hat t\|^2}.
\]
We give a margin check. \(\hat D\ge1\) and \(\hat D\le D_L\le2\); \(|\hat h/\hat D-h_0/D_L|\le2/\kappa\). Thus \(|\hat z-z|\le4\varepsilon/\kappa<1/\kappa\) and both \(z,\hat z\in(0.48,0.52)\). On this interval \(\tau(z)=\sqrt{(1-z)/(1+z)}\) has derivative magnitude \(\tau(z)/(1-z^2)<1\), so \(|\hat\tau-\tau(z)|<2/\kappa\). It follows that \(\|\hat t-\tau(z)e\|<5/\kappa\): use \(D_L/\hat D\le2\), \(|D_L/\hat D-1|\le1/\kappa\), and \(\tau(z)<1\). The standard stereographic formula has chord distance between parameters \(t,t'\) equal to
\[
 \frac{2\|t-t'\|}{\sqrt{(1+\|t\|^2)(1+\|t'\|^2)}}\le2\|t-t'\|.
\]
Hence \(\|\hat w-w\|<10/\kappa<\varepsilon\mu/8\), preserving every score sign as checked above. All these operations use rational arithmetic and integer square roots. Their operands and denominators are bounded by fixed powers of \(m\) (including \(\kappa=O(m^4)\) with an absolute constant), so each resulting rational coordinate has \(O(\log(2m))\) bits.

Each rationalized \(\hat w\) is a genuine additional point in the shared inventory, associated with its one directional group. If two tests produce the same point, keep it just once: they then have identical sign behavior on all small sites. Their groups cannot be different, as the group geometry below shows. Thus deduplication does not destroy any missed-target witness. The number of tests is
\[
 n+2(n-m)+\tfrac12(n-m-1)(n-m)+1=2m^2+6m+1.
\]

## 3. Four cardinal groups and four shared-role guards

The target witnesses \(\hat w\) are very close to their cardinal base directions \(B_g=(h_0 e_g,1/2)\), where \(e_g\) runs over right/up/left/down planar coordinate unit vectors. Indeed their normalized horizontal test normals differ from \(e_g\) by less than \(0.04\), the vertical and horizontal magnitudes shift by at most \(2\varepsilon\), and the final rationalization error is less than \(\varepsilon\mu/8\). Hence every \(\hat w\) differs in Euclidean norm from its \(B_g\) by less than \(0.06\).

Add four literal rational unit guard points
\[
     G_g=((4/5)e_g,3/5).
\]
Each is part of the corresponding cardinal group. These are distinct from the ideal/rationalized targets (vertical coordinate \(3/5\), witnesses lie near \(1/2\)), and from all the small points near the north pole.

All following relations hold strictly, by the simple quantitative margins:
* Small points mutually cover, and they cover all guards, symmetrically. Every \(U(p)\) is at Euclidean distance at most \(2\varepsilon\|p\|<0.01\) from the north pole. The north pole's dot with every guard is \(0.6\), and with itself 1. Thus perturbing preserves the threshold \(1/2\).
* Witness targets within the same cardinal group mutually cover: their cardinal base dot is 1 and total two-endpoint change is below 0.12. Witnesses in different cardinal groups mutually miss: base dot is at most \(1/4\) and change below 0.12.
* A guard covers and is covered by every witness in its own group: the base dot is \(4h_0/5+3/10>0.94\), with error below 0.06. For any other group the base dot is at most \(0.3\), with error below 0.06, so they mutually miss.
* Distinct guards mutually miss, with dot at most \(9/25=0.36\).

Consequently the outer vertices (all test witnesses plus guards) induce exactly four covering cliques with no cross coverage. Every outer vertex covers exactly its own cardinal guard. All small-to-witness comparisons were certified by the planar sign construction. Hence **every** ordered shared-site comparison is separated strictly from the \(1/2\) threshold, not only the selected LP rows.

## 4. Integer optimum is exactly three, including all mixed pairs

* Any two small points have a common missed witness by §1 and the sign-preserving lift.
* Any two outer vertices cannot cover the four guard vertices: each covers only one cardinal guard. Thus they have a common missed guard.
* For a mixed pair, small point \(U(p)\) and outer point of some group \(g\), the small point misses witnesses in at least two different groups by §1. Choose one of those witnesses outside \(g\); the outer vertex misses it too, by the four-group geometry.
* Every single small point misses at least two witnesses; every single outer point misses the three other guards.
Thus no singleton or pair covers the shared stock.

Conversely take the triple consisting of \(U(T)\), the up guard and the right guard. \(U(T)\) covers all small points and all guards; it also covers every left- and down-group witness, and its only missed witnesses lie in the up and right groups. The two guards cover all witnesses of those two respective groups and themselves. So the triple covers the entire literal stock. Hence \(K=3\).

Notice that the guard vertices simultaneously serve as candidates and targets. Their common-miss and mixed-pair roles are necessary to avoid the usual separate-role transfer fallacy.

## 5. Exact fractional certificates and gap

Assign each \(U(S_i)\) primal weight \(1/(3m-1)\), give \(U(T)\) weight \((2m-1)/(3m-1)\), and all witnesses and guards zero. The total is \((5m-1)/(3m-1)\). A tangent test covers exactly \(3m-1\) of the \(S\)-points, hence weight one. Each prefix/suffix/middle test covers \(T\) plus at least \(m\) of the \(S\)-points, of weight at least \((2m-1+m)/(3m-1)=1\). The extra T-only-missed test covers all \(3m\) of the \(S\)-points, and every small or guard row is covered by all positive-weight small points. Thus the displayed primal is feasible.

For a matching **dual** certificate, put weight \(2/[3(n-1)]\) on each of the \(n\) up tangent target rows. Put weight \(1/3\) on each of the three tests whose covered \(S\)-sets are the disjoint consecutive blocks \(S_1,\ldots,S_m\), \(S_{m+1},\ldots,S_{2m}\), \(S_{2m+1},\ldots,S_{3m}\): the left prefix of length \(m\), the down chord through endpoints \(S_m,S_{2m+1}\), and the right suffix of length \(m\), respectively. These three tests all cover \(T\). Set every other dual row weight to zero; if ever a rational deduplication identifies selected rows, add their weights. Every \(S\)-candidate covers exactly \(n-1\) tangent rows and one block row, of total dual weight \(2/3+1/3=1\). The \(T\)-candidate covers the three block rows and no tangent, of weight one. Every outer candidate or guard in the up group covers only up-group dual rows, at most \(2n/[3(n-1)]\le1\) because \(n\ge3\); every other outer group covers at most its one block dual row, of weight at most \(1/3\). This checks every literal shared-site column, not merely the small support columns. The dual total is \(1+2n/[3(n-1)]=(5m-1)/(3m-1)\), exactly the primal. Therefore
\[
 W^*=\frac{5m-1}{3m-1},\qquad \frac{K}{W^*}= \frac{3(3m-1)}{5m-1}\longrightarrow \frac95.
\]
The total number of sites is at most \(3m+1\) small sites, \(2m^2+6m+1\) test witnesses, and four guards, or \(2m^2+9m+6\). The upper result \(K=3\implies W^*\ge3/2\) on a single sphere provides the independent complementary bound of 2.

## 6. Independent exact rational physical replay

The supplied JavaScript builds all small sites, all test witnesses by integer square root rationalization, and the four guards, deduplicates by primitive integer homogeneous unit-sphere coordinates, recomputes every planar score and spherical comparison, and checks the full physical cover table and LP certificate. Exact dot signs are calculated from integer homogeneous coordinates \((A,B,C,D)\) with \(A^2+B^2+C^2=D^2\), by comparing \(2(A_iA_j+B_iB_j+C_iC_j)\) with \(D_iD_j\). The replay constructs genuine missed bitsets, checks every unordered candidate pair has a common missed target, excludes all singletons, checks the actual three representatives against every row, checks every feasible-primal row sum, and recomputes the exact dual load of every column from the three block rows and all tangent rows, including deduplicated row weight bookkeeping. There are no floating-point steps in this replay.

For \(m=1,\ldots,10,16\): 11 banks, 1,987 distinct rational unit sites (224 small; 1,719 test witnesses; 44 guards), 56,196 planar-vs-physical score sign controls, 695,201 ordered spherical dot checks, 346,607 genuine common-missed pair tests, 1,987 triple checks and 1,987 primal row checks, and 1,987 exact dual column checks (all small-support columns saturated), with all threshold comparisons strict. The largest bank has 662 actual sites, and the exact ratio there is \(141/79\). Primitive homogeneous integers have at most 218 bits in these finite banks. The general lower bound follows from the exact analytic construction above, not extrapolation from these finite controls.
