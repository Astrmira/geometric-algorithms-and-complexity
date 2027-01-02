# Actual plane exactness from absence of one oriented cyclic triangle

## Definitions

Let the three strictly ordered actual score functions be a,c,d on roots, summing to zero at every root. Role 0 chains increase a,c; role 1 increase c,d; role 2 increase d,a. Assign arbitrary nonnegative real root-role weights, independently in each role. The direct body D is the union of origin-anchored boxes of compatible role-chain total widths (equivalently of all local capacity boxes at arbitrary cuts). The plane body D_plane restricts the cut coordinates to a+c+d=0, with inequalities inclusive at exact root score boundaries.

Call the following one orientation of a cyclic three-root order a positive cyclic motif. On three distinct roots labeled 0,1,2 by increasing a, require the c order 1,2,0 and the d order 2,0,1. The reverse-colored cyclic order is not forbidden by this definition.

**Theorem.** If an actual stock contains no positive cyclic motif, then D_plane=D, for arbitrary nonnegative real weights. More precisely, EVERY compatible triple of nonempty chains whose feasible cut box misses the actual zero-sum plane has a positive cyclic motif among its three first roots (if its upper cut sum is negative) or its three last roots (if its lower cut sum is positive).

## Cut box and endpoint calculation

Let x_r and y_r be the first and last roots of the selected chain in role r, respectively. Each selected chain is nonempty but need not have positive weight. Its three-compatible cut intervals are

  a in [a(y_2),a(x_0)],
  c in [c(y_0),c(x_1)],
  d in [d(y_1),d(x_2)].

These intervals are nonempty by compatibility, and all values are inclusive; choosing any cut in this box preserves all chosen chain members. Let

  L=a(y_2)+c(y_0)+d(y_1),
  U=a(x_0)+c(x_1)+d(x_2).

The attainable coordinate sums in the closed cut box are exactly the closed interval [L,U] (by coordinatewise interpolation). Thus it meets the zero-sum plane iff L<=0<=U.

First suppose U<0. Compatibility and chain monotonicity give

  c(x_0)<=c(x_1), d(x_1)<=d(x_2), a(x_2)<=a(x_0).

Comparing U to the zero-sum scores of x_0, x_1, x_2 respectively yields

  d(x_2)<d(x_0),
  a(x_0)<a(x_1),
  c(x_1)<c(x_2).

The three strict inequalities imply the three roots are pairwise distinct. Therefore strict score orders upgrade the remaining weak comparisons also to strict. The stage orders are

  a: x_2,x_0,x_1;
  c: x_0,x_1,x_2;
  d: x_1,x_2,x_0.

Renormalizing by the a order gives exactly 012,120,201, the positive cyclic motif.

Now suppose L>0. Monotonicity and compatibility on the last roots yield

  c(y_0)<=c(y_1), d(y_1)<=d(y_2), a(y_2)<=a(y_0).

Compare L to the zero sums of y_0,y_1,y_2. Respectively this yields

  d(y_0)<d(y_1),
  a(y_1)<a(y_2),
  c(y_2)<c(y_0).

Again the roots are distinct, and the stage orders are

  a: y_1,y_2,y_0;
  c: y_2,y_0,y_1;
  d: y_0,y_1,y_2.

This is the same normalized positive cyclic motif.

If the motif is absent neither sign obstruction is possible, so L<=0<=U. At an actual plane cut in this box, every selected chain remains within its corresponding local rectangle. Its entire weighted degree box is therefore contained in D_plane. The reverse inclusion is immediate from the definitions of local independent chain capacities and compatibility.

For clarity about degenerate widths: this argument handles every nonempty chain triple even if some side widths are zero. If one originally defines D using local maxima with one or two role chains empty, any two nonempty compatible partner chains extend to a third singleton (the elementary pair-extension lemma); a lone chain extends using singletons at its last and first roots in the next two roles, since its third score decreases along the chain. These extensions may have zero weight or positive weight, and their boxes dominate the original degenerate box. If all chains are empty, the origin is contained in the box of any three copies of one root. Thus the body equality applies to the full origin-anchored box union, as well as its positive part and volume, regardless of empty-chain conventions. Zero-width boxes have zero volume but do not invalidate the inclusion.

## Corollaries and sharpness

(1) A positive cyclic motif has local capacity at least two in EACH of the three opposing roles, with unit weights: at each of its three roots the other two roots lie in the local opposing rectangle of the corresponding role and form a role chain. Thus no stock with a single opposing forest can contain the motif. The actual one-forest condition consequently suffices for exact plane body equality for ALL arbitrary weights (not just monotone). Separately, combining with the proved monotone-role-width count gives the plane count conjecture in the one-forest class with arbitrary other two widths and monotone width along that opposing forest. Plane equality itself is unconditional on weights; count beyond that weight class is not inferred.

(2) In unit weights, the three edges of the motif are role-0 1->2, role-1 2->0, role-2 0->1. They meet cyclically at their shared endpoints, yielding (2,2,2). Therefore any actual thin stock (missing that tuple) has motif-free plane equality independently of any forest condition. This does NOT by itself prove the exact thin count.

(3) The orientation condition is sharp as a general sufficient pattern exclusion: take actual (a,b) roots (0,3),(1,0),(4,4) with c=b-a,d=-b. Their stages have exactly orders 012,120,201. The full D is [1,2]^3 in positive unit degrees, eight degrees. To achieve (2,2,2), each of the three unique length-two chains is necessary; their shared cut box is the single cut (a(1),c(2),d(0))=(1,0,-3), sum -2. Thus this maximal degree is missing from D_plane; the other seven are realized. The stock is in ordinary general position. The theorem is only a sufficient motif-avoidance condition for body equality: it does not claim that every occurrence forces strict inequality in a larger stock or every metric realization of the same motif.

More generally any degree feasible in the full body but absent from the plane body has a positive cyclic motif at one of the two witness boundaries in EVERY compatible witness for that degree, not just some witness. This is a precise localization of the potential volume loss. It suggests addressing plane-count compensation on genuinely cyclic motif configurations, rather than weakening the conjecture to forest stocks.

## Controls

Run `node check.js`. It generates 13,000 actual strict additive stocks n<=10, checks all ordered triples of candidate start/end roots satisfying the weak coordinate inequalities and independently tests the exact normalized motif whenever their sums have the prohibited signs. For every motif-free stock it compares the entire positive full degree set to the actual plane degree set by exact enumeration of all open-gap and exact-score cut patterns. Half the stocks have unit role weights and half independent integer widths including zero. The forest and thin exclusions of the motif are independently checked via local and global chain capacities; the sharp three-root example is replayed separately. This evidence does not replace the endpoint proof.
