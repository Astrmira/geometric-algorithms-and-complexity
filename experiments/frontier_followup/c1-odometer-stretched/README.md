# A single rational odometer sequence for stretched-exponential thresholds

Fix any 0<η<1 and any 0<α<2/3. There is one bounded injective
sequence of rational sites in R³ and a countable family of
rational open unit balls all containing B(0,1−η), with the
following common-sample conclusion. For **every** consecutive
block of N terms, uniformly for all thresholds
```
                      1 ≤ r ≤ exp(c_α (ln N)^α),
```
the strong hitting number of r-heavy tests is at least
```
  Ω_α(N min{1, (ln N)^(1−α) ln ln N / r })        if α<1/2,
  Ω_α(N (ln N)^(1−2α) min{1,(ln N)^(1−α)/r})     if 1/2≤α<2/3.
```
Here c_α>0 is a constant, N sufficiently large, and the
sequence is allowed to depend on α. In the upper branch
and at large r the normalized factor is
(ln N)^(2−3α), still diverging. This is not an iid assertion,
does not retain the full logarithm on these ranges, and
does not reach polynomial thresholds. The same sequence can
retain the earlier double-log bound at **all** thresholds
and full-log bound at all polylogarithmically small thresholds
covered by [the old deterministic odometer](../c1-compact-odometer/README.md),
by keeping its earlier finite banks. No efficient bit bound is
claimed.

## 1. One local instance and isolated small groups per parent

For a D-bit parent put b=floor(D^α), H=2^b, and
q=floor(D/(32b)). Apply [the stretched exchange proof](../c1-exchange-stretched/README.md)
with q rounds if α<1/2, or
[the small-budget variant](../c1-exchange-depth-budget/README.md)
if α≥1/2. The proof there depends only on the ambient
budget 2^(8qb) and the comparison q/b, not the earlier
choice of q as the *largest* feasible depth. More
formally one may use that proof with external target
size N'=2^floor(D/4), whose depth is floor(floor(D/4)/(8b))
=q. Do not fill the target size N' in this local step:
use its actual retained-label table. If its size is m,
it lies between H^(8q)/(2H) and 2H^(8q)/H and in
particular m≤2·2^(D/4). Its simultaneous lower bounds
for 1≤r≤c₀qH are, respectively,
```
 Ω(m min{1,q s/r}),    s=floor(min(b,log₂(q/b))/4)=Θ_α(log D),
 Ω(m min{1,q/b} min{1,q/r}).
```
The finitely many small D can be arbitrary placeholders.

Fit floor(2^D/m) disjoint **whole copies** of this local
table into a parent's 2^D child slots. Fill the remainder
by giving at most one extra actual child to each of some
retained inputs in these copies. Each whole copy is a
group of m…2m consecutive slots, all retaining the
table's signs. The intervals of slots for different
copies are disjoint. This grouping does not require
selecting many unrelated random tables simultaneously:
reuse the same one local successful table in every
group at this D. In particular no high-input subtable
independence or union bound is needed.

The exact rational unit-ball realization isolates any
number of groups by a new lowest identity digit naming
the copy, unchanged in its queries; see
[stretched exchange §4](../c1-exchange-stretched/README.md).
Within a group, distinct axial-coordinate rational
factors in arbitrarily small neighborhoods of cloned
input sites preserve every strict sign simultaneously.
This is also a placement by private tangent spheres:
all sites have radial directions on the unit circle,
and distinct axial coordinates; the unit sphere
centered on the cylinder axis at one site's axial
coordinate is tangent there and excludes every
other site in the finite patch strictly.

## 2. Put the groups on an existing exact time calendar

Use an additional bank of eight odometer trees.
The j-th tree, j=0,…,7, uses depth lengths
D_i=(8+j)2^i, with previous bit sum p_i=D_i−(8+j).
Use 8 roots if only the new claim is desired; use
32 roots (and placeholders where needed) if keeping
the old 16-root near and far banks as well. Each root
and parent is one residue class of the time index;
at the generation with p previous bits there are
P=2^p parents in the selected root tree. The next
index bits visit its 2^D children in increasing
cyclic order whenever the parent is visited.
Use the contiguous table-group slot order of §1.

The private-tangency gluing of
[the old odometer §2](../c1-compact-odometer/README.md)
applies with arbitrarily small patch sizes and
rational orthogonal alignments. In detail the site
with slot zero can be made to coincide exactly
with its parent; every child occupies a disjoint
closed neighborhood inside the parent's neighborhood,
all earlier query signs persist on the descendants,
and private child tangent centers strictly exclude
all other neighborhoods at that depth. These choices
are possible by working with one finite depth at a time
and making perturbations smaller than its finite strict
margins, with diameters tending uniformly to zero.
Starting all root sites near (0,1,0) and their private
centers near the origin, impose a summable allowance
for changes of centers so every test center has
norm <η. Thus every rational unit test contains
B(0,1−η), and every site reached by an eventually-zero
address is exactly a finite rational site. Distinct
nonnegative integer indices eventually separate, so
the resulting rational sequence is injective and
bounded. No perturbation scale is required to work
simultaneously without the depth induction.

Write z=log₂ N. As in the old proof, one calendar
tree has a generation with
p+0.4D≤z≤p+0.8D, when N is large. Successive possible
D's have ratio ≤9/8 and 1.4(9/8)<1.8; the p−D offsets
are bounded. Thus D=Θ(log N). Let R₀ be the fixed
number of roots. In any length-N interval of indices
a parent is visited exactly floor(N/(R₀P)) or its
ceiling, and its child slots visited during this
interval form a single consecutive cyclic run of
that length. In the chosen generation that length
is Θ(2^(z−p)), hence at most 2^D and much larger
than 2^(D/4). It therefore has no repeated slot.
Deleting the at most two partial table groups at
the ends of its cyclic run loses at most 4m=O(2^(D/4))
visits, leaving at least half its visits in complete
groups. If a run wraps, the same statement holds on
the slot circle cut only at its two run boundaries.

In every complete group, each retained input has at
least one actual visit and at most two. All its local
r-heavy retained-input tests are consequently r-heavy
on the block, and still exclude every other group
and parent. Any strong net on the block projects
separately to a strong net on each such retained table.
The total retained-label counts over the complete
groups are Ω(N), summing over all parents in the
chosen root (that root has approximately N/R₀ visits).
Thus the local bounds sum to the stated ones because
D=Θ(log N), q=Θ_α(D^(1−α)), and qH exceeds
exp(c_α(ln N)^α) for appropriate fixed c_α.
For α≥1/2, min{1,q/b}=Θ_α(D^(1−2α))
including the constant case at α=1/2.

The old near and far banks, if kept, merely see the
constant R₀ replacing 16 in their visit rates; their
proofs have the same margins. The construction is
valid for arbitrary consecutive index blocks, not
just prefixes. A Haar-distributed 2-adic starting
address also makes this a stationary ergodic process
with the same deterministic block bounds, as in
the old odometer; its sites need not be rational
and the process is not iid.

Run `check.py` for finite root-residue, cyclic group
and calendar arithmetic. The local exchange existence
proof and geometric sign transfer are the linked
results, not an experiment on astronomical tables.
