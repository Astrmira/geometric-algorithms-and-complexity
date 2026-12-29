# Boundary-edge collinear collision clusters of size at least three are impossible in the seven-site cover

This, together with `c4-boundary-edge-triangle-cap.md` and `c4-seven-boundary-edge-cap.md`, completes a substantial degeneration theorem: **if the center of a collision cluster lies in the relative interior of an edge of the two-dimensional exterior limiting convex hull, the cluster contains at most two physical labels** in a bounded-ratio seven-site strict two-metric full-pair sequence. The same bound was previously proved for centers strictly inside the exterior hull. Actual exterior hull vertices and entirely collinear exterior limiting centers remain different cases.

Keep the coordinate convention of the preceding boundary cap proof: exterior limiting hull edge y=0, cluster center c=0, exterior directions L on negative x, R on positive x, and U with positive y. At least one label of each type exists. Uniform ellipticity holds. A divergent empty-ellipse gradient at an inner endpoint necessarily has normalized direction upward; its limiting outward support normal is downward. Non-bottom first-scale locations have bounded gradients for every outside endpoint, and all labels have bounded gradients for any endpoint of type U. These statements were proved in `c4-boundary-edge-triangle-cap.md` without assuming a full-dimensional first-scale hull.

We treat the remaining case where the first-scale inner hull is a segment.

## 1. Every nested pair direction is still parallel to the leading segment

Let e denote the leading line direction. For two labels sharing a leading location u, take any subsequential unit separation limit v. Test the ellipse through each of those labels and any outside endpoint against the other one of these two labels at their actual smaller pair scale. The resulting exterior outward support normals at u satisfy

    nu_i,nu_j in N(u), nu_i dot v<=0, nu_j dot v>=0,

where N(u) is the first-scale normal cone. For a strictly visible outer direction d their products with d are positive. So a convex combination gives a **nonzero** direction in N(u) intersect v^perp with positive product with d. In the weak visibility case their products with d are nonnegative; the combination can only vanish if the two unit normals are opposite in N's lineality e^perp and both dot products with d are zero.

First suppose e is nonhorizontal, oriented upward. At every non-bottom leading location, strict visibility to L and R implies N(u) intersect v^perp cannot be a single ray (that ray cannot have strictly positive products with both opposite horizontal directions) or empty. Thus it is a whole line contained in N(u), necessarily its lineality e^perp; v is parallel to e. At a bottom endpoint the L and R visibility is only weak, but the combinations cannot cancel: cancellation would require d parallel to e, whereas both L and R are horizontal and e is not. If the intersection were a single ray it would need to be vertical to have nonnegative products with both, and strictly upward to face any U direction. This upward ray is not in the bottom endpoint's normal cone of an ascending segment. So here too the intersection must be a whole line, which forces v parallel to e.

Now suppose e is horizontal. At an interior leading location N(u) is the vertical line, and strict U visibility forces both normals to be upward. The two inequalities against v give v_y=0. At the leftmost leading endpoint N(u) is the halfplane nu_x<=0. Every empty ellipse through **either duplicate label and any external R** must have unbounded gradient: a bounded one would imply a strictly positive x component of that label's support normal, impossible in N(u). The cap theorem's unbounded-gradient direction is forced for both labels, giving nu_i=nu_j=(0,-1). Mutual emptiness inequalities again force v_y=0. At the rightmost leading endpoint use any L instead, obtaining the same conclusion. This proof directly handles the potentially opposite vertical normals in weak visibility combinations without assuming noncancellation.

Every nested pair sharing its leading position therefore has its separation directions asymptotically parallel to e; pairs of distinct leading positions already do. The conclusion holds after fixing a subsequence of the leading line and the physical pair orders, with all smaller-scale separations arbitrary. The finite charts below can consequently order all inner labels by increasing projection along e, with every ordered physical pair direction tending to that oriented line.

## 2. The nonhorizontal collinear chart

In the nonhorizontal case all nested pair directions are parallel to the leading line by the first part of section 1. Order inner labels 0,...,k−1 increasingly along e oriented upward. Every directed i<j difference asymptotically points along this line. No outside direction is parallel to it: L and R are horizontal; if a U direction were parallel to the upward line, the bottom endpoint could not face that direction strictly in its support cone, whereas U visibility is strict for every label.

Thus each two-inner orientation orient(i,j,outer) depends only on the outer ray. It is positive for L, negative for R, and has one of two strict signs for U. For every inner label the mixed L-R line-height signs, with L before R, form a **positive suffix** in inner order: the actual L--R unit direction tends rightward and every actual inner-pair unit direction tends upward along e. Therefore signed heights along that line strictly increase in inner order, regardless relative pair scales.

The radial-shielding theorem of the previous sections also applies to any external same-ray pair: choose any non-bottom inner label, all of whose remote-pair ellipse gradients are bounded. Distinct centers on the same ray are impossible and a coalescent pair's normalized separation cannot be radial. Consequently a repeated L pair or R pair has a uniform mixed orientation sign across all inner labels, equal to its exterior triple sign against any site on the opposite boundary ray. A U pair likewise has a uniform mixed sign, either because the limiting directions are distinct nonparallel or by radial shielding. Relabel a duplicate L pair or U pair to make that sign positive. If two U directions are distinct, this means that they are in increasing angle within the upper halfplane. Their sides relative to the upward e direction can then be (+,+),(-,+),(-,-), but not (+,-). If their limiting directions are the same their two strict side signs agree, which is already included.

For k=4 only three outside labels exist, one each L,R,U, and their triple orientation is positive. Label them 4,5,6. The six sign records are then: two-inner outer signs (1,−1,s) with s any sign; mixed bitmasks W=(w,0,15) in pair order 45,46,56 with w∈{0,8,12,14,15}; outside triple positive; all 16 internal four-triple words free. This is 160 records.

For k=3 there are four outside labels, type pattern L,L,R,U or L,R,U,U (or a reflected R,R,L,U, which relabels to L,L,R,U by reflection across a vertical line, preserving y order while reversing all plane orientations; because both internal signs and both corresponding direction-sign charts are handled after the map, no configuration is lost). Use labels 3,4,5,6, mixed bitmask order 34,35,36,45,46,56, outside triple order 345,346,356,456. The repeated type mixed mask is relabeled positive as above. Let M={0,4,6,7} be the positive suffix masks, and allow both pure-inner triangle signs.

* L,L,R,U: B=(1,1,−1,u), W=(7,a,0,b,0,7), T=(+1,t,+1,+1) with a,b∈M, u,t free signs. There are 128 records. Here the pair with the duplicate L label and R has its independent positive suffix, while the exterior triple of two L and R matches the duplicate pair's common sign by the radial shielding sign relation.
* L,R,U,U: B=(1,−1,s1,s2), W=(a,0,0,7,7,7), T=(+1,+1,t1,t2) with a∈M, (s1,s2) in {(1,1),(-1,1),(-1,-1)} and t1,t2 free signs. There are 96 records.

Exact crossing-graph replay finds an explicit odd cycle in all 384 nonhorizontal words, even without further geometric sign pruning.

## 3. Horizontal chart and the same-ray weak-gradient shielding

For horizontal leading line, after the additive common-direction proof, all ordered intra-cluster pair directions are rightward. Consider any internal i<j and an external R label r. The outer unit normal of an ellipse through i,r necessarily has nonpositive x in the limit by testing emptiness at j at their actual pair scale. If its gradient were bounded, visibility to R would require a strictly positive x component, contradiction. Hence all such gradients diverge and tend upward after normalization. The cap proof's chord-power argument applies with q=p_j−p_i nearly parallel to the far chord d=r−p_i: writing q=alpha d+beta w (w upward, alpha>0, beta=o(alpha)), if beta<=0 then the ellipse power at j is strictly negative. Thus orient(i,j,R)<0. For L use the far ellipse through j and the earlier i; its gradient also diverges, giving orient(i,j,L)<0. All two-inner orientations against U are positive by the leading horizontal direction.

So every L and R lies below the actual line of every ordered inner pair. Each line from L to R is consequently below every inner label, and their mixed bitmask is all ones. (For any chosen inner label use a pair-line through it; that line is higher than both far sites and the label's x coordinate is between them.)

A same-ray pair of external L or R labels cannot split the inner cluster even when empty gradients may be unbounded. Suppose its line cuts the inner hull. Then its unit direction tends radial horizontal, and both external limiting centers lie on the same ray. Order the two physical sites as nearer a and farther b along that ray. Consider for any inner p an empty ellipse through p,b. If its gradient were bounded along a subsequence, the radial shielding proof of the interior theorem (strict quadratic convexity for distinct limiting centers, or the positive outward radial derivative at b for coalescent centers) rules it out. Thus ||n_p|| tends to infinity and its unit direction tends upward. Put d=b−p, q=a−p, q=alpha d+beta w for w the unit perpendicular tending upward. Strict radial near/far ordering gives 0<alpha<1, with 1−alpha comparable to delta=||a−b|| and alpha bounded away from zero; beta=o(delta). The exact power at a is

    −alpha(1−alpha)d^TQd + beta [ n_p dot w + 2alpha d^TQw ] + beta² w^TQw.

The bracket is positive for sufficiently small scale since n_p dot w tends to +infinity. If beta<=0 then the negative first term has magnitude at least a positive constant times delta, while the final term is O(beta²)=o(delta). Contradiction. Hence beta>0: nearer a must lie strictly above the directed p--far chord for *every* inner p. Since all these chords have the same limiting horizontal direction, orient(p,b,a) must have the same strict sign for all inner p, contradicting the premise that line a--b splits the inner cluster. The same proof handles coalescing external boundary labels and arbitrary rates delta. For U pairs the original bounded-gradient radial shielding already suffices.

Thus repeated L/R/U pairs have uniform mixed signs across inner labels. For horizontal L/R duplicate labels we allow both exterior triple signs involving the pair freely (we do not need the stronger sign relation of the nonhorizontal case).

For k=4, outer types L,R,U give B=(−1,−1,1), W=(15,0,15), exterior triple positive; all 16 internal words allowed. For k=3:
* L,L,R,U: B=(−1,−1,−1,1), W=(w,7,0,7,0,7), T=(t1,t2,+1,+1), w either 0 or 7, t1,t2 free, internal sign free (16 words).
* L,R,U,U: B=(−1,−1,1,1), W=(7,0,0,7,7,w), T=(+1,+1,t1,t2), same three free choices (16 words).

The exact replay finds odd crossing cycles in all 48 horizontal words.

## 4. Replay, scope and dependency

Run `python3 c4-seven-boundary-edge-collinear-replay.py`. It checks 432 words total (384 tilted, 48 horizontal), reconstructing each of the 21-edge crossing graphs, extracting a 3-, 5- or 7-cycle, and verifying every crossing in the cycle. The result JSON gives deterministic certificate counts and SHA-256 of all cycle records. All nested-scale direction hypotheses for both charts were proved in section 1.

Thus clusters of at least three physical labels whose centers lie on a relative-interior exterior boundary edge are impossible in a seven-site bounded-ratio two-owner sequence, when the remaining exterior hull is full-dimensional. This combines with the interior-center theorem to reduce all such clusters to size at most two. Actual exterior hull vertices and collinear exterior hulls remain unhandled.
