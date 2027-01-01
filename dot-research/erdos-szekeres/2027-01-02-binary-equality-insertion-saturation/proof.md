# Binary-price equality tables are fully insertion-saturated

Use actual planar general-position Q with n labels and the weighted path-dual notation D(Q,t), S=sum_i 2^(-t_i). Define D^-(Q,t;p) for a GP insertion p with distinct x as the maximum on written paths using only old paid labels, but evaluating every cup/cap rank on the augmented actual stock, as in the preceding equality-insertion-saturation packet. This theorem is genuinely stronger than the known weighted inequality restricted to these price values, because a new point p may need an arbitrarily high price.

**Theorem.** If all old prices t_i belong to {0,1} and S=D+1, then D^-(Q,t;p)=D+1 for every GP insertion p.

We use the known weighted path-dual inequality on any stock whose nonnegative integer prices are at most one. This follows from the small-price range (indeed prices at most four) in main path_dual.md and stretch.md using the 17-point theorem. We do not assume the unrestricted weighted conjecture.

## Tight graph and deprice step

Let z=#zero-price labels and #positive-price labels=2m. The positive count is even because S=z+#positive/2=D+1 is integer. Thus n=z+2m and D=z+m-1=n-1-m.

Assume a nonsaturating insertion p, so D^-=D. Every positive-price old label lies on some optimal path of Q: otherwise dropping that label's cost from 1 to zero would increase S by 1/2 without increasing D, contradicting the already known small-price inequality on Q. More explicitly, every nonmaximal paid score is integer <=D-1, and its price decrease is at most one, so D would be unchanged. Any optimal old path still has exactly net D after unselectable insertion, since ranks cannot decrease and D^-=D. Thus each positive label is active on the augmented tight graph as well.

Form the canonical prefix potentials E_i and all zero-slack forward connector arcs on the old paid labels, using full augmented ranks but forbidding p as a written label:

    E_j=max(u_j, max_{i<j, i old}(E_i-t_i+H_ij-1)).
    sigma_ij=E_j-E_i+t_i-H_ij+1 >=0.
    sigma_source(i)=E_i-u_i >=0,
    sigma_sink(i)=D-E_i+t_i-v_i >=0.

Every old-selected path's net augmented score is D minus its total slack by telescoping. A path is optimal iff all its slacks are zero. Reachability using zero-slack connectors is a partial order on the positive labels (always strictly increasing x between distinct labels). Because each positive label is on an optimal path, any chain of such labels can be simultaneously included in one optimal path: concatenate directed zero-slack connectors from consecutive chain labels, a tight prefix to the first, and a tight suffix from the last. All chronological x intervals are disjoint, so this is a legitimate paid path, may include other old labels, and has total slack zero.

For **m>=2**, the 2m positive labels cannot be a chain in this partial order. Otherwise some optimal old-selected path in the augmented stock contains all of them. Its raw L value is D+2m=n-1+m>n. But every path on an actual stock of n+1 points has L<=n: for each connector H_ij<=number of stock points in its closed x interval (a cup and cap with common endpoints have disjoint internal points on opposite sides of the chord), and free incoming/outgoing endpoint ranks are bounded by their available points. Sum over the disjoint x intervals gives at most number of stock points minus one. This contradiction leaves an incomparable positive pair a,b.

Drop both their prices from 1 to zero, holding all other prices fixed. Any old-selected path using only one of them gains at most one. A path using both has at least one connector of positive slack between them, since they are incomparable in zero-slack reachability. Its old augmented net is <=D-1 and gains two, hence still <=D+1. So the new unselectable augmented maximum is at most D+1. On the original Q the new mass is S+1=D+2, with all prices still binary; the known small-price inequality forces new D(Q)>=D+1. Monotonicity under unselectable insertion then shows that both maxima equal D+1. The new old price table is again an exact equality, p is still nonsaturating, and its parameter m has decreased by one. This is a true induction preserving actual geometry and all prices on the remaining old labels.

## Base m=0

Here all old costs zero and the full old selected path has raw score D=n-1. Inserting p as unselectable between two consecutive old written labels increases that H from two to three, or before/after all old labels increases the corresponding endpoint u/v from zero to one. Thus D^-=D+1 directly, also for a singleton.

## Base m=1

The two positive labels are a<b in x order, all other old labels are zero, and D=n-2. The paths selecting all old labels except a, and all except b, are both tight: omitting just one label never decreases raw score from n-1. If the omitted point is between two selected neighbors, H on the triple of two endpoints and this point is three; if at a free end, the single extra endpoint edge is counted. In either case the paid cost of the remaining path is one.

For p to fail to lift each of these two tight paths, its x must lie inside the respective open x interval containing the one omitted point. Anywhere else the affected connector has no old intermediate point, hence H increases from two to three; or a free endpoint rank goes from zero to one. The two respective omission intervals intersect only if a,b are consecutive old labels (otherwise a selected old point separates them); in the consecutive case their intersection is exactly x_a<x_p<x_b, even if an omission is the first or last old label. Thus assume a,b consecutive and p between them.

Let l be the old predecessor of a if it exists and r the old successor of b if it exists.

* Both l and r exist. The old path selecting all zero-price labels but neither of a,b has sole affected old rank H_lr on the four consecutive old points l,a,b,r. If these four are convex, H_lr=4 and its raw score n-1 would exceed D=n-2 at zero cost. Thus they are nonconvex and H_lr=3 (every triple with x endpoints is convex), so this zero-only path is tight. Nonsaturation of the tight path omitting a forces the four points l,a,p,b nonconvex: their H over the same connector l to b must stay three. Nonsaturation of the tight path omitting b forces a,p,b,r nonconvex. By the elementary ES(4)=5 theorem, among l,a,p,b,r some four points are convex. This cannot be any of those three nonconvex four-subsets (omit r, omit l, omit p respectively); it must omit a or b, hence includes l,p,r. This raises H_lr to at least four in the augmented stock, lifting the tight zero-only path, a contradiction.

* l absent and r exists. The zero-only old path starts at r; its incoming cup on a,b,r has rank at least one, and if rank two its raw score would be n-1>D. Hence u_r=1 and the zero-only path is tight. Its incoming rank must remain one in the augmented stock under nonsaturation. This says all three triples a,p,r; p,b,r; a,b,r are strict caps. The tight path omitting a starts at b and has old incoming cup rank one (on a,b); to remain unchanged, triple a,p,b must be a cap. Thus all four triples of a,p,b,r are caps, in particular these four points form a strict cap and are convex. But the tight path omitting b has connector from a to r on old triple a,b,r; nonsaturation would require H_ar to remain three, impossible on the convex augmented four points. Contradiction.

* r absent and l exists. Apply the preceding argument after mapping (x,y) to (-x,-y) and reversing x order and every written path. This transformation exchanges strict cups and caps, incoming u and outgoing v, and preserves the score L and prices.

* Both absent. There are only the two old points a,b, D=0. One of the two triples a,p,b is a cup or cap (GP); this raises the incoming u_b or outgoing v_a of the corresponding tight singleton. Equivalently use the universally known D=0 rank Kraft bound.

This proves the base and induction, so arbitrary insertion is saturated for every binary equality table. In particular, in any smallest-stock counterexample to the unrestricted weighted conjecture, removing a maximum-price label gives an equality table (previous dyadic theorem); that table cannot have only binary prices. Such a counterexample must therefore have at least two labels of price >=2. No claim that this proves equality saturation for arbitrary prices.

## Exact controls

The independent verifier exercises the tight graph, incomparability price reduction, exact two-positive base, all-zero base, and finite arrangement insertion samples on binary equality stocks, as well as non-equality unraised insertion controls for the deprice lemma. These are verification of the structural reasoning, not the general proof itself.
