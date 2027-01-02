# Exact four-rank shuffle submodel, extremal insertion, and two seven-by-seven barriers

Two scalar virtual sequences A and B use distinct actual roots,
with all A d-values strictly below all B d-values and with no
cross F0 comparisons. Their increasing/decreasing interval
chain profiles are each dominated by the true respective
stocks. A physical valid merge is a shuffle of subsequences
preserving each internal order whose increasing and decreasing
chain lengths on each scalar interval do not exceed the
maximum of the corresponding original child interval lengths.
This sufficient scalar notion implies true interval dominance.
The theorems here also apply to ordinary actual F0-chain
children, where the interval bounds are exactly the maximum.

## 1. Exact maximum cardinality within the four-rank replacement model

For every root in each original scalar sequence, define
f=LIS-ending, q=LIS-starting, e=LDS-ending, p=LDS-starting.
These are computed on each complete original sequence,
not recomputed after dropping any roots.

For a in A and b in B define two strict repair predicates:

    I(a,b): f(a)<f(b) OR q(a)>q(b)
    J(a,b): e(a)>e(b) OR p(a)<p(b).

An ordered merged sequence is four-rank compatible if
every retained cross pair a before b satisfies I, and
every retained b before a satisfies J. This is a sufficient
condition for physical validity. A monotone mixed increasing
chain crosses only once, from A into B. At consecutive
crossing roots a,b, I either replaces its A part ending at a
by a sufficiently long chain of B predecessors before b
(first term), or replaces its B part starting at b by
a sufficiently long chain of A successors after a (second
term). Replacements respect the same scalar interval:
because the interval crosses the child separator, every
B predecessor smaller than b is still above its lower
endpoint, and every A successor larger than a remains below
its upper endpoint. The strict comparisons give enough
predecessors/successors excluding the crossing root. The
decreasing case uses J and the exchanged child roles, with
the identical interval check. All chains within one child
already obey the interval bound.

Put a bipartite edge between a,b when BOTH I(a,b) and
J(a,b) fail. Call this the replacement-conflict graph G.

**Theorem.** Selected subsets A',B' admit a four-rank
compatible shuffle if and only if they contain no edge of
G. In particular the greatest number of selected distinct
roots under this replacement rule is exactly

                    |A|+|B|−nu(G),

where nu(G) is the maximum bipartite matching cardinality.
This is an exact algorithm for the rank-replacement submodel,
NOT for the full physical compatibility problem.

Proof. Necessity is immediate. For sufficiency, write
selected A roots in their original order a_1,...,a_r,
and selected B roots b_1,...,b_s. Failure of J forces
a_i before b_j; failure of I forces b_j before a_i.
For each b_j define L_j as the largest index i at which
J fails (or 0 if none), and U_j as one less than the least
index i at which I fails (or r if none). One needs to insert
b_j in an integer gap g_j in [L_j,U_j] of A, with g_j
nondecreasing.

First L_j<=U_j. Suppose I fails at a_i and J fails at
a_k with i<=k. If i=k this is a conflict directly.
Otherwise compare d_i and d_k. If d_i<d_k, the forward
increasing rank strictly grows from a_i to a_k and the
backward increasing rank strictly decreases, so failure of I
at a_i propagates to a_k, where J also fails. If d_i>d_k,
the forward decreasing rank strictly grows and the backward
decreasing rank strictly decreases; failure of J at a_k
propagates to a_i, where I also fails. Either contradicts
absence of conflict.

Second L_i<=U_j whenever i<j. Otherwise there are
a_k and a_l with k>=l, J fails at (a_k,b_i), and I fails
at (a_l,b_j). If d(b_i)<d(b_j), f(b_j)>f(b_i) and
q(b_i)>q(b_j), so failure of I at (a_l,b_j) propagates
backward to (a_l,b_i). If d(b_i)>d(b_j), e(b_j)>e(b_i)
and p(b_i)>p(b_j), so failure of J at (a_k,b_i)
propagates forward to (a_k,b_j). In either case the first
step's same-b contradiction applies.

Therefore greedy gaps g_j=max_{i<=j} L_i satisfy all the
bounds and preserve B order. This is a compatible shuffle.
The maximum selectable subset is the maximum independent
set in the bipartite graph, whose complement is a minimum
vertex cover, equal in size to maximum matching by König's
theorem. QED.

The earlier two-sided trim uses replacements at endpoints.
A simple all-gap improvement retaining every old A root is:
in gap g of A, let w_g=LDS(A suffix after gap),
h_g=LIS(A prefix before gap). A B root can be put there if
p(b)>w_g and f(b)>h_g. This guarantees both replacement
comparisons against every appropriate A root, by using only
the relevant first or second term of the inequalities.
Retain every B root with at least one feasible gap. The
feasible gaps form an interval, since w_g decreases and h_g
increases. Any inverted interval of gaps for two B roots
would require the earlier root's p strictly smaller and f
strictly larger than those of the later root. Their actual
scalar increase/decrease forbids that combination. Thus
all individually feasible roots can be kept, with
nondecreasing gaps. This is an exact local replacement
recipe, not a claim of universal Young diagram growth.

## 2. Extreme insertion and a monotone extra-box path

Let B be any scalar permutation sequence, and insert a
new global minimum a at a specified position. For every
cut u>=a, let lambda_u be the shape of the restriction
of B to values <=u and lambda'_u the shape after including
a at its chosen position. Then lambda'_u differs from
lambda_u by precisely one extra box c(u). As u increases,
these extra boxes form a coordinatewise nondecreasing sequence
of row and column coordinates (repetitions are possible).
In particular all lie weakly southwest in coordinate
order of the final new box c=(w,h); i.e. their row <=w
and column <=h.

Proof. Express the new sequence by its inverse permutation
word of positions, scanning values increasingly. Restriction
to a value prefix corresponds to a prefix of this inverse
word; the new minimum is its first letter. Inversion
preserves shape: increasing and decreasing subword unions
correspond under transposition of the permutation matrix,
so Greene's theorem suffices (or the classical RSK symmetry).
Deleting the first letter of a word gives its new recording
tableau by finite jeu de taquin on the old recording tableau
(Schützenberger's first-letter deletion theorem, see below).
The operation removes the entry 1, slides the vacant cell
right/down choosing the smaller allowable neighboring label,
and terminates at one outer corner; the eventual subtraction
of 1 from all labels has no effect on shape.

The recording tableau of each growing prefix is obtained
by retaining just the labels in that prefix. Its deletion
path is an initial segment of the full deletion path:
at any common cell both procedures choose the same smaller
neighbor if that neighbor is still in the prefix; if the
smaller neighbor is missing then the larger is also missing.
Thus the terminal extra corner for each prefix moves only
right/down along the single full path. QED.

By negating d and transposing Young diagrams, there is the
dual global-maximum insertion statement on restrictions
to values >=u.

**Physical consequence.** Suppose B lies above a separate
true child A, and choose the minimum-d actual root a of A.
If some insertion gap of a into B has its new RSK box
(w,h) satisfying

    w<=maximum true decreasing chain height of A,
    h<=maximum true increasing chain height of A,

then that insertion is valid for the full interval profile,
and adds this precise color-budget box to the shape.
Indeed intervals excluding a are unchanged; intervals
containing a but not B have just one selected root.
Every interval containing a and any B roots includes all
of A's d range. The new shape on its B value prefix plus
a differs from the old restricted shape by one box
with row<=w,column<=h. An increased LDS can only arise
when that extra box adds a first-column row; then the new
LDS is its row <=w. Likewise an increased LIS can only
arise when that extra box extends the first row, and is
<=h. Any unchanged heights remain bounded by the original
B interval heights. Taking the maximum with the true
A height proves legality. This does not require the
four-rank repair predicates of Section 1.

More generally after adding some A roots in descending
d order, a next smaller a can be inserted by the same
test using the true chain heights of A restricted to d>=a,
provided the chosen position maintains the internal
interval-dominated A order/profile. For crossing intervals
the old merged profile suffices, and those containing a
lie above its true d coordinate. Intervals wholly within
A must of course be checked by the stipulated internal
profile; this cannot be inferred from the final box alone.

The new box need not be an arbitrary addable corner of
the old shape. The insertion placement constraints and
the set of achievable corners are substantial, as shown next.

## 3. Explicit physically realizable barriers

Use integer words denoted A low and B high, with all B
values shifted by 7 in each example. The word controls
are exactly realized by separate F0 chains in score-plane
coordinates as follows. Give B roots scores
(a,c,d)=(100i, -100i-d, d), using their listed order
starting at i=0, and increase all their d values by 10000
before computing c. Give A roots scores
(a,c,d)=(1000+100i,-1000-100i-d,d) in their listed order.
All three coordinates are distinct, sum zero, and a
increases/c decreases within each own word. Across words
every A a,c exceeds every B a,c, with its d below every
B d, so all cross pairs are F0-incomparable and neither
true role1/2 chain crosses. A common F0-dominating
parent can be appended if a reverse-tree realization
is desired. Scalar interval tests depend only on the
relative d order and hence unchanged by this shift.

### Barrier 1: retaining all of at least one side is insufficient

    A=(0,3,2,1,6,5,4)
    B=(8,10,13,12,7,9,11).

Their shapes are (3,2,2) and (3,3,1), each of size 7.
Their union is (3,3,2), size 8.
If a target union-shape shuffle retains all of A, it must
insert exactly one B root (a global maximum) into a gap
of A. Across all eight possible gaps the resulting shapes
are only (3,2,2,1) and (4,2,2). If it retains all B, one
global minimum is inserted, and the possible shapes
are only (4,3,1) and (3,3,1,1). None is the union. This
is a structural impossibility even before imposing
any interval constraints.

Nevertheless the genuine shuffle of BOTH trimmed words

                 (8,0,10,3,2,13,12,7)

has exact union shape (3,3,2) and obeys every scalar interval
height bound (independent exact native check of all
105 value-defined intervals, both roles). Thus this is
not a counterexample to unrestricted shape-union merging:
it requires deleting at least one root from EACH side
if the shape is to be the exact union.

### Barrier 2: the four-rank replacement optimum is too small

    A=(2,1,4,6,3,5,0)
    B=(10,12,9,7,11,13,8).

Their shapes are (3,3,1) and (3,2,2); intersection size 6,
union (3,3,2) of size 8. The replacement-conflict graph
has a perfect matching. In zero-based original word
indices (A index, B index) it is

    (0,0),(1,2),(2,1),(3,5),(4,4),(5,6),(6,3).

Each pair is verified against all four ranks by the exact
native check. Thus the four-rank compatible maximum is 7,
and cannot even reach the area of the union. Yet

                  (2,1,4,10,3,0,9,7)

is a genuine physically valid shuffle of subsequences and
has shape (3,3,2), verified with the same all-interval
condition. Thus full physical interval dominance goes
strictly beyond pairwise rank-replacement rules. A general
virtual merge proof must use more than these sufficient
rules. Neither witness purports to be an Erdős–Szekeres
counterexample or to disprove the full virtual-budget conjecture.

## Primary attribution and dependencies

Schensted and Greene shape theorems as in the earlier
RSK-budget packet (SHA manifest
fddb42e94e86446739418a10e3c61f27f916382a2b0fb26658f0f04325f2e909).

D. Romik and P. Śniady, Jeu de taquin dynamics on infinite
Young tableaux and second class particles, Annals of
Probability 43 (2015), 682–737, Lemma 2.3 (explicitly
attributed therein to Schützenberger 1963), formulates
the finite first-letter recording-tableau deletion used
in Section 2. See the primary article
https://arxiv.org/pdf/1111.0575 (PDF p.17).
The new conclusion here is its exact physical interval bridge,
not the already classical jeu de taquin identity.

Previous minimal antichain and rank-tail proof packet SHA
091ea78aeef405077f62965a7b331b30abc59cffc765c356378ef59c502f0d7d,
and self-contained two-rank interval trim proof as cited
there. No larger stock-based or global ES theorem follows
automatically from this submodel.
