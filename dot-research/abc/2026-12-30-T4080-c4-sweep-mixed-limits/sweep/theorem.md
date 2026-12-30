# Generic angular sweep realization and stronger finite-order threshold-two lower bounds

## Results

This is a strict geometric lower construction for the ordinary C4 fixed-congruent ellipse on a unit circle. Fix kappa>1, 0<Z=(a²-kappa^-2)/(1-kappa^-2)<1 and limiting positive angular shift sigma=2 arcsin(sqrt(Z)) in (0,pi). Let T_2 be worst full strong point-net size for threshold two over n unit-circle labels, with either strict or closed range convention.

* If sigma/(2pi)=p/5 in lowest terms (p=1 or 2), then

      T_2(n;kappa,a) >= (8/11)n - O(1).

* If sigma/(2pi) has finite order q>=6, or is irrational, then

      T_2(n;kappa,a) >= (13/18)n - O(1).

The previous planar-core upper 3n/4+O_(kappa,a,q)(1) (rational) or 3n/4+O_(kappa,a)(sqrt n) (irrational) remains. Thus these lower constants narrow the gap to 3/4 without asserting closure. The q=3 and q=4 resonances remain separately sharp at 3/4, as does Z=1. The O(1) in the present lower estimates can be taken absolute because the finite words and count extension are fixed; allowable tiny stock angular scaling depends on the shape and stock size.

The geometric ingredient is a general realization lemma for **finite active interval-sweep graphs** on angular rotation orbits. The combinatorial ingredient is two explicit finite periodic update words with independent-set upper certificates; the model is not asserted to represent every possible exact-pair graph, and the asymptotic lower values are not asserted optimal within that model.

## 1. The finite sweep graph model

Take r consecutive distinct anchors in a rotation orbit of sigma. Use either a full cyclic orbit of length r (when sigma has order r), or an orbit path of length r strictly smaller than the order (including irrational rotation). For the path model only consecutive anchors are used as neighbors. The same-anchor label order is a path. An active sweep word W is a finite list of indices in {0,...,r-1}; there is initially one active label in each row (anchor). Whenever row j appears, append a fresh label in that row, replace its active label by the new one, and add:

* an edge between its old and new same-row label;
* edges from the new label to the currently active labels in its neighboring rows.

The initially active labels are connected along the underlying cycle or path of rows. Edges are retained even when labels cease to be active. This finite graph G(W) has r+|W| vertices. It is an ordinary geometric interval-overlap model: if each row's label positions on a real line define Voronoi intervals, and its consecutive interval boundaries are processed in the order W, then two neighboring-row labels get an edge exactly when their interval interiors overlap, and all consecutive same-row labels have edges. We require strictly interior interval overlap, not equality at a boundary.

## 2. Every finite word has a real congruent-ellipse circle stock

Let anchor j have physical direction j*sigma modulo 2pi. For a finite sequence of length L, prescribe its global event times b_t=3^t (t=1,...,L) and initial local label coordinate x_(j,0)=-1 for every row. At an event t of row j, define its next local label by

      x_new=2 b_t - x_old.

Since b_t exceeds every prior label coordinate (at most 2 b_(t-1)+1), this appends a strictly larger label with x_old<b_t<x_new and their true midpoint boundary exactly b_t. Within each row its interior Voronoi boundaries are precisely its own event times in the global order. First and last cells extend to infinity in the 1D model. For any edge between active neighboring-row labels, choose a common local midpoint y in some open global time-epoch during which both labels were active; one can take rational y. For initial active edges use y=0, for edges created at an event use the midpoint to the next event, or b_L+1 after the last event. Then y lies strictly in both of their Voronoi cell interiors.

For a label x with preceding and following local row coordinates l,r0, the condition y in its true Voronoi interior is exactly equivalent to

      |y-x| < min(y-l, r0-y).

Therefore one can choose a positive root half-width w strictly between these two quantities; the open interval (y-w,y+w) contains x strictly and its endpoints lie in that row's two immediately adjacent open gaps. For row endpoints where l or r0 is absent, choose finite artificial neighbors -B,+B with sufficiently large B. Since there are only finitely many y values/labels, all desired widths can be chosen strictly feasible with these artificial bounds. They will be interior witnesses in the physical row after shrinking.

Now place every actual stock label of local coordinate x in row j at circular angle j*sigma+lambda x, for one common positive shrink factor lambda sufficiently small. The distinct row anchors have disjoint neighborhoods once lambda is small enough, and the increasing same-row coordinate order is preserved. Thus artificial predecessor/follower bounds on an extreme label lie within its actual gap to the next physical group (or wraparound), and all root widths constructed above are valid in actual circle gaps.

For a graph edge between adjacent orbit rows j,j+1, choose the two root midpoints at corresponding angles j*sigma+lambda y and (j+1)*sigma+lambda y (unwrapped in the positive direction). Their half-widths are lambda times the chosen individual w's. Let d0=sigma/2 in (0,pi/2). The exact physical four-root scale is

      Z_root(d,alpha,beta)=sin²d+L(d) H(alpha,beta),
      L=1+(kappa²-1)sin²d,
      H=1-(cos alpha+cos beta)²/4
                          +kappa²(cos alpha-cos beta)²/4.

At these initial midpoints d=d0 and positive widths, Z_root exceeds the target Z=sin²d0 because H>0. Move the second root midpoint earlier by lambda times a small positive number delta, leaving widths fixed. Choose delta strictly smaller than its finite gap/inclusion margins in the local unscaled coordinates. Every root and label sign condition remains proper throughout this move. At its far endpoint d=d0-lambda delta/2, the baseline sin²d decreases by a positive constant times lambda delta (derivative sin(2d0)>0), whereas L H=O_kappa(lambda²(w_i²+w_j²)). Thus for sufficiently small lambda the scale is below Z. The intermediate value theorem yields an actual root midpoint adjustment strictly inside the move with exact value Z. The four-root constructor gives a true ellipse of **the prescribed common axes a,a/kappa**, whose only included stock points are the two intended labels. This works independently for each cross edge; finitely many choices allow the same lambda for every graph edge. For a closed orbit the last-to-first shift is lifted through its appropriate full periods, so its directed displacement is still sigma.

The same-row edges are consecutive physical circle labels as all groups are separated small arcs. Their angular separations tend to zero with lambda. They are realizable by the fixed tangential-major ellipse with radial center just inward from x0+b sqrt(1-y0²/a²) around their midpoint; a²>y0² holds for sufficiently small lambda, and the strictly decreasing radial score below x0 excludes all other labels. Thus all edges of G(W) are genuine strict exact pair traces with the common shape.

Additional edges beyond G(W) do not damage this lower construction. Each finite stock may be perturbed along the true circle to rational Cartesian coordinates without changing any chosen strict ellipse signs. This realization lemma does not assume that every geometric pair graph equals a sweep graph, nor that all possible monotone staircases admit a generic sequential sweep.

## 3. Exact independent-set computation on a given word

Let underlying row graph be either the r-cycle or r-path. Its independent subsets S of active row indices form states. After a finite prefix, write D(S) for the greatest size of an independent vertex set among all labels introduced so far having exactly S among the active labels. Initially D(S)=|S|. At update of row r0, the new vertex is adjacent only to the old vertex in that row and the current neighboring active vertices; no earlier inactive labels share its open Voronoi time interval, so these are all the new edges of G(W). For a feasible active state S independent in the row graph, the exact recurrence is

      if r0 in S:
          D_new(S)=D_old(S minus {r0})+1;
      otherwise:
          D_new(S)=max(D_old(S),D_old(S union {r0}) if independent).

The first case requires the old same-row vertex absent, and the neighboring rows are already absent from S. The second simply forgets the previous vertex's active status. This recurrence is ordinary finite-state graph independence for this explicit bounded-width graph; no dominance pruning or approximation is used in the certificates below. The maximum of D is exactly alpha(G(prefix)). Since the update maps are deterministic and commute with adding a common constant to all states, a repeated normalized vector D-max D at two period counts implies exact indefinite periodic growth of max D, as well as of every normalized state vector.

## 4. Explicit 5-cycle lower word

Take r=5 with full row cycle and period

      W5 = [1,0,1,3,2,2,4,0,1,0,2].

The 11 active states are the integer masks of independent subsets of C5, in ascending mask order. Apply the recurrence with D(S)=|S|:

* after five full W5 periods, max D=18;
* after six full W5 periods, max D=21;
* at both points, normalized vector is (-1,0,-1,0,0,-1,0,-1,-1,0,0).

This is a directly reproducible integer certificate for periodic increase exactly 3 per 11 appended labels from the fifth period onward. Therefore for N=5+11t, graph G(W5 repeated t) has alpha(G)<= (3/11) N+O(1). The realization lemma supplies true fixed-shape pair witnesses on a circle whenever sigma has order exactly 5. Every heavy-range strong net then has size >=N-alpha(G)>= (8/11) N-O(1).

## 5. Explicit five-row path lower word for all orders >=6 and irrational shift

Take r=5 with **path** row graph (five consecutive orbit anchors). This subset is available whenever the rotation order is at least 6, or irrational. Use the periodic word

      WP = [1,0,2,1,3,4,3,2,1,3,2,1,0,1,2,1,3,2].

There are 13 active independent-row masks in ascending integer order. Recurrence from D(S)=|S| gives:

* after four full WP periods, max D=23;
* after five full WP periods, max D=28;
* both have normalized vector (-1,0,0,0,0,0,0,0,0,0,0,0,0).

Thus maximum independence increases exactly 5 per 18 appended labels from the fourth period onward. For N=5+18t it is <=(5/18)N+O(1), and the actual pair graph forces full threshold-two strong net >=(13/18)N-O(1). Even if additional physical pairs across the first/last orbit rows or other groups exist they cannot increase independence, so they do not affect the lower proof.

To handle arbitrary n rather than only these progressions, take nearest allowed N<=n and replace some of its labels with small distinct circle clouds totaling n. All chosen pair ellipses are strict, hence their traces now contain exactly the corresponding two full clouds. A net meeting every >=2 range must hit each such cloud pair, and induces a vertex cover of the original explicit graph. The size lower loses at most the constant period length. Both the strict and closed conventions therefore inherit the same lower.

## 6. Controls and limitations

The companion replay checks the exact unpruned normalized-vector recurrences above (and separately executes a width-five active graph DP directly against the explicit edge lists for short words). For actual geometry it constructs local integer positions by the event-boundary recurrence, then genuine rational Cartesian circle points and exact positive-quadratic score enclosures with a sufficiently small common angle scale, including a full 5-cycle word and 5-row path words at distinct rational orbit angles. It computes actual sinusoidal scale using the explicit linear solution for sin²d with fixed widths, rigorously brackets d inside the allowed midpoint motion, and checks every pair's strict scores and every same-row adjacency ellipse separately. High-precision rational interval Machin/cosine controls prevent spurious tiny-gap feasibility. The proof of the realization lemma applies to every finite word length, including arbitrarily long periodic repeats, and to irrational orbit angles without requiring a rational coordinate stock formula for those symbolic anchors; each finite exact strict stock can then be rationally perturbed.

These two explicit words give improved lower bounds. The exploratory search that found them is not part of the proof, and no dynamic-program state-space enumeration is used as a general upper on all possible geometric graphs.
