# C7: a sharp linear law for affine-difference owners and cubic donors

## Theorem

Let the potential owner polynomials \(f_1,\ldots,f_m\) be cubics whose pairwise differences are affine (degree at most one), and let \(g_1,\ldots,g_n\) be arbitrary other polynomials of degree at most three. The whole-axis upper envelope of all these polynomials has at most
\[
                         m+n
\]
strict owner runs, even counting a run as split by an isolated non-strict tie. Here a strict owner run is a maximal open interval on which the same owner is strictly above every other polynomial in the bank. The bound is sharp for every \(m\ge1,n\ge0\), even for rational proper cubics.

In particular any bank of \(N\) full cubics and any selected affine-difference fiber of possible paired-run owners can supply at most \(N\) such owner runs, regardless of the other cubic shapes, offsets or local time translations. Every equal-width paired run in C7 uses a distinct old owner run by the disjoint-span condition, so a collection whose owners lie in a single such fiber has at most \(N\) pairs. This is a structural restriction on the owners, not an unconditional bound for all cubics.

## Proof

Subtract a common cubic from the bank; this makes all \(f_i\) affine and preserves every comparison. Their upper envelope
\[
 F(t)=\max_i f_i(t)
\]
is convex and piecewise affine. A line is strictly above each other line on an interval (intersection of half-lines), so the strictly winning owner lines yield at most \(m\) disjoint open intervals before donors are introduced. Coincident or permanently dominated owners never contribute a strict run; ties do not create additional strict intervals for an individual line.

Fix one donor \(g\). Its bad set is the closed semialgebraic set
\[
                         B=\{t:g(t)\ge F(t)\}.
\]
It is a finite union of closed intervals, possibly singletons or unbounded. Only a connected component \(J\) of \(B\) fully contained in the interior of one of the original strictly winning affine-owner intervals can increase the total number of owner runs after adding \(g\). Indeed, on any original owner interval, intersecting a previous surviving open set with the complement of a single closed interval touching an endpoint only trims or erases its components. An internal closed interval can split at most one previous component. The same global bad component, if it crosses an owner-interval endpoint, cannot split a component in that or any other original interval it meets. This argument also holds for isolated tie points.

There is at most one such internal bad component over all original affine-owner intervals. To see this, suppose \(J\) is one. On the surrounding original owner interval, \(F\) is an affine function \(\ell\), so \(g-\ell\) is a degree-at-most-three polynomial. The bounded connected component \(J\) of its nonnegative set is separated by negative values on either side within that interval. It contains an interior local maximum of \(g-\ell\) (including the possibility of a singleton zero-contact maximum). Hence some point of \(J\) has \(g''\le0\). A constant polynomial difference could not have such an internal component.

The set \(C=\{t:g''(t)\le0\}\) is a single interval, possibly empty, all of \(\mathbb R\), or a closed half-axis. On \(C\), the donor is concave and \(F\) is convex, so \(g-F\) is concave. Its nonnegative set on \(C\) is a single interval. Therefore all bad-set components meeting \(C\) belong to at most one global connected component of \(B\). In particular there cannot be two distinct internal components of the indicated kind.

Starting with at most \(m\) owner intervals, each of the \(n\) donors increases the total count at most one. This proves \(m+n\). The use of \(g\ge F\) rather than \(g>F\) is important for strict-run counting.

## Sharp rational construction

Let \(f_i(t)=2it-i^2\), \(i=1,\ldots,m\). Each line wins near its own integer time; the consecutive boundary between \(i\) and \(i+1\) lies at \(i+\tfrac12\). Owner 1 wins throughout \([1,5/4]\) (for \(m=1\) it wins everywhere). Let
\[
 a_j=1+\frac{j}{4(n+1)},\quad r=\frac1{20(n+1)},\quad
 g_j(t)=f_1(t)+r^2-(t-a_j)^2,\qquad j=1,\ldots,n.
\]
The closed intervals \([a_j-r,a_j+r]\) are pairwise disjoint and lie inside \((1,5/4)\), strictly within the original first-owner run. On each open interval \(g_j>f_1=F\); outside its closed interval \(g_j<f_1\le F\). At its endpoints the donor ties the owner. Thus the first owner contributes exactly \(n+1\) strict runs and every other owner contributes one. The donor interiors have unique strict winners as well.

Adding a common rational cubic term to all polynomials makes all of them proper degree-three polynomials while preserving the entire envelope. If desired, the donors can additionally have distinct leading coefficients: select one point strictly inside each of the \(m+n\) owner runs and each of the \(n\) donor intervals in chronological order. All comparisons there have positive rational margins. Add distinct sufficiently small rational multiples of \(t^3\) to the donors alone; the finite positive margins preserve this sampled alternation. Since the upper theorem still applies, it proves exact attainment of \(m+n\) strict owner runs, including in this proper-cubic perturbed bank. The companions implement these direct rational witness checks.

## Connection to the equal-width constant-offset problem

One natural way to force many equal-width pairs is to build an old envelope with owner lines (or a common cubic plus lines) interleaved with cubic donors, make horizontally shifted copies of the donor curves, and use vertical offsets to switch the donors to their shifted copies. A common horizontal translation adds only a constant difference to each line once the common term is ignored; this is why a single affine-difference owner fiber appears natural. If that switch reproduced the translated owner schedule, every owner run would keep its width automatically.

The theorem shows that this design cannot yield superlinear pairs. It bounds the number of old owner runs for every such bank independently of whether the offset switch can actually be made. With \(m\) owner labels and \(2n\) donor/copy labels, the bound is \(m+2n=N\); if only the \(n\) original donors can ever meet the old strict owner intervals, it improves to \(m+n\). Hence this does not challenge the monograph's \((3/2-o(1))N\) lower bound, which uses more general owners.

More generally, if all selected owners lie in \(k\) affine-difference fibers, applying the theorem to each fiber, treating every other label as a donor, gives at most \(kN\) selected old runs and at most \(kN\) marked pairs. This holds for any real coefficients and any distinct (or not) offsets; no genericity or algebraic independence is needed.

The genuinely unresolved case is many unstructured owner curvature profiles. The theorem cannot be applied by simply allowing the pair differences to be quadratic or cubic: the convex baseline in the proof comes from a common subtracted nonlinear part.

## Reproduction

Run `python3 check.py` (standard library). It verifies the full rational intervals and samples for several independent \((m,n)\) choices, and the strict physical winner samples after distinct proper cubic donor perturbations. Exact arithmetic only.
