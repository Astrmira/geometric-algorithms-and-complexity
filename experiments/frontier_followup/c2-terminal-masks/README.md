# Quadratic precision survives arbitrary constant-density column deletion

In the full q-ary product table with $q=2^{20}$, retain **any**
fraction $\alpha>0$ of its $q^{2m}$ leaf cells (queries), requiring
all row decisions in every retained cell. No geometric constraints
beyond ordinary open balls in three dimensions. Write b for the
maximum of m and the rational bit budget, counting either side
alone or both, in the conventions of
[the full theorem](../c2-terminal/README.md). Then
$$
 b(1+\log(1/\alpha))=\Omega(m^2).
$$
In particular the order remains quadratic at every fixed positive
density; at such densities the added floor m can be dropped.
This concerns missing **columns**, not holes within the retained
decision columns. We give the modifications of the full proof.

Suppose to the contrary $b(1+\log(1/\alpha))=o(m^2)$.
Then $\alpha=e^{-o(m)}$, $b=o(m^2)$ and we can choose
$1+\log(1/\alpha)\ll h\ll m^2/b$ with both ratios divergent.
The one-sided transfers apply column by column or row by row
to the retained predicates. Equal row traces may be left coincident;
none of the arguments needs distinct points without distinguishing
decisions.

### Collapse before conditioning

Fix a vertical prefix of length f, $f\le m/2$. For any pair
of a horizontal block I of height f and a vertical continuation t,
use only the horizontal labels of I retained at t. If the set
is empty the centre hull is empty. Otherwise any convex combination
still gives the same decisions on the contracted rows of heights
at least f, and a positive squared radius by the bottom hit.
Thus line piercing on **all** such pairs still costs
$e^{-\Omega(m)}$: exact grid hits of any prescribed projected
point give a sparse collinear transposed table as in
[the sparse theorem](../c2-long/README.md), with no dependence
on how many original columns supported a particular mixture.
Use the final grid argument of
[COLLINEAR](../c2-collapse/COLLINEAR.md) as in the full proof.

In applying the two projection tests, choose their disjoint-row
pairs independently of the vertical suffix. Count a failure only
on pairs $(I,t)$ where all tested rows contain at least one
retained label apiece, ensuring straddling in both projections.
The same dyadic-box lower bound on grid mass times the failure
indicator and the same unconditional piercing upper bound apply.
The union over all disjoint-pair choices therefore gives, with
the same exponential exceptions for sufficiently small a,
collapse on all nonempty proper descendant rows whenever I has
retained labels in at least two children. Indeed disjoint pairs
are on the tested list, and nested pairs can use a nonempty node
in a different child for subtraction. With just one nonempty
child, no collapse is needed for contraction.

Use the restricted U of [c2-long](../c2-long/README.md): count
proper descendants K with retained labels both inside and outside K
in I, testing only retained labels of I. If all retained labels
lie in one child, its U is at most the parent's by inclusion,
and other children have zero U. Otherwise the same witness-pair
argument gives the sum bound $5U(I)$. Every counted witness and
its comparison singleton is on the nonempty row list above.

### Selection and representative cost

Sample a vertical fibre of retained density at least $\alpha/2$
uniformly among those fibres, then a uniform retained path there.
The loss against the full population is at most $4/\alpha^2$, so
all exponential exceptions remain negligible. By the same density
estimate and entropy chain rule as in c2-long, with probability
at least .999 all visited densities exceed or equal $\alpha/2000$;
in expectation $o(m)$ positions have a child outside the conditional
probability range $[1/(2q),2/q]$. For the density estimate, the
maximal first bad prefixes are disjoint and together carry at
most $\alpha/2000$ of all horizontal leaves as retained labels.
For entropy, the conditional KL divergences from the uniform child
law sum in expectation to at most $\log(2/\alpha)$, and a failure
costs a fixed positive constant.

Use the windows and independent random positions of the full
theorem. At every chosen site **and one step above it** impose
the conditional child bounds. Thus all children have positive
U at the designated sites since densities are subexponential
and heights linear. For small-child U losses telescope with
the zero floor convention of c2-long and minimum-child probability
$\ge1/(2q)$ on these positions; this still loses $o(m)$ positions
in expectation. Sibling and pivot losses at most double. In
particular, the three-range Markov selection still has positive
probability. Nonempty proper descendants at all fitted nodes
used in the proof have retained labels outside them. The bend
proof, nesting (1) and ordering (2) therefore use only the
restricted scores and remain valid.

At f, exclude every pivot child containing **any** retained
path label that can fail both sides for **some** choice of one
retained representative per child. The same bound 4140 on the
interior excluded children holds: for two separated failures
use the right test of the left failure and the left test of
the right failure. Even if they use different representatives,
their extreme labels and the two designated representatives
are in the same strict rank order with the same slack; (2)
is valid across the two choices. Take g from all eligible
retained pairs. Hence (3) is available for every choice of the
representatives at each surviving pivot.

Fix a horizontal path, test positions, window list and orders
as before. At every recorded f and child sample one independent
uniform label within that child. For each surviving fibre, all
these representatives are retained there with probability at least
$$
 (\alpha/4000)^{O_q(m/h)}=e^{-o(m)}
$$
since $\log(1/\alpha)=o(h)$. By averaging fix the representatives
and keep a population of vertical density $e^{-o(m)}$. Record
the good sides at cost $O(m/h)$ bits. For the cloud at f use
all these chosen representatives at f and all earlier starts,
plus the fixed retained path anchor; all belong to the block
and are retained throughout the population. The cube chord
remains short relative to this cloud, and all earlier anchors
used for distance transfer are included.

The rest of the [single-label cap argument](../c2-terminal/README.md)
is unchanged. In particular no condition that **other** columns
share a common retained mask is needed: the actual mixtures
use only the common representatives and the path label, and
every designated comparison is a true decision there. The final
reveals are bounded under the full vertical law, not a law
conditioned on the representatives. This yields the contradiction.
