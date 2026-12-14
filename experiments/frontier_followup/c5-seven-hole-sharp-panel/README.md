# Seven holes are forced already on a 141-set panel

Let $P$ be the 16 integer sites in check.py. For any realization of this
spatial order type, up to simultaneous sign reversal and relabelling,
take any collection of unordered triples such that the convex hulls
of disjoint selected triples do not intersect. Then at least seven of
the **specific 141** five-sets encoded by U in check.py contain no
selected triple. The bound is sharp, even counting all 4,368 five-sets
and using only triples actually cut out by open 3D balls at P. This
is an optimum over the order type, not an assertion that every layout
with those signs attains it, or that other signs cannot improve on it.

Indeed, strict scores $a_T\cdot x+c_T-f(x)$ selecting each triple
exactly, with any common site lift $f$, suffice for the disjointness
condition: subtract the two scores. Open balls give such scores after
slight shrinking. For each five-set without a full triple, its complement
is an 11-site strong net at threshold three: a ball missing that net
but containing at least three sites can be perturbed and shrunk to a
full triple. This implies at least seven such nets. The lower bound on
misses also holds for balls at distinct-site limits: keep any finite set
of strict witnesses at nearby samples.

## Certificate

Number triples lexicographically 1 to 560, and five-sets lexicographically
561 to 4928 (these latter numbers in U are identifiers, not SAT variables).
An edge ij pierces triangle abc if i,j are strictly on opposite sides
of its plane and orientations ijab, ijbc, ijca agree: these are proportional
to barycentric coordinates at the intersection. Generate 17,886 distinct
negative binary clauses forbidding a triangle and a disjoint triple
containing such a piercing edge. Retain 12,875 clauses on the triples
appearing in U. For each panel member i (zero-based) require one of
its ten triples or the miss variable $a_i$, SAT index 561+i.

The at-most-six guard introduces variables $b_{i,j}$ at 702+6i+j,
$j=0,\ldots,5$, for at least $j+1$ misses up to i. Require
$a_i\Rightarrow b_{i,0}$, forward propagation from i−1 at fixed j,
increment from i−1 when $a_i$ holds and $j<5$, and forbid $a_i$
when $b_{i-1,5}$ holds. Omit terms with negative subscripts.
Actual prefix counts satisfy every implication whenever there are at
most six misses; conversely induction forces all true thresholds.
The 1,547-variable, 14,837-clause formula is refuted by RUP.

The physical upper bound uses just four-contact spheres on P. All other
sites are strictly inside or outside by integer determinants. Any choice
among the four boundary ties can be realized by infinitesimally perturbing
the affine part of the power (the four affine rows are nonsingular).
Every score selecting a triple gives positive squared radius. These
explicit traces already leave only seven uncovered five-sets, all in U.
No completeness assumption on sphere enumeration is needed.

Run `python3 -B -u check.py` with asserts enabled, g++ with C++17,
and python-sat==1.9.dev27. U and P are the input seed, with no randomness
in the checker. U was found by growing a panel from the seven misses:
on a feasible panel, omit a model's missed labels from the full covering
problem and add clauses of an inconsistent core. Minimality is not claimed.
Glucose4 with default options regenerates the proof, so the repository
need not store megabytes of learned clauses. FINAL.txt records hashes
of the original CNF (clause count then 0-terminated rows) and RUP additions
(0-terminated rows, deletion lines discarded), each newline-terminated.
The solver verdict is not trusted: verify.cpp checks every addition by
unit propagation from its negation, through the final empty clause.
All units persist; watches are only a speedup, with every falsified
nonpivot literal checked explicitly before an inference.
