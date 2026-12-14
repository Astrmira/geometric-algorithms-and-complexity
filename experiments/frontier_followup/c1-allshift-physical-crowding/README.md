# Actual spherical crowding forced by unsupported spanning triples

This strengthens [geometric marker payment](../c1-allshift-marker-payment/README.md)
for actual three-dimensional balls. Use its common weighted label
sites, shift table, representatives, fixed nonflat markers, and
strict incidences. New witnesses need not have any listed address
or belong to the selected menu.

Fix a dyadic threshold k. At each target shift a, only record
nonflat cells of weights [εk/D,k/(εD)), where ε is as in that
proof. The competitor roster at a level consists of the
representatives of **all** these cells at this level/shift,
independent of the target. For a triple X,U,Y of recorded
target hits with representatives x,u,y and marker m of U,
write f=f_T for the physical interior power of the target and
set
```
 q_T(x,m,y) = max over z∈{x,y} of
       [ −f(m)/(f(z)−f(m)) ] ||z−m||² .
```
For integer B≥0 call the triple geometrically sparse if at both
endpoint levels there are at most B competitor representatives
other than the corresponding endpoint within squared distance
q_T(x,m,y) of m (closed radius). Alternatively use any original
menu payment from the linked theorem. A paid run means a
consecutive part of the recorded hit list all of whose triples
are paid by either method.

**Theorem.** In the linked estimate for heavy targets with at
most R paid runs, replace H by max(H,B,1), with all other
assumptions unchanged and RH, RB=o(D), G→∞. This applies
even if no coarser menus exist or every coarser trace misses
at least one endpoint of every relevant triple.

### 1. Exact artificial payment

Let r² be strictly above q but below the squared distance to
the (B+1)-st competitor at each endpoint level, with +∞ if too
few competitors. This open interval is nonempty exactly under
the displayed sparsity condition. Choose r² away from the
finitely many remaining representative squared distances.
The artificial form g(p)=r²−||p−m||² is positive at m.
There exists a positive target coefficient λ such that
g+λf is positive at x,y,m exactly when
```
  r²/[−f(m)] > max(0, −g(x)/f(x), −g(y)/f(y)).
```
Rearranging the two strictly positive denominator tests gives
exactly r²>q (r²>0 is automatic if q=0 and the interval is
used). Thus the virtual form has the requisite marker sign
and at most 2B other positives among graph vertices. Conversely,
if >B competing endpoint-level representatives lie within
the closed radius q, no ball centered at m can both yield this
strict payment and have ≤B competitors at that level. This
converse concerns marker-centered artificial balls only.

Add these edges as one extra graph group, applying the
random blocker-removal argument with b=2B. The ordinary
menu edge groups have their previous factor H·2^(2H+O(1));
the new group has factor 2^(2B+O(1)). Hence the fixed pivot
recurrence has coefficient at most C L (H+1)2^[2max(H,B)].
The same halved-span recursion and dyadic net merging prove
the stated estimate. For precision, this estimate is for the
class just defined on threshold-filtered lists. The original
flat, large and tail-shift purchases are still made first;
they do not have to respect these artificial witnesses.

### 2. A simultaneous inverse on physical locations

Use the grids G,H_j,R_j and ε of
[the nested-pack inverse](../c1-allshift-inverse/README.md).
In addition to the original purchases, at each j buy nets
for the paths admitting ≤R_j paid runs of the moderate filtered
list in the enlarged sense here, with B=H_j. In this use
ε=Δ^(-1/3) is held fixed, and the sampling bound is
O(WD²/(ε²Δ)) exactly as in the linked residual inverse.
This works because the altered recurrence still has
J=Θ(Δ), while (H_j+log L_j)(J+1)=o(sqrt(L_j H_j))
uniformly on the grid. The number of grid points times this
price is o(WD²). Consequently at all but o(D) of the dyadic
thresholds with the specified full-log cost, retain one
subfamily still requiring ≥cWD/(2k) such that **each path**
and **each grid point j** have at least R_j/2 vertex-disjoint
triples (integer rounding downward is harmless), where:

* no allowed coarser mixture can pay the triple, even with the
  target form; the simultaneous barycentric-variance witness
  of the linked theorem exists;
* the triple's fixed marker has within its normalized radius q
  at least H_j+1 competing a-cell representatives at one
  endpoint level. All counted competing cells are moderate
  and nonflat, since that is the fixed roster. Repeated
  multiplicity within one competing cell does not count;
* the triples occur in nonoverlapping consecutive spans of
  the recorded path, not merely arbitrarily placed on it.
  In particular the crowded endpoint levels used by distinct
  triples are different. There are at least
  floor(R_j/2)(H_j+1) **distinct cells missed by the target**
  among these close competitors, since at any one level the
  target takes exactly its own hit cell. Their total cell
  weight is at least floor(R_j/2)(H_j+1) εk/D.
  The geometric distance assertion is about the chosen
  representative sites, not about every label in a cell.

To see the last assertion, each bad triple with endpoint
positions i<k' defines its interval of possible cut gaps
[i,k'−1] in the ordered filtered list. A run partition is paid
if and only if its cuts hit every such interval, so failure to
partition into R_j runs implies a gap hitting number at least
R_j. The interval greedy theorem produces ≥R_j pairwise
disjoint gap intervals. Select alternate spans in their order:
two consecutive gap intervals can have their associated vertex
spans touching at one endpoint, but nonconsecutive intervals
give disjoint vertex spans. This proves the claimed local
geometric witnesses. No nesting across j is asserted.

This does not show that the necessary crowding cannot occur,
or solve free C1. In particular the normalized radius can vary
with each triple, and the opposing crowded endpoint level is
not common across triples or paths.

### 3. A nonvacuous rational control without any coarser balls

Take the same rational two-site per level placement as in the
linked geometric marker example, but only select the target
unit ball and omit every later test. At each level j, the
outside marker at (1+η)u_j admits the artificial ball of
radius ρ centered at the marker. It excludes every competing
nonfiltered site at either endpoint level, except that if a
coincident marker happened to occur at its own level it is
irrelevant (the levels are distinct). In this two-site toy
there are no competing moderate endpoint cells in the actual
filtered roster; including all sites at the endpoint levels
still gives zero blockers. The payment succeeds by
r²/[−f(m)]≥ρ²/(3η)>8/ρ and the endpoint ratios ≤8/ρ
(the distance to any endpoint is <2). The same gap conditions
are valid as long as a+G is in range. Thus the paid class is
strictly larger even with no useful menu certificates; this
example is not itself hard.
