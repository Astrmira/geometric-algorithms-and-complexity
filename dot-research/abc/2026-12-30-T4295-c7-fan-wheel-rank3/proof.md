# Sharp DS3 fan/wheel transition capacity and affine-rank-three cubic upper bound

## Theorem 1: exact transition capacities

Let W be any order-three Davenport–Schinzel word on the
available labels c,v_1,...,v_d, with adjacent different
labels. Labels need not all occur. For an unordered pair
xy let its transition weight w_xy count actual neighboring
occurrences of x and y in W (either orientation). Count only
edges of the graph consisting of center c joined to every
rim label, and either a rim path v_1...v_d (fan) or the
corresponding rim cycle (wheel).

The exact maximum counted transition weight is

```
fan:   4d−1   for d≥1,
wheel: 4d     for d≥4,
       11     for d=3.
```

The word may have other uncounted adjacent transitions.
The bound does not assume that it is a walk in the fan
or wheel. In fact explicit words using only the specified
edges attain the bounds.

## 1. Center gaps and general edge caps

If c is absent there are no spoke transitions and each
rim edge has weight at most three; the bounds follow.
Suppose c occurs. Between its consecutive occurrences are
g nonempty interior gaps (g+1 occurrences of c). There
are also two exterior pieces before the first and after
the last c; let r∈{0,1,2} be the number of nonempty
exterior pieces. Then the total spoke weight is exactly

```
S=2g+r.
```

Let I be the labels appearing in an interior gap.
The inner-gap alphabets are pairwise disjoint: appearances
of x in two distinct inner gaps would yield c x c x c.
Also an I-label cannot appear in both exterior pieces:
together with the inner appearance there would be
x c x c x. Let E be the remaining rim labels, including
any absent label, and put e=|E|. Write

```
s=|I|−g,    d=g+s+e.
```

Thus s counts the total extra labels beyond one per inner gap.

Every transition weight is at most three, by the DS3
pair-run bound. A rim edge between two I-labels from
different inner gaps has weight **at most two**. Indeed
its endpoints have no common inner gap, and may share
at most one exterior side. If there are counted transitions
between them, all occur on that shared exterior side.
The pair projection on their two distinct inner gaps
has two runs, so at least one additional run outside
the shared exterior projection. Hence the exterior
projection has at most three runs and at most two
actual adjacent pair transitions. If they do not share
an exterior side, their weight is zero.

Use cap two for these edges, and cap three for every
rim edge within an inner group or incident to E.
For a rim path, there are at most s edges internal to
inner groups: each group induces a forest on its labels,
with at most |group|−1 edges. For a rim cycle the same
holds unless one inner group includes the entire rim.
In that exceptional cycle case g=1,e=0,s=d−1, and
S≤4, R≤3d give S+R≤4d immediately for d≥4.
The wheel d=3 follows separately from λ₃(4)=12.
Henceforth exclude this already settled exceptional case.

There are at most 2e rim edges incident to E. More
precisely the deficiency from 2e is at least b, the
number of rim E-E edges, plus the number of E rim
path endpoints (degree deficits); for a cycle this last
number is zero. This follows by summing E-vertex
rim degrees and subtracting the double-counted E-E
edges.

Writing R for the total rim transition weight gives
the preliminary caps

```
wheel: S+R ≤ 4d−s+r,
fan:   S+R ≤ 4d−2−s+r.
```

Indeed R≤2d+s+2e on the wheel and
R≤2(d−1)+s+2e on the fan. The proof below accounts
for the possible one- or two-unit excess in these
preliminary bounds.

## 2. The exterior-label three-edge restriction

Let z∈E have two distinct inner-label rim neighbors x,y.
At least one of w_zx,w_zy is at most two.

To see this, suppose w_zx=3. All its adjacent pair
transitions lie in the single exterior side where x
may appear. Those three adjacent transitions exhaust
all four runs in the x/z projection. If the side is
left, because x still occurs in its inner gap, the
four runs must start z and end x: z x z x.
There can be no later z (it would make the fifth
run), hence z appears only on the left side.
Moreover the third actual adjacent transition is from
the **last occurrence of z** to x. The right case
is the reversal: z occurs only on the right side
and its first occurrence is immediately preceded by x.
If w_zy were also three, it would have to use that
same unique last (or first) adjacency of z with y,
impossible. This argument also shows individually
that an exterior-only z occurring on both exterior
sides cannot have weight three with an inner label.

Relative to the preliminary caps, call any reduction
in total weight a deficit. An E-E rim edge contributes
at least one deficit from the incident-edge count,
as does an E rim-path endpoint. If an E-vertex
has two I neighbors, the preceding restriction
contributes at least one edge-weight deficit. When
several E-vertices are isolated from other E-vertices,
these deficits use distinct E-I edges and can be
summed independently.

## 3. Finishing the fan bound

The preliminary fan cap already proves 4d−1 unless
s=0 and r=2. In that case all inner gaps are singletons,
both exteriors are nonempty, and one deficit suffices.

If E is nonempty, an E-E adjacency or E path endpoint
gives the deficit. Otherwise every E label is an
internal isolated E-vertex with two I neighbors, so
the exterior-label restriction gives it.

If E is empty, the inner labels occupy at most one
exterior side each and both sides occur. Since the
rim path is connected, some edge joins an I-label
appearing left to a label not appearing left.
They belong to distinct singleton groups and have
no common exterior side. Their weight is zero versus
cap two. This gives the needed deficit. The one-rim
label d=1 case is just the pair bound three.

## 4. Finishing the wheel bound

The preliminary wheel cap already gives 4d unless
s<r≤2. If r−s=1 we need one deficit; if r−s=2
necessarily s=0,r=2 and we need two.

### One-unit cases

If E is nonempty, an E-E edge gives one deficit, or
if no such edge exists any E-vertex has two I neighbors
and the exterior-label restriction gives one.

If E is empty and s=0,r=1, all interior gaps are
singletons and there is only one nonempty exterior.
The exterior word on its inner labels is order two:
a four-alternating pair would extend to five by the
inner occurrence of one of those labels. Thus the
exterior length is at most 2d−1, yielding at most
2d−2 rim transitions; the interior singleton gaps
have no rim transitions. This saves at least two
against cap 2d. If E is empty and s=1,r=2, both
exterior sides contain inner labels. At least two
rim cycle edges cross from the set appearing left
to its complement. At most one such edge can be
internal to an inner group (s=1); the other joins
distinct groups with no common exterior side, giving
weight zero instead of two. One deficit again suffices.

### Two-unit case: s=0,r=2

If E is empty, both exterior sides have labels and
the rim cycle has at least two edges crossing the
left-side membership cut. All inner groups are
singletons. Each such edge has weight zero versus
cap two, more than sufficient.

If |E|≥2 and there are at least two E-E rim edges,
their incident-edge deficiencies suffice. If no E-E
edge exists, each E-vertex is isolated and the
exterior-label restriction gives at least one
distinct deficit per E-vertex. If precisely one
E-E edge exists and |E|≥3, there is an isolated
E-vertex outside its endpoints, yielding a second
deficit in addition to the incident-edge one.

It remains to handle the two small E sets:

* |E|=1. Its E-vertex gives at least one edge
  deficit by the exterior-label restriction. If any
  I-I edge has weight below two, there is already
  a second deficit. Otherwise the remaining I path
  is connected and every successive pair has weight
  two. Inner groups are singleton, so all I labels
  must appear on the same exterior side. Because
  both exterior pieces are nonempty, the sole E
  label appears also on the opposite side. Then
  neither of its two I-edges can have weight three,
  by section 2. Both have weight at most two,
  giving two deficits.

* |E|=2 with exactly one E-E edge (the two E
  labels are neighbors on the cycle). Their adjacency
  gives one incident-edge deficit. Suppose no
  additional deficit exists. All I-I path edges
  must then have their cap two, and both boundary
  E-I edges must have weight three. The remaining
  I path is connected (when it has a single vertex
  the same conclusion is immediate), so all I
  labels appear on the same exterior side. The
  weight-three boundary rule forces both E labels
  to appear only on that same side. This contradicts
  r=2. A further deficit is thus unavoidable.

This completes every case and proves the wheel upper.

## 5. Sharp words for every rim size

For the fan, use the exterior out-and-back rim path

```
v_1 v_2 ... v_d v_(d−1) ... v_1
```

followed by

```
c v_1 c v_2 c ... v_d c.
```

For every rim pair x,y ordered as in the first forward
path, the exterior projection is x y x and the inner
sequence gives x then y, hence at most four total runs.
For c and any rim label the projection is at most four
runs. Thus this is DS3. All transitions use fan edges.
Its length is 4d, so its transition weight is 4d−1.

For the wheel d≥4, partition the circular rim into
two consecutive arcs L=v_1,...,v_l and
R=v_(l+1),...,v_d with l≥2,d−l≥2.
The left exterior is the out-and-back path on L
starting at v_1; the right exterior is the out-and-back
path on R starting at v_(l+1).
The first interior group is the four-run alternating
word v_1 v_d v_1 v_d, and the last interior group
is v_l v_(l+1) v_l v_(l+1).
Between them use singleton groups from the remaining
left labels in increasing path order and the remaining
right labels in decreasing path order (interleave these
two lists while preserving each order).
Separate every consecutive group by c, and put c
between each exterior and its neighboring group.

Pairs of left labels have exterior projection x y x
followed by inner order x,y, so at most four runs.
Pairs of right labels have the reversed inner order
followed by their right exterior projection, again
at most four. A cross-side pair x,y from different
groups has x before its inner occurrence and y after
its inner occurrence, so whichever inner order applies
it has at most four runs; within a size-two group
its four-run burst already starts with its left label
and ends with its right label. The center with each
rim label also has at most four runs (one inner
group and one exterior side). Thus this is DS3.

The two exteriors total 2d−2 letters; the inner
groups total d+4; the center separates g=d−2
groups, hence contributes d−1 occurrences. Total
length is 4d+1, all transitions are wheel edges,
and the transition weight is 4d. At d=3 the wheel
is K4, with known sharp DS3 length 12.

## Theorem 2: consequence for affine-rank-three cubic envelopes

Suppose the bank is of the form

```
p_i(t)=p_common(t)+a_i f(t)+b_i g(t)+c_i h(t),
```

with templates of degree at most three. Let n be its
number of available distinct extreme coefficient
points in R³. For n≥4 a full-dimensional simplicial
convex-hull realization has the upper bound

```
M ≤ 6n−11−ceil(n_3/4),
```

where n_3 is the number of degree-three vertices in
its 1-skeleton, provided actual winner switches are
simple two-label edge transitions. In general, without
any genericity assumption, the universal bound is

```
M ≤ 6n−11.
```

The latter also covers lower affine rank and follows
by a small generic rank-three perturbation. The cases
n≤3 have the earlier exact unrestricted bounds,
so no negative or vacuous small-size formula is needed.

Proof. For a generic bank, a real switch between two
strict winners occurs on a two-vertex exposed hull face,
hence along a hull edge. Since pair differences are
cubics, its actual switch multiplicity is at most three.
Let W=total actual switches. The 1-skeleton of the
simplicial convex 3-polytope is a sphere triangulation
with Σ deg=6n−12.

For a vertex u of degree d, its incident spokes and the
rim cycle of its link form precisely a wheel. Restrict
the global DS3 word to those d+1 wheel labels and
compress neighboring duplicates. Any original adjacent
distinct pair of retained labels remains a distinct
boundary after restriction/compression, so the
original wheel-edge transition weights are no greater
than the counts in that restricted DS3 word.
Theorem 1 therefore gives spoke-plus-link weight
≤4d, or ≤11=4d−1 for d=3.

Sum this inequality over all vertices. Each actual
edge switch is counted twice as a spoke (at its two
endpoints), and twice as a link-rim edge (at the two
opposite vertices of its incident triangular faces).
Thus

```
4W ≤ 4 Σ degree − n_3 = 24n−48−n_3.
```

The stated run bound follows by adding the initial
winner and using integer rounding.

Nonvertices cannot uniquely win under the support
functional and may be discarded. For nongeneric
inputs choose one strict probe from every original
compressed winner run. All finitely many strict
comparisons survive sufficiently small perturbations
of the three templates and the extreme coefficient
points. Generic full-dimensional simplicial hulls
are dense (for n≥4), and original extreme vertices
remain extreme after small perturbation because they
admit strict supporting directions. Also simple pair
roots and absence of simultaneous three-label
polynomial ties are generic: for any independent
pair of coefficient differences the two associated
template combinations can be freely varied, so their
resultant is not identically zero; the finitely many
discriminant/resultant exclusions are proper
polynomial-zero sets. Perturb into that generic
complement, apply the universal bound and use the
unchanged strict probe sequence. This transfers the
inequality to lower-rank and degenerate original
banks without asserting its particular degree-three
correction for a different hull.

As a direct consequence in the original C7 marked-pair
problem, if the old cubic bank has affine coefficient
rank at most three, then the number of paired windows
with any subsequent labelwise constant offsets is at
most its number of finite old winner runs. It is
therefore linear, bounded by 6n−11, and by 6n−13
when the old polynomial functions are distinct so
the two unbounded tail runs are separate and cannot
be paired. If duplicate old polynomial functions
prevent a unique strict tail winner, retain the first
unconditional bound. The new bank need not have
rank three. This is a restricted old-bank result,
not the unrestricted rank-four marked-pair conjecture.

## Independent controls

The generic analytic theorem is not dependent on a
finite scan. The supplied checker nonetheless enumerates
all 12,401 canonical DS3 words of lengths at most 12
over up to five active labels, and tests all center
choices and all rim orders, including some extra absent
labels. It makes 2,869,484 direct fan/wheel weight
comparisons and finds no violation.

It also verifies the explicit sharp fan words for d=1
through 50 and sharp wheel words for d=4 through 50
against the original five-alternation predicate and
actual transition weights (44,190 pair comparisons).
All 97 constructions match the exact capacities.

The separate optional native finite inventory enumerator
uses the original complete survivor DP and independent
Held–Karp rim path/cycle optimization. For available
n=4,...,8, the exact maxima (fan,wheel) are
(11,11),(15,16),(19,20),(23,24),(27,28),
matching the analytic theorem, with each tail pruned
only when the remaining total transition count cannot
beat either optimum. Its output includes the full
2,761,039-word final n=8 layer. The analytic proof
does not depend on this costly optional control.

Run `node check.js` for the direct independent proof
controls. Optionally compile `check-finite.cpp` with
C++20 and run it for n=4,...,8 with cap 4, matching its
recorded per-layer counts and witnesses.
