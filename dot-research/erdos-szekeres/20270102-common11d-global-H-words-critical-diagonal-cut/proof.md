
# Global H-chain words, saturated-slab path normal forms, and a simultaneous critical-path cut

This packet establishes a new structural reduction for the original common-(1,1,d) angular table. The reduction is exact as a **sufficient deletion certificate**, not a proof that such a cut of the desired cardinality always exists. It handles the previously frozen all-m moving-omission ladder examples where deleting any raw beta row fails. It also gives a global chain decomposition usable without a periodic full angular lift.

## 1. The whole high-rank stock fits into a bounded family of monotone grid words

Use the standard general-position six sectors L+,M+,H+,L-,M-,H- and original bounds A,a,b, outer L/H cup capacities one, M cap d, chi<=K=A+a+b-d-2. As usual alpha(p) is the longest L/M cap ending at p, beta(p) is the longest H/M cap starting at p. We have the exact rotated rank formulas alpha+Hin<=a and beta+Lout<=b, where Hin and Lout are individual actual edge-existence markers.

Let
$$
 P^*=\{p:\beta(p)>d,\ \alpha(p)<a\},\quad
 R=A-1,\quad S=a-1,\quad T=\binom{R+S}{R}.
$$
Every point of P* has an actual outgoing H edge: a H/M cap of length >d must start with H, since an M-only cap has at most d edges. Consequently any incoming cup ending at p consisting of L/M edges has length <=A-1, because otherwise appending that actual H edge creates a forbidden A+1-edge cup. Every incoming L/M cap at p has length <=a-1 by the definition of P*.

For each real slope s (in the L/M range), let U_p(s) be the largest length of an incoming L/M cup ending at p with all slopes <=s, and let V_p(s) be the largest length of an incoming L/M cap ending at p with all slopes >=s. The former is nondecreasing in s, the latter nonincreasing. These definitions use the *whole stock*; intermediate cup/cap vertices need not be in P*. At the exact slope of an actual L/M edge p->q, both
$$
 U_q(s)\ge U_p(s)+1,\qquad V_q(s)\ge V_p(s)+1
$$
hold: the respective extremal incoming chain at p cannot have an edge equal in slope to p->q at its end by general position, so appending p->q respects strict monotonicity. Nonincident parallel edges cause no difficulty.

It follows that the integer grid states
$$
 z_p(s)=(U_p(s),S-V_p(s))
$$
are coordinatewise nondecreasing as s increases and belong to [0,R]x[0,S] for every p in P*. Include the values at every actual event (using the inclusive definitions), and the initial/final values with slope respectively before/after all L/M edges. Complete the path by unit horizontal and vertical steps, starting at (0,0) and ending at (R,S). Each consecutive actual state is coordinatewise ordered, so an arbitrary deterministic interpolation is valid. This gives a binary word containing R horizontal and S vertical steps, hence one of T possible words.

At an actual L/M edge p->q between two selected points, the actual states satisfy the strict mixed relation
$$
 x_p<x_q,\qquad y_p>y_q.
$$
They cannot lie on the same coordinatewise monotone completed path. Thus **each word class consists entirely of real H-comparable pairs**. All its points form one H chain in increasing x (and strictly decreasing beta), since H edges increase x and y-hx, and on each H edge beta decreases by at least one. The latter follows by prepending that H edge to any longest H/M cap from its head: two consecutive H slopes must decrease and H precedes M in cap order. The argument uses no full angular periodic lift, and no directional alignment conjecture.

In particular any actual H-antichain in P* has size at most T. Any beta row restricted to P* is such an antichain, hence has size <=T; if its size equals T, it contains exactly one point of each of the T words, in the same chosen global coding. For a=d+1 the coefficient of b in the original canonical count is exactly T:
$$
 W(A,a,b,d)=\binom Nd(xy+1)+\binom N{d-1}(x+y)+\binom N{d-2},\quad
 N=A+d-2,\ x=a-d,\ y=b-d.
$$
When x=1 the decrease W(b)-W(b-1) is C(N,d)+C(N,d-1)=T. Specifically A=a=3,d=2 gives the global six H chains, each full central row has one point from each, and W=6b-5.

## 2. True maximum H paths have a bounded type-run normal form on every full slab

A **full slab** is a consecutive interval of integer beta levels [j0,j1] such that every selected P* row there contains T points. Each word class has its own one point at every slab level. Let C be a longest H-only path between any fixed endpoints of the whole stock. Along each H edge beta decreases strictly. The part of C that is in the full slab and in P* is contiguous, except that the very first original point might not be in P*; every later path vertex in that slab has an actual incoming H edge, hence alpha<a, and all slab levels have beta>d by definition. The initial nonselected point, if any, is not included in the segment.

If two vertices p,q in this segment have the same word class, they can be joined inside the slab by the unique same-class point of every intermediate beta level. All these are actual H edges, ordered in the sequence from higher to lower beta, giving a real H cap of length beta(p)-beta(q). Replacing the corresponding part of C is legal: both joins are at the same vertices, and all consecutive H edges constitute a cap. Thus maximality forces its original length between p and q to be exactly beta(p)-beta(q). There can be no omitted rank between two appearances of the same type.

If the type occurs at two locations with other types between them, the replacement makes the intervening segment entirely of that type and does not change the path length. It strictly reduces the number of transitions between types. Iterate until no type repeats in separated runs. This gives a longest path with the same endpoints and same total length whose part in that slab has at most T distinct contiguous type runs. A rank-skipping edge in any original longest path separates disjoint word-type sets along the local slab prefix and suffix (otherwise a repeated type across it would allow the strict improvement just ruled out).

A deletion-compatible version is similar. If at most one point of each word type is deleted in the slab, a surviving longest path of the original length can be normalized using types split into the two sides of that deleted rank, or one side if no deletion. A repeated side-type can be replaced by its intact same-type segment, avoiding the deleted point. Maximality still forces equality of lengths, and transition reduction gives at most 2T contiguous side-type runs on the slab. No assertion is made for a shorter post-deletion optimum. This is a precise finite type-run reduction; the family of possible transition positions can still grow with b, as the actual previous moving-omission ladder demonstrates.

## 3. Union-critical H graph: an exact sufficient simultaneous deletion test

We recall the actual maximum-piece decomposition, and independently give the additional b-rank pieces. For x-ordered p<=q define H(p,q) as the longest H-only path length; U(p,q) as the longest ordinary cup length; C_LM(p,q) as the longest L/M cap length. A same-vertex path has length zero, and an unreachable entry is minus infinity. Each H path is a cap as noted above. The maximum convex size with given H-prefix endpoints u,w is
$$
 H(u,w)+Q(u,w),\quad Q(u,w)=\max_{z\ge w}\{C_{LM}(w,z)+U(u,z)\}.
$$
Indeed concatenating an H cap with an L/M cap yields an actual upper cap, and the cup between its x-extremes lies below their chord while the internal upper points lie above it. Thus their interior vertex sets are disjoint and give an actual convex polygon. Conversely every nontrivial convex polygon has this decomposition. If a size-K polygon occurs then its H prefix and remaining piece attain the indicated maxima, since otherwise replacement would yield size >K.

Let M_out(w) be the longest M-only cap starting at w. Every maximizing H/M cap from u consists of an H prefix to some w and an M tail, with
$$
 H(u,w)+M_{out}(w)=\beta(u).
$$
Conversely this equation realizes such an actual cap by the same strict slope concatenation. A rank-b rotated path occurs only at a root u with beta(u)+Lout(u)=b, and uses a maximizing H/M cap from u, optionally with the single outgoing L marker. If the H/M portion length were smaller, the total would be <b. The rank and polygon certificates both use ordinary real paths in the stock, not arbitrary rank-vector concatenation.

Construct a finite directed H graph G as follows.
- Include every endpoint pair (u,w) with H(u,w)+Q(u,w)=K (polygon type), and every pair with beta(u)+Lout(u)=b and H(u,w)+M_out(w)=beta(u) (rank type).
- For each such pair include every H edge p->q lying on some longest H path from u to w. This is the exact test H(u,p)+1+H(q,w)=H(u,w), with both terms finite. In particular the included edges are true Hasse covers of the H dominance poset; any extra point on a two-step H detour would contradict maximality.
- Mark every included u as a source and every included w as a sink. If u=w then the zero-edge path is included.

A vertex separator of every source from every sink in this union graph destroys **every actual maximal convex polygon and rank-b witness** which is present before deletion. This follows because each of their H-prefix paths is included in G, including all their choices with the same endpoints. Every post-deletion size-K polygon or rank-b witness would be a pre-deletion one, so none can survive. Therefore deleting such a separator reduces chi to <=K-1 and the rotated b rank to <=b-1; all other sector/directional bounds persist by heredity.

The converse is not claimed. A mixed path in G can combine paths for different pairs, so G may contain extra connections which alone are not original maximizing witnesses. One may fail this sufficient test and still find a valid true-geometric deletion.

The separator can be computed by the ordinary vertex-capacity path-cut dual: split each point into incoming and outgoing vertices joined by a unit edge if that point is eligible for removal, and a capacity larger than n otherwise; give all H edges and source/sink attachments capacity larger than n. The resulting integral cut returns exactly the smallest number of eligible points destroying all union-graph connections, or certifies that no eligible separator exists. The mathematical implication to actual geometry is as above; this is not a general complexity claim.

One natural eligibility range is central beta ranks with alpha<a. When a=d+1, if there is such a separator of at most T=C(A+a-2,A-1) actual points, the stock shrinks by at most W(b)-W(b-1). A hypothetical overweight stock remains overweight in the daughter original table with b and K lowered by one (provided b-1>=d+1). This is a valid induction step even if the separator is not a raw rank row, and even if its size is strictly smaller than T. For a=d+1,A=a=3,d=2 the desired cut size is six. The theorem alone does not show that the step is always available.

A scoped sufficient case for a cut of size T is when all involved positive-length H-prefix paths share one source u and have lengths >=L>d+1. The set of vertices at any fixed positive interior longest-path rank H(u,p)=j<=L-d-1 meets each of their paths. Along a longest path from u to its endpoint each prefix is longest, by concatenation. The layer is an H-antichain and every relevant vertex has an incoming H and more than d H edges remaining, hence is in P*. It therefore contains <=T relevant vertices. In choosing the layer one must restrict to vertices used by an involved path; no assumption that irrelevant vertices satisfy the high-rank inequalities is needed. A common sink gives the dual result by choosing a sufficiently high reverse H-rank with both endpoints excluded. More general source/sink combinations are the open case; unioning their distinct layers can be too costly.

## 4. Native controls and the failed raw-row strategy

Run the self-contained replay as node replay.js small, default, cut-small or cut-default. The word modes construct exact monotone codes from the physical L/M sweeps, compare every selected L/M edge with its two strict grid inequalities and distinct completed words, check every full beta row has every word once, and normalize actual longest H paths on their full slabs. The cut modes independently build all the critical polygon and rank H edges, compute the exact eligible cut, then remove the returned point set and recompute the original real convex maximum and b rank.

The default word controls comprise 50 canonical true integer word stocks, 3003 random actual valid tables and 18 explicit real omission ladders (31,693 points overall), with 16,021 selected physical L/M edge checks and 747 full-slab longest-path segments; 13 actual representative type-run replacements occur. The default cut controls comprise 45 canonical A=a=3,d=2 stocks with b=9..17 and different integer angular scales, plus 17 actual all-tight ladder equality stocks. The canonical min cut is exactly six in every control and the ladder min cut exactly two, with actual deletion verified. The prior ladder theorem states that every complete raw central row deletion fails to decrease chi in those ladders, so this new cut is a real diagonal repair, not a renamed row cut. A total of 2,266 actual maximizing endpoint pairs are covered by the exact union graphs and 304 removed points independently replayed.

The asymptotic cut-size bound <=T for arbitrary near-extremal original tables is not established by these controls. A globally shifted beta rank tight on every maximizing H-prefix pair is already false in a small unrelated seven-point stock; the present direct separator needs no such global rank equality. The proposed next problem is proving existence of a real separator of size T (or a differently certified simultaneous deletion) in the overweight regime, or finding a physical counterexample. No closure of the original common half-window cardinality is claimed.
