# Generic prescribed-switch rank is graphic matroid union

This is an exact algebraic/combinatorial characterization of the
**equality constraints** at prescribed switches, for arbitrary
alphabet size and polynomial degree. It yields a local-density
obstruction and a coefficient-collapse partition. Strict envelope
winner inequalities are separate and are not decided by this theorem.

## 1. Equality-row matroid

Let G be a finite loopless multigraph on n labels. Every intended
transition is its own edge e even if another transition uses the
same unordered pair. Give e its own switch time t_e. For intended
degree at most d, write k=d+1 and define its equality row, oriented
arbitrarily from i to j, by

$$
r_e=(\mathbf e_i-\mathbf e_j)\mathbin\otimes
(1,t_e,t_e^2,\ldots,t_e^d).
$$

The unknowns are the k polynomial coefficients at each label.
The equality r_e·p=0 says p_i(t_e)=p_j(t_e). All rows
annihilate a common polynomial translation.

**Theorem.** Over the rational-function field in independent
symbols t_e, the row matroid of this matrix is exactly the union
of k copies of the graphic matroid of G. Thus any edge subset I
is row-independent if and only if it partitions into k forests.
For real distinct switch times this characterization holds
outside a proper algebraic exceptional locus, in every open
strict ordering chamber of the times.

**Proof.** Group the coefficient columns by degree m=0,...,d.
For any square row-column minor using edge rows I and column
sets J_m (labels selected in each degree group), expand its
determinant by the degree groups. A term assigns each row to
one group, i.e. a partition I=I_0 disjoint-union ... disjoint-
union I_d with |I_m|=|J_m|. Its contribution is, up to sign,

$$
\left(\prod_{m=0}^d\prod_{e\in I_m}t_e^m\right)
\prod_{m=0}^d \det B_{I_m,J_m},
$$

where B is the oriented edge-vertex incidence matrix. Different
assignments give distinct monomials because every edge has an
independent t_e and m is its exponent. Therefore there is no
cancellation between assignments.

If a minor is nonzero, one of its assignments has every incidence
minor nonzero. Each I_m is then an incidence-independent edge
set, exactly a forest (including the parallel-edge convention
for a multigraph). Conversely if I partitions into k forests,
choose a nonzero square incidence minor for each forest and
the associated degree-group column sets. The associated
monomial has nonzero coefficient and cannot cancel.
This proves the matroid-identification statement.

There are finitely many edge subsets, so outside the zeros
of a finite product of chosen nonzero minor polynomials all
their generic ranks are simultaneously achieved. No nonzero
polynomial vanishes on a nonempty open strict-order chamber.
Every rank statement therefore holds generically in every
such chamber, not merely for unconstrained unordered times.
At special distinct times the rank may drop; see section 5.

## 2. Exact generic rank formula

For a vertex partition Π, write c_G(Π) for the number of
multigraph edges crossing distinct blocks of Π. The generic
equality-row rank is

$$
\rho_k(G)=\min_{\Pi}
\bigl[c_G(\Pi)+k(n-|\Pi|)\bigr].
$$

This follows from the classical matroid-union rank theorem
applied to the identified k graphic matroids:

$$
\rho_k(G)=\min_{F\subseteq E}
\bigl[|E\setminus F|+k r_{\rm gr}(F)\bigr],
\qquad
r_{\rm gr}(F)=n-c(F),
$$

where c(F) counts the connected components of (V,F), including
isolates. For any F take its component partition. Every external
edge of that partition is outside F, giving an objective no
larger in the partition minimization. Conversely for a given
partition, take all internal edges as F. If a block has multiple
connected components in its own induced graph, refining the
partition into those components preserves the external-edge
count and can only decrease the rank term. These two
inequalities give equality.

The classical forest-partition condition is equivalently
|I[S]|≤k(|S|−1) for every vertex subset S with at least two
vertices, where I[S] contains all selected edges with both
ends in S. We use only the standard graphic matroid-union and
forest decomposition results here, not a new matroid theorem.
Primary references:

* J. Edmonds, *Minimum Partition of a Matroid Into Independent
  Subsets*, J. Research NBS 69B (1965), DOI
  10.6028/jres.069B.004.
* J. Edmonds and D. R. Fulkerson, *Transversals and Matroid
  Partition*, J. Research NBS 69B (1965), pp. 147–153,
  https://nvlpubs.nist.gov/nistpubs/jres/69B/jresv69Bn3p147_A1b.pdf
* C. St. J. A. Nash-Williams, *Decomposition of Finite Graphs
  Into Forests*, JLMS 39 (1964), DOI 10.1112/jlms/s1-39.1.12.

The determinant representation and application to prescribed
polynomial switch equations are the content of the present
analysis. No originality claim is made for the classical
matroid union/rank or forest partition formulas themselves.

## 3. Exact generic polynomial-collapse partition

A pair of labels x,y is **forced equal** by the equality rows
if every solution has identical coefficient vectors at x,y.
This refers to the linear equality kernel, before any strict
winner sign restrictions.

Add one new edge xy with its own independent time u. Its
rank increment is either zero or one by the row-matroid theorem.
If it is zero, the polynomial row

$$
(\mathbf e_x-\mathbf e_y)\otimes(1,u,\ldots,u^d)
$$

is in the span of the original rows over the extended
field. The original rows do not involve u. Modulo their row
space, a polynomial in an independent u is zero iff each
coefficient vector is zero. Hence all k coefficient difference
rows between x,y lie in the original row space. This is exactly
forced equality of the two polynomial coefficient vectors.
Conversely if x,y are forced equal, all sample evaluation rows
on that pair lie in the row space and the increment is zero.

The statement transfers to real generic times simultaneously
for every pair: the rank-increasing cases have some determinant
polynomial in u not identically zero after a generic
specialization of the original t variables; the rank-zero
cases give zero identities uniformly in u. Exclude also
the original rank-drop locus. There are finitely many pairs.

In the partition rank formula, adding xy increases the
objective of partitions separating x,y by one, and changes
nothing for partitions putting them in the same block.
All objectives are integers. Thus the rank increment is
zero exactly when **some minimizing partition puts x,y
in the same block**.

There is a unique coarsest minimizing partition Π*. To see
this, the objective is submodular on the lattice of partitions
with refinement meet and common-coarsening join. For each
edge, the crossing indicator at the meet is the logical OR
of its two crossing indicators; at the join it is at most
their logical AND. Therefore the crossing sum is submodular.
Also n−|Π| is submodular: form the bipartite intersection
graph of blocks of two partitions. Its edges are their
nonempty block intersections (meet blocks), and its connected
components are the join blocks. Edges are at least vertices
minus components, which is exactly the partition rank
submodularity inequality. The objective is a positive sum
of these two terms. The meet and join of two minima are
therefore again minima; taking the finite join of all minima
gives Π*. The blocks of Π* are precisely the forced-equality
classes.

In particular, **all polynomial labels can be pairwise
distinct in the generic equality kernel if and only if**

$$
|E(S)|\le k(|S|-1)-1
\quad\text{for every }S\subseteq V,\ |S|\ge2.
$$

Indeed the singleton partition has objective |E|. Every
partition objective can be written as

$$
|E|+\sum_{S\in\Pi}\bigl[k(|S|-1)-|E(S)|\bigr].
$$

Under the strict sparsity condition any nonsingleton partition
has strictly larger objective, so all collapse classes are
singletons. The kernel has no pair-equality subspace equal
to itself; the finite union of its proper pair-equality
subspaces cannot cover it over an infinite field. Thus some
kernel vector has all labels distinct, and for real generic
times rationality is not required. Conversely one subset
with |E(S)|≥k(|S|−1) gives a nonsingleton partition with
objective at most |E|. The coarsest minimizer is then
nonsingleton, so at least one pair is forced equal.

## 4. Consequences for whole-axis word timing

For cubics k=4. Apply the above to the actual transition
multigraph of a proposed adjacent-distinct word W, not to
all pair roots or to the simple graph forgetting weights.

* If any subset S of at least two active labels has at least
  4(|S|−1) actual adjacent transitions with both endpoints
  in S, **generic prescribed switch schedules cannot realize
  W**, even if one ignores every strict winner inequality
  except distinctness of all functions. Active labels cannot
  correspond to identical cubics. This is a subset-local
  strengthening of the ordinary global length barrier
  L≤4(n−1) for a time-universal word.
* Conversely strict sparsity ensures the equality rows are
  independent and there exists a generic solution with all
  polynomials distinct. It does **not** ensure the inequalities
  needed for an actual envelope word. Existing five-label
  prescribed-time counterexamples can involve sign
  constraints after equality rank has been checked.
* If one has a family of mutually edge-disjoint subgraphs,
  each on s≥2 vertices and containing k(s−1) edges which
  partition into k spanning trees, an actual strict
  prescribed-schedule realization requires a rank defect
  on each such subgraph. One nonzero full-row-rank minor
  polynomial of each subgraph must vanish. These separate
  necessary hypersurface equations involve disjoint sets
  of time coordinates. Thus the schedule set is contained
  in an algebraic set of codimension at least the size of
  that edge-disjoint family (each nonconstant minor zero
  locus in its own coordinates has codimension≥1; if a
  constant minor is nonzero the feasible schedule set is
  empty). This gives a direct independent algebraic
  obstruction packing principle. It remains only necessary.

There is also a useful sufficient criterion for **all-time
full row independence**, distinct from generic independence.
If every nonempty submultigraph has a vertex incident with at
most k remaining edges, iteratively eliminate such a vertex
in a proposed row dependence: its k moment equations at at
most k distinct incident times form a full-column-rank
Vandermonde system, forcing their coefficients zero. This
eliminates every row. No genericity is needed. In particular,
for a DS2 word its actual transition multigraph obeys
|E(S)|≤2|S|−2 for every S: restrict and compress W to S,
and all original internal adjacencies survive; the
standard elementary DS2 length bound is 2|S|−1.
Every induced submultigraph then has a vertex of degree≤3,
so **quadratic switch rows of every DS2 word are independent
at every distinct schedule**. This extends the quadratic
row-rank input used in the exact pair-merge lifting lemma.

For tight simple-cycle gate words of section
c7-tight-cactus-arbitrary-time-cubic-realization, all cubic
switch rows are also independent at every schedule:
each of the n−2 triple-path edges imposes three independent
evaluation conditions on its edge-difference cubic, leaving
exactly one free scalar per edge; after fixing those
differences, the exceptional vertex's four switch
equalities (two early contacts, two late contacts) determine
its own cubic uniquely by four distinct interpolation
coordinates. Modulo a common cubic the remaining dimension
is exactly n−2, which agrees with all 3n−2 rows independent
in a 4(n−1)-dimensional coefficient space. Block gluing
adds these ranks in tight cactus words (block coordinates
identified at one articulation have no extra consistency
equation). This is an exact all-schedule equality-rank
confirmation for that time-universal geometric subclass.

## 5. Why the generic qualifier cannot be dropped

For a clean control on the equality matrix independent of
the envelope-word feasibility issue, take the complete
graph on n≥k vertices with distinct real parameters a_i,
and t_{ij}=a_i+a_j. Choose a_i=2^i for distinct integer
edge times. This set need not itself be the temporal edge
order of a single winner walk; it is a control for the
general multigraph equality theorem, not a DS3 witness.

At these special times the full equality kernel has an
exact symmetric-bivariate form, for every degree d.
Define q_i(s)=p_i(a_i+s). The equalities say

$$q_i(a_j)=q_j(a_i).$$

With k-column Vandermonde V_{i,m}=a_i^m, let Q contain
the k coefficient row vectors of q_i. The matrix Q V^T
is symmetric. Its row space is in the column space of V,
hence by symmetry its column space is also there. Since
V^T has full row rank, Q and QV^T have the same column
space. Thus Q=VC for a unique k×k matrix C, and symmetry
of VCV^T forces C itself symmetric by applying a left
inverse of V and its transpose.

Equivalently all solutions are

$$
p_i(t)=F(a_i,t-a_i),\quad
F(x,y)=F(y,x),
$$

where F is a symmetric bivariate polynomial of degree
at most d in each coordinate. The kernel dimension is
exactly k(k+1)/2, including common translations, and the
rank is nk−k(k+1)/2. For d=3 this is 4n−10.
In particular for K6, with fifteen edges and strict
generic sparsity on every subset, the generic rank is
15 but this concrete set of distinct integer times
gives rank 14. For K7 the generic rank is 21 while
rank at this special schedule is 18.

An explicit moment stress gives a second control for
n=6,7. Put

$$\lambda_i=\left(\prod_{j\ne i}(a_i-a_j)\right)^{-1}.$$

Orient i→j for i<j and give its row coefficient
λ_iλ_j(a_j−a_i). At vertex i the signed moments of
degree m≤3 are λ_i times the sum of λ_j multiplied
by (a_j−a_i)(a_i+a_j)^m, a polynomial in a_j of
degree≤4. The barycentric Vandermonde identity kills
all powers through n−2≥4 (it follows by comparing
the leading coefficient of the Lagrange interpolation
formula for a lower-degree polynomial). Thus every
coefficient moment balances exactly, producing a
nonzero row dependence without any repeated time.

## 6. Independent exact controls

Run node check.js. It enumerates all canonical DS3
words on each of n=2,3,4,5 active labels (17,976
total), computes the actual weighted transition
multigraph, and independently minimizes the rank
objective over all vertex set partitions. From
all minimizing partitions it derives the predicted
forced-equality pair set. It generates distinct
integer switch times, performs modular Gaussian
elimination mod the prime 1,000,003 on the actual
Vandermonde-incidence rows, and directly tests the
k coefficient-difference rows for every pair for
row-space inclusion. It also performs these
checks on 720 additional arbitrary multigraphs,
degrees 1 through 4, alphabet size 3 through 8.

Every generic-rank lower certificate and predicted
pair-collapse condition matches on all 18,696
stocks, 187,404 label pairs. All matched the first
chosen integer schedule (no additional random
tries needed). There are 638 stocks with some
forced pair and 18,058 without. The independent
equally spaced control did not exhibit additional
rank drops or collapsed pairs within these stocks;
this finite negative observation is not a claim
for every schedule, and section 5 explicitly
disproves such a genericity-free claim in general.
Since all operations are exact integer modular
operations, rank lower certificates lift to
rational/real rank, with the analytic partition
bound supplying the upper. The theorem itself
does not depend on any finite schedule tests.

Run python3 special.py for the true special
distinct-time rank-defect controls. It constructs
all K6 and K7 edge sums of powers of two, verifies
the exact rational moment stress against every
coefficient column, and independently performs
rational Gaussian elimination on the full switch
matrix. It reports ranks 14 and 18, respectively,
compared to generic 15 and 21. These controls and
the symmetric kernel proof are deliberately not
claimed to give an actual literal winner word.
