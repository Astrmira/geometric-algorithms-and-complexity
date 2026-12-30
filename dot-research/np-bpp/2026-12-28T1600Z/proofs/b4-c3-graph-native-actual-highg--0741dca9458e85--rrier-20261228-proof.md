# High-girth owner-row equality forest independent-switch cubes and a correlated low-degree squared-disagreement law barrier

B4 / Graph / C3 owner-consensus, 2026-12-28. This strengthens the independent-row baseline limitation in the preceding actual owner-disagreement Rayleigh near theorem. It considers only the natural three-mode physical ROW model with a forest of genuine one-material equality edges. It does not apply to arbitrary multirow packet eigenmenus, arbitrary compatibility tables, arbitrary feature banks, all algorithms, or a universal NP hardness theorem. Root and Graph independent conceptual audits PASS, including the leaf/port charging and physical near-count injection. Fixed abstract combinatorial replay only; no new raw or high-girth lift.

## 1. Precisely restricted owner equality forest

Let the original physical inventory have N proper 3-uniform rows, N materials, every material degree three, and Berge girth g≥3 (asymptotically g→∞). Each actual row has the three standard onehot owner states, one selected material. A model tuple specifies one such state per original row. Retain a chosen forest on the actual row vertices, every edge joining two rows sharing an actual material and enforcing equality of their owner bits on that shared material. Since g≥3, two original rows share at most one material. Tree edges with no constraint can simply be ignored. We allow disconnected equality forests, including isolated rows. No further compatibility constraints or removal of local onehot states in this section. Every exact physical word induces a compatible tuple.

For each material, identify its owner incidence flags that are tied by edges of this equality forest on that material. Call each resulting equivalence class a group. Every group has one, two or three owner rows (because original material degree3). Each row is incident to exactly three distinct groups, one per actual material in that row. Size-one groups will be called private; size-two/three groups nonprivate. The bipartite incidence graph between rows and groups is a forest: start with N disjoint stars, one actual row and its three untouched private flags each. Process row-forest edges. Each connects different currently linked components of the row forest; identifying the corresponding same-material group vertices of these two disjoint incidence trees joins them into a tree. Induct. This also shows that no two distinct groups can have two common rows, and no group has repeated row incidence. In a connected component of n>1 row vertices each row has at least one nonprivate group. All nonprivate groups lie in one connected incidence tree after removal of private leaves.

A compatible onehot tuple chooses some groups: a group is selected exactly when all its row-owner flags are one, and otherwise all are zero, by the imposed equalities within it. Since every row has exactly one owner bit one, the selected group row sets form a disjoint cover of the n rows. Conversely any such exact cover gives exactly one compatible tuple of original onehot row states. We study an arbitrary compatible tuple, not necessarily a true globally consistent physical word.

A local switch is a change of this selected cover on a bounded group of rows, keeping all other row states the same and preserving compatibility. The next result supplies many independent switches through EVERY compatible tuple of this model, without any assumption about the physical target set.

## 2. Combinatorial independent-switch cube of linear dimension through every tuple

Work first in a connected equality component with n>1 rows. Let d(r) be the number of nonprivate groups incident to row r; d(r)∈{1,2,3}. A row with d=3 is hard (has no private alternative); other rows are soft. Let n_1,n_2,n_3 count row degrees d=1,2,3 in this nonprivate incidence tree. Let g_2,g_3 count nonprivate group sizes 2,3. Since the incidence graph is a tree,

  n_1+2n_2+3n_3 = 2g_2+3g_3 = n+g_2+g_3−1.

In particular g_2+2g_3=n−1 and

  n_1=n_3+g_3+2.                                                        (1)

All selected groups are disjoint. For a selected nonprivate group, write s∈{2,3} for its number of rows and h for its number of hard rows.

**First kind of switch.** A selected nonprivate group with h=0 can be replaced by one private group at each of its rows (all those private alternatives exist and are currently unselected). A selected private group at a row of degree d=1 can be switched to the other private group at that row. Call these selected groups flippable; let F be their number. Their switches are independent because the selected groups' row sets are disjoint and private alternatives never touch other rows. A selected private group at d=2 has no other private alternative and is not counted in F.

The remaining selected nonprivate groups all have h≥1. They contain every hard row. Let L_bad be the number of degree-1 (leaf) rows in these nonflippable selected groups; let T be the number of degree-2 soft rows in these groups; and let A be the number of these selected groups with h≥2. We have

  L_bad+T=Σ_(nonflippable selected nonprivate)(s−h),
  n_3=Σ_(same) h.

Every degree-1 row outside these groups belongs to a flippable selected group (selected private at a leaf, or selected all-soft nonprivate). Each such flippable group covers at most 3 rows. Thus

  n_1−L_bad≤3F.                                                        (2)

Using (1), subtract the first expression for L_bad, obtaining

  n_1−L_bad=Σ(2h−s)+g_3+2+T.
  
Every selected size-three group in the displayed sum is among the g_3 total nonprivate triples. Adding at least one g_3 contribution for each such group changes (2h−s) into exactly 2(h−1), both when s=2 and s=3. Hence

  n_1−L_bad ≥ 2Σ(h−1)+2+T ≥ 2A+2+T.
  
Together with (2) this gives

  T+2A+2 ≤ 3F.                                                         (3)

In particular F≥1 in every nontrivial connected component, even if most selected groups contain hard rows.

**Second kind of switch.** Consider an unselected nonprivate group G. Each of its rows r currently lies in a selected group S_r. These selected groups are all distinct: otherwise two groups G and S_r would share at least two rows, forming a cycle in their incidence tree. Call the port at r good if every OTHER row of S_r is soft, so can choose a private alternative after removal of S_r. If all ports of G are good, G is a good unselected group. Select G and remove each S_r, choosing an arbitrary private option for every vacated row other than G's own rows. These private options exist by goodness and are unselected in the original tuple (a vacated row belonged to a nonprivate selected group unless its old group was a singleton, which vacates no other row). They are distinct across rows. All old selected groups removed are disjoint; all alternative groups cover exactly the same union of rows. Thus this is a genuine compatible switch, affecting at most 3·3=9 rows.

Count the total number B of bad ports among all unselected nonprivate groups. If a selected group has no hard rows, none of its ports is bad. In a selected h=1 group, a port at the hard row is good, whereas other ports may be bad; a degree-1 soft row in a selected nonprivate group has no alternative nonprivate incidence, while a degree-2 soft row has exactly one. Hence possible bad soft ports in all selected groups with at least one hard are at most T. In the h≥2 selected groups, each hard row has exactly two unselected nonprivate incidences, and there are at most three such rows per group. This adds at most 6A. Private selected singleton rows have no other rows to vacate, so their ports are good. Therefore

  B ≤ T+6A ≤ 9F,                                                       (4)

by (3). Every unselected group that is not good has at least one bad port, so the number of good unselected groups is at least U−B, with U the total unselected nonprivate groups.

To bound U, let S=#selected groups; S≥n/3 because each covers at most three rows. Contract each selected group and its incident rows in the incidence tree to one vertex. Remove the unselected private leaf groups. The remaining bipartite tree has S contracted vertices and U unselected nonprivate group vertices, each of the latter of original size 2 or3 with all endpoints distinct contracted vertices. Thus if U_2,U_3 denote those sizes,

  U_2+2U_3=S−1,   U=U_2+U_3≥(S−1)/2≥n/6−1/2.                         (5)

This is just the tree edge/vertex count after contraction, including the S=1 case.

Two good switches may conflict only if they use a common selected group. Each good unselected group touches at most three selected groups. A selected group covers at most three rows, each row has at most two unselected nonprivate incidences, hence at most six different unselected groups touch it. The conflict graph on good groups therefore has maximum degree at most 3(6−1)=15. A greedy independent set has size at least (#good groups)/16. For chosen independent switches the affected row sets are disjoint. Choosing any subcollection of them preserves compatibility simultaneously: each replaces its own disjoint union of former selected groups by a new unselected group incident only within that row union and private singleton alternatives. All other groups remain unselected, except original selected groups outside the chosen affected sets, which remain selected. No new group can touch another switch's affected row union, since its own incidence rows are already included in its own union. This proves genuine independence, not merely pairwise absence of a conflict in a marginal table.

If n≥12 and F≥n/108, use the F first-kind independent switches. Otherwise (4)-(5) give

  U−B ≥ n/6−1/2−n/12 ≥ n/24,

and hence at least n/384 second-kind independent switches. For each connected component n<12, use at least one first-kind switch from F≥1. An isolated row has all three private choices and admits a single switch. Sum over the disjoint forest components. We have proved:

**Independent-switch cube lemma.** Through EVERY compatible tuple of this restricted row equality forest, there exists a binary cube of at least k≥N/384 independent switches, each affecting at most nine original rows, with disjoint affected row sets. All 2^k choices of switches give distinct compatible tuples, and the state of any one row depends on at most one cube bit. Distinctness follows because each switch really replaces at least one selected group on its affected row set and has no overlapping row modifications. The cube may depend on the starting tuple. No claim is made that its points are globally consistent physical words, or that uniform sampling from it solves the promise.

## 3. Uniform pointwise low-degree squared-law bound from each tuple's cube

Use the actual pair-owner disagreement syndrome s of the previous fixed-gap Rayleigh theorem: for each original material take the differences modulo3 of its three unordered owner-bit pairs. Each coordinate depends on at most two actual row choices. For a residue-coordinate indicator feature involving at most h such coordinates, the set of original row choices involved has size at most 2h. A rational linear combination P of those features is a function on Ω (all compatible tuples).

Fix any compatible tuple τ and a binary cube of independent switches from §2. Restrict P to that cube. Since each original row state depends on at most one switch bit, every original feature depends on at most 2h switch bits. A function of j Boolean coordinates expands in the orthonormal product basis of only those j bits, with degree≤j; hence the restriction is in the binary Fourier/ANOVA function space of degree at most min(2h,k). With the uniform cube measure, the squared norm of evaluation at its base tuple τ is

  D(k,h)=Σ_{j≤min(2h,k)} binom(k,j),

because each binary coordinate has constant1 plus one normalized mean-zero ±1 basis function; every tensor basis term has squared value one at every vertex. Cauchy-Schwarz gives

  P(τ)^2 ≤ [D(k,h)/2^k] Σ_(η in this cube) P(η)^2.

For any nonzero P on Ω, its normalized squared-law mass therefore satisfies the pointwise inequality

  P(τ)^2 / Σ_(η∈Ω) P(η)^2 ≤ D(k,h)/2^k.                                 (6)

The fact that the cube depends on τ is harmless: the global denominator contains the whole actual cube sum, and (6) applies to each τ individually. The proof requires no bound on coefficients of P, no conditioning of a feature Gram matrix, and no approximation of a long Markov-tree path. It uses a literal compatible subcube through every tuple.

If h=o(N), then k≥N/384 and k≤N (switches disjoint nonempty rows), so log D(k,h)=o(N) uniformly in all τ. For instance the usual binomial entropy/log bound gives log D≤O(h log(eN/h)+log N) when h=o(N), since 2h/k→0. Thus

  Pr_squared[τ] ≤ exp(−(ln 2)N/384+o(N))                                (7)

uniformly over all degree-h feature polynomials on this model. The polynomial may have arbitrary rational coefficients, including very ill-conditioned or exponentially large coefficients. (7) is a pointwise mass bound for this squared-law family only.

**Bounded positive unary product weights.** The same argument also covers a base weight that is a product of positive row-state weights, with ratio of largest to smallest possible weight at a given row bounded by a fixed K≥1. A switch affects at most nine rows, so for any one cube bit the ratio between its flipped and base weight lies in [K^−9,K^9]. Because affected row sets are disjoint, the weight restricted to the cube factors independently by switch bits. In its normalized product measure each base-bit probability is at most 1/(1+K^−9), and the squared normalized nonconstant one-bit evaluation at the base is the odds (flipped/base) at most K^9. The same Cauchy product-basis calculation yields for the global weighted squared-law mass at τ the bound

  (1+K^−9)^−k Σ_{j≤2h} binom(k,j) K^{9j} = exp(−c_K N+o(N)),

where for fixed K take c_K=ln(1+K^−9)/384>0. This follows by bounding the denominator below by the weighted cube sum exactly as before, factoring out the cube's base mass. For example the balanced marginal-1/3 row-tree law that chooses a child deterministically if the shared owner bit is1, otherwise uniformly from the other two child modes, has weights factoring into the parent row's outgoing-edge factors 1 or1/2 (and a constant uniform root factor). Each row has at most six incident equality edges (three materials, at most two other owners per material), hence per-row weight ratio at most 2^6. It too has the stated barrier with a smaller constant depending on K. Arbitrarily huge/planted weights or a different joint base law are not covered.

## 4. Physical near-tuple count: actual majority injection and real affine nullity

We now use high girth, but only to bound how many compatible row tuples can have small actual owner disagreement. Nothing in the switch lemma assumed a high-girth exact target.

For any compatible tuple of the original physical row model, let each material v's three owner bits be b_{r,v}. Define M to be the number of MIXED materials (the three bits are not all equal). Let x_v be their binary majority (unique since there are three). Exactly one owner incidence of each mixed material differs from the majority and no incidence of an unmixed material differs. Therefore converting the locally onehot row owner values to the actual majority word x changes exactly M row incidences. If a physical row fails the exact-one condition under x, then it differs from its owner row's onehot triple in at least one incidence (indeed at least |row sum−1|). Thus the number of bad original physical rows B(x) is at most M. This statement concerns the actual 0/1 real row sum, not only parity; the word need not be legal yet. Let d_R=dim_R ker A for the original real N by N incidence matrix.

Fix ANY set B of b original rows to permit failure. All candidate majority words with exact-one on rows outside B are binary points in the real affine set

  A_(outside B) x = 1.

If this system is inconsistent there are none. Otherwise its homogeneous direction dimension is at most d_R+b: deleting b rows lowers matrix rank by at most b (rank(A_good)≥rank(A)−b), hence nullity≤N−rank(A)+b=d_R+b. ANY real affine set of dimension d has at most 2^d binary points. To verify the elementary bound, choose d actual coordinate functionals whose restrictions form an independent basis of the direction space dual (a coordinate projection of full rank exists by Gaussian elimination). This projection is injective on the affine set, and maps its binary points into the 2^d possible binary vectors of those d coordinates. No need to enumerate real values of the dropped rows; in particular we do NOT multiply by 3^b guesses of their row sums. Thus for b≤αN the number of possible majority words with at most αN exact-one failures is at most

  2^(d_R) Σ_{b≤floor(αN)} binom(N,b) 2^b.                              (8)

Now fix a majority word x. To determine the entire original row-owner tuple it suffices to specify (i) the set of mixed materials, of cardinal m, and (ii) for each such material the single minority owner row among its exactly three actual owners. Every other owner incidence equals its majority x_v; the chosen minority incidence at a mixed material is 1−x_v. This uniquely reconstructs every actual owner incidence bit. In the present model each original row state is its unique onehot choice, so these incidence bits determine at most one compatible tuple. Some data may give a row not onehot or violate an equality edge; discard those, obtaining a valid upper bound. This is an injection of actual near tuples into the majority/mixed-ID/minority-owner data (not an assertion every such data is realizable). Hence multiplying (8) by this independent overcount gives

  # {τ∈Ω : M(τ)≤αN }
    ≤ 2^(d_R) (Σ_{b≤floor(αN)} binom(N,b) 2^b)
                (Σ_{m≤floor(αN)} binom(N,m) 3^m).                       (9)

Multiplicity is handled: different compatible tuples with the same syndrome or majority are distinguished by their actual minority incidences. There are no duplicate abstract menu states representing one physical row choice in this model. This is why the estimate is about literal tuple count, which combines with (7).

### 4.1. Self-contained real nullity asymptotic used in (9)

We use the earlier B2 Christoffel/nonbacktracking nullity bound d_R=O(N/g) on the physical cubic incidence, not a binary-field nullity assumption. For completeness a short derivation: the real symmetric 2N-dimensional bipartite adjacency is

  B = [[0,A],[A^T,0]],

whose nullity is 2d_R. Its graph has ordinary girth at least 2g (Berge circuits correspond to incidence cycles), degree3. For a vertex v the radius r=g−1 ball is tree-like: a collision of two paths of length≤r or a forbidden edge within shorter spheres would give a cycle of length≤2r+1<2g. Let q_0(t)=1, q_1(t)=t, q_2(t)=t²−3, and q_j(t)=t q_{j−1}(t)−2q_{j−2}(t) for j≥3. These polynomials count nonbacktracking paths on a 3-regular graph (first two steps checked directly; in recursion subtract the two continuations of each shorter backtracking path). For j≤r each nonbacktracking path from v is the unique geodesic to a vertex on sphere j, because a repeated or shorter alternative path would create a forbidden short cycle. Thus q_j(B)e_v are the disjoint sphere indicator vectors, squared norms 1 for j=0 and 3·2^{j−1} for j≥1. At spectral value zero, q_{2k}(0)=(-1)^k 3·2^{k−1} for k≥1, so their squared values divided by squared sphere norm equal 3/2, and q_0 contributes1.

Let Π be the orthogonal projector onto ker B. Inner product of Π e_v with q_j(B)e_v is q_j(0)Π_vv. Bessel's inequality in the orthogonal sphere vectors gives

  Π_vv² [1+(3/2)floor(r/2)] ≤ ||Πe_v||²=Π_vv.

Hence every diagonal is ≤1/[1+(3/2)floor(r/2)]. Trace Π=2d_R, so d_R/N is at most the same quantity, tending to zero for g→∞. This is the established real-field bound; it does not claim the analogous kernel dimension over GF(2) or GF(3).

## 5. Exponential consequence for the low-degree squared Rayleigh law on equality forests

Use entropy H_bin(α)=−α lnα−(1−α)ln(1−α). For any fixed 0<α<1/2 the right side of (9) is at most

  exp( d_R ln2 + [2 H_bin(α)+α ln6]N + o(N)).

This follows by the usual binomial coefficient entropy inequality and a polynomial number of terms; for b,m≤αN the factors 2^b,3^m are bounded by 2^(αN),3^(αN). Since d_R=o(N) above, choose the explicit tiny constant α=2^−16. By H_bin(α)≤α ln(1/α)+α,

  2H_bin(α)+α ln6 ≤ α(32 ln2+2+ln6)
                    <36/65536 < ln2/768.

The last strict inequality follows from ln2>1/2 and 36·1536<65536; ln2<1, ln6<2 give the earlier crude bound.

Multiply (9) by the pointwise normalized squared-law mass bound (7), valid for every tuple and every coefficient vector in the specified degree h=o(N) feature space. It follows uniformly over those squared laws that

  Pr_squared[M≤αN] ≤ exp(−(ln2)N/768+o(N)).                              (10)

Consequently E_squared q=2 E_squared M ≥ 2αN(1−o(1)). The actual owner-Rayleigh near certificate of the preceding theorem cannot make its expected disagreement arbitrarily close to zero in this restricted correlated row-tree model at sublinear feature degree. In particular it cannot satisfy a fixed sufficiently small gap threshold θ=(3/2)εN if ε<4α/3 (strict constant margin). This statement holds for any TRUE or FALSE physical inventory of growing girth and any chosen genuine single-material equality forest. It does NOT assert failure for all larger gap parameters, nor that the tuple returned by a descent might not be much better than its starting expected objective.

Under bounded positive product weights from §3, choose a smaller α>0 depending only on the fixed K ratio, so 2H_bin(α)+α ln6 < c_K/2. The same physical count and pointwise bound give exponential low-near mass. Thus merely using the natural balanced row-tree Markov law instead of the uniform equality-compatible law does not remove the scoped obstruction. Large graph-dependent weights with unbounded ratios are outside this theorem.

This is a genuine extension of the earlier independent-row law obstruction (which gave expected q/N≈4/3). Here the tuple law may be strongly correlated by actual equality forest edges; no independent material or row-state distribution has been assumed. The loss to a tiny α is explicit. The proof uses the independent-switch cubes through each actual compatible tuple and the physical injection (9), not a generic Markov chain mixing claim. More expressive packet menus may have no such large independent switch cube; nonlocal feature directions may depend on many rows even when called degree one; either can bypass the premises. This is why no extension to arbitrary packet trees or algorithms is asserted.

## 6. Fixed finite combinatorial replay

The companion JS constructs explicit abstract row/nonprivate-group incidence trees (not full physical high-girth inventories), fills each row with its private singleton groups, and enumerates all compatible onehot group-cover tuples for the predeclared small controls. For every tuple verifies the leaf identity, F/A/T and bad-port inequalities, every individual flippable selected or good-unselected switch, distinct contracted endpoints, greedy conflict packing and disjoint cube changes. It applies every combination of the selected disjoint family on the small controls, and applies all chosen disjoint switches simultaneously even on the large control. No random tuning and no physical highgirth data generated.

* Path6, all size-two consecutive groups: 34 compatible out of 729 row assignments, min flippable F=2, max bad-port count0, min replay cube dimension2.
* Star4, 3 size-two groups incident to center: 12 compatible /81, min F2, max bad0, min cube2.
* Triple-chain7, groups {0,1,2},{2,3,4},{4,5,6}: 66 compatible /2187, min F3, max bad0, min cube3.
* Caterpillar8, 3 hard centers on path, each one attached leaf and two endpoint extra leaves: 80 compatible /6561, min F2, max bad4, min cube2.
* Prescribed large caterpillar with m=300 centers, N=602 row nodes: choose each center's attached standard leaf group, and private options for the two endpoint extra leaves. F=2, A=T=bad=0, U=good=301. The nonflippable majority of selected groups makes the good-unselected branch genuinely necessary under the stated F threshold. Fixed greedy finds 150 disjoint good switches (cube dimension150), each switch verified and all 150 applied simultaneously preserving actual abstract row choices.

These exact controls check the combinatorial switch mechanism, not the asymptotic physical near-count estimate on an actual sample. That estimate is analytic, including the actual original row real-affine deletion and minority incidence injection. No new raw highgirth experiment.

## 7. Scope

Combined with the previous owner-Rayleigh near solver, this theorem rigorously limits one natural correlated acquisition attempt: retaining a forest of genuine one-material equalities between independent physical row onehot menus, then applying a sublinear-degree residue-feature squared law. It cannot certify arbitrarily small expected physical owner disagreement on growing-girth inventories (even if they are YES). It does not forbid any solver from using that tree as a heuristic and finding a true exact or near word by other means, and does not make an expected-disagreement lower into a lower on actual legal D of all possible reconstructions. No general solver lower, no fixedgap hard source construction, no proof of NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP.
