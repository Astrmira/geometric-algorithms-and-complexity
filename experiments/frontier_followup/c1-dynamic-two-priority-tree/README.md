# Dynamic disks realize two independent priorities on every rooted tree

A bounded-ratio Cantor chart fails to realize the even dyadic table by a common prefix per row. With much stronger separation there is an exact positive realization, even by disks tangent to the same line. More generally, give each of N labels **an arbitrary tree node and two completely independent real priorities** a,b. For every leaf t and thresholds s,u we realize the labels satisfying

    node is an ancestor of t (including equality),   a≤s,   b≤u.

Use a finite rooted tree, making vertices binary by adding unlabeled nodes. Unary paths are allowed. Labels can repeat at any node. For each s use the common planar prefix in increasing a order, ending after its ties. The disk depends only on t,u. All incidences are strict. In contrast to one-priority paths (note 38dl) even this restricted two-priority system already has worst-case full logarithm at one threshold.

## Construction

Replace b by integer ranks 1,…,L (L≤N), u by the count of distinct ranks admitted. Let B=64^{L+2}, and for a node with binary address w of depth j put

    c_w = sum_{h≤j} w_h B^{−h},      h_w=B^{−j−1}.
    d = 4 h_w² 64^{−b},              p = (d,c_w−h_w).

For leaf t take the open disk centered at (64^u,c_t) of radius 64^u. Its rightward power allowance at x=d is

    2d·64^u−d² = 8 h_w² 64^{u−b}−d².

On the path the vertical distance belongs to [h_w, (1+B/(B−1))h_w]. Thus if b≤u the squared distance in the vertical coordinate is below 5 h_w², versus allowance above 7 h_w². If b>u the allowance is at most h_w²/8. Off path, the first differing bit is at index ≤j, so vertical distance is at least (B−B/(B−1)−1) h_w > B h_w/2. Its square exceeds even 8 h_w² 64^L. This proves the full table. Duplicate sites can be separated by tiny rational perturbations preserving all finitely many signs. Rational bit lengths before perturbation are O((depth+1)(L+1)); no short-bit claim.

By the lacunary-height reduction this yields actual three-dimensional balls. In particular all witnesses can keep centers with the same two planar coordinates. Set z_i=δ^{N+1−i} in a-order; add z_i²+λz_i to squared distance minus squared radius with λ=(z_s z_{s+1})^{−1/2} for a proper nonempty cut after index s, λ=0 at the end. This is a ball with third center coordinate −λ/2 after adding λ²/4 to squared radius. Take δ sufficiently small for all the finite tests; distortion goes to zero before the cut, positive infinity after it. Empty prefixes are trivial.

## Rectangles and why this is not all scales

Assign [l,r]×J with J an arbitrary vertical subtree the priorities l,−r. A point (x,t) uses s=x,u=−x before rank compression. Thus activation at l and release after r give *exactly* the note 49 even table for closed integer horizontal intervals and dyadic vertical blocks. Its path-partition proof applies unchanged: for M=2^d the retained N=M(d+3)/4 labels outside any selection can be partitioned by M/2 unhit test traces, so a net at threshold k needs ≥N−(k−1)M/2 labels. At k=floor(d/4) this is Ω((N/k)log(N/k)). No variable axis choice per site or per threshold is used. The vertical digit ratio grows with L; the earlier bounded-ratio obstruction is not contradicted.

Independent thresholds also realize the traces of rectangles whose horizontal intervals *meet a queried horizontal interval*, or contain it, with the same leaf test. This alone does not multiply horizontal widths uniformly across levels. Copying one threshold construction to scale its mass also does not give the C1 common polynomial band.
