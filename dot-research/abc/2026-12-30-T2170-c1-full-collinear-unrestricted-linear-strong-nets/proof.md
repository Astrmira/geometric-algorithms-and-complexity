# C1: unrestricted full-collinear ball traces have linear strong nets in every Euclidean dimension

This theorem removes all scale, depth, separation, precision, and cardinality restrictions for **full collinear ball traces**. It does not give a linear bound for arbitrary balls containing many collinear points plus off-line hits. The distinction is essential. The result is independent of the preceding local support-face theorem and exact rich-carrier incidence bound.

## 1. Power-variance incompatibility

Let P be a finite set of N distinct sites in R^d (any d>=1). Query balls are open. For a ball B(c,R), point p, and relative displacement x, define its signed power margin

  f_B(p+x)=R^2-||p+x-c||^2
           = M_B(p)+2(c-p)·x-||x||^2,

where M_B(p)=R^2-||p-c||^2. Thus hits have f_B>0 and nonhits have f_B<=0.

A full-collinear trace is one whose entire set B∩P is contained in an affine line L. When B has at least three hits, its carrier L is unique. A hit p is called an interior label when there are hits strictly on both sides of p on that line; this is relative to the ordered trace, not topological ball interior.

Take any such hit p and its nearest stock neighbors on the two sides in L:

  q_-=p-au, q_+=p+bu,   a,b>0, ||u||=1.

Both nearest neighbors exist and belong to B: there are trace hits on both sides, and every intervening stock label on the line is also a hit by convexity of the ball. In particular the pair depends on the stock P and line L, not on which ball witnesses p's interior status.

The weighted average of their power margins with weights b/(a+b) and a/(a+b) is exactly M_B(p)-ab. Indeed the linear displacement averages to zero and the quadratic displacement average is ab. Since both are hits,

  M_B(p) > ab.                                             (1)

Suppose another ball B' has full trace in a distinct affine line L' through p, also with p an interior label. Its actual nearest side neighbors q'_- = p-a'u', q'_+ = p+b'u' are both **off L** (distinct lines through p intersect only at p) and thus both are outside B. Averaging their nonpositive margins in B gives

  M_B(p) <= a'b'.                                          (2)

Reversing the roles of the two balls yields M_B'(p)>a'b' and M_B'(p)<=ab. Combining the four inequalities is contradictory. Thus:

**Unique interior owner lemma.** Every site p is an interior label of full-collinear ball traces on at most one affine line. No bound on distances, angles, bit precision, dimension, or ball radius is needed.

For closed query balls, hit powers are nonnegative and nonhit powers strictly negative; the same proof with the inequality strictness interchanged gives the same contradiction. Even if open and closed conventions coexist, each pair of included/excluded comparisons involving one ball gives a strict product ordering. Distinct labels are assumed; weights can represent arbitrary multiplicity as described below.

## 2. Exact strong-net consequence; simultaneous nested thresholds

For each line L let G_L be the stock labels p that are interior labels of at least one actual full-collinear trace with carrier L. Include only nonempty G_L. The owner lemma means these sets are mutually disjoint, and their total size is at most N. They need not be computed efficiently for this existence theorem; there are only finitely many relevant lines, each determined by two distinct stock labels.

Fix an absolute threshold k. For 1<=k<=2 take the whole stock. For k>=3, put t=k-2 and on each ordered G_L select the labels at indices t,2t,3t,... (one-based indices). A contiguous subsequence of at least t labels must contain a selected index. Each full-collinear B with m>=k hits contains at least m-2>=t of its carrier's G_L labels, because every nonendpoint trace label qualifies. Also B∩G_L is a contiguous subsequence of G_L since B∩L is an interval. Therefore B is hit by the selected set.

The total number selected is <=sum_L floor(|G_L|/t)<=N/(k-2)<=3N/k. This bound covers k=3 exactly (t=1); when k<=2, N<=2N/k. No dependence on the coordinate spread, the number of lines, or the threshold window remains.

We can simultaneously make the nets nested as the threshold decreases. For k>=3 use the largest power of two t'<=k-2 and select every t'-th label in each G_L. As k increases, t' only doubles and multiples are nested. The cost is <=2N/(k-2)<=6N/k; for k<=2 use P. Thus the full-collinear subclass admits a true nested all-integer-threshold chain, unlike unrestricted 3D C1 which allows rechoosing nets. This does not address free trace classes of higher affine dimension.

## 3. Weighted version without a largest-weight hypothesis

Let each site have nonnegative weight w(p), total W, and threshold r>0. First select every label of weight >=r/4; at most 4W/r such labels exist. Any relevant ball not already hit by these has all hit weights <r/4, so if its trace is collinear, its at most two endpoints have combined weight <r/2. In particular there must be at least three positive-weight hits (in fact at least five if all hits have weight <r/4), and the interior labels of its carrier carry weight >r/2. For every G_L, scan labels in order and whenever the accumulated unmarked run plus the current label reaches or exceeds r/2, mark that current label and reset the accumulated weight to zero. Each mark consumes a disjoint consecutive block of weight >=r/2, and every unmarked contiguous subsequence has weight <r/2. By the same interval argument, the net hits every such ball. This costs at most 2W/r more labels across all G_L, so total <=6W/r. The full trace may contain zero-weight labels; they do not invalidate the owner or interval arguments.

For a finite geometric dyadic threshold family, nesting can alternatively be obtained by unioning these weighted nets from all coarser thresholds: geometric series gives <=12W/r at each threshold. This union does not require the individual weighted greedy choices to be nested.

## 4. A coordinate-free obstruction to line-lower-bound transfers

A hypergraph is linear when distinct edges intersect in at most one vertex. Suppose a finite linear hypergraph on N sites has every edge represented as an actual **full collinear** ball trace (arbitrary placement of the sites, arbitrary Euclidean dimension, no fixed embedding from an original line range representation). For edges of size >=3 count all interior labels: |A|-2 per edge. A label cannot contribute on distinct carrier lines by Section 1. Nor can it contribute to two distinct edges with the same carrier L: both traces contain its actual nearest stock neighbors on both sides, so their intersection has at least three labels, contradicting linearity. Consequently

  sum_A max(0,|A|-2) <= N.

For an r-uniform linear hypergraph with r>=3 its average vertex degree d_avg=r|E|/N obeys d_avg<=r/(r-2)<=3. This is a strict incidence restriction, not just a failure of a particular quadratic feature projection.

For context, Hoshen and Samotij, *Optimal lower bounds for epsilon-nets for lines in the plane*, arXiv:2608.11457v1, Theorem 1.2 and Lemma 4.1, construct an r-uniform almost-regular linear hypergraph of planar grid line traces with r=Theta(log N) and average degree at least N^(1/3), then use random thinning for their sharp logarithmic epsilon-net lower bound. Their unthinned hypergraph cannot be represented in the above full-collinear ball sense. More generally every subhypergraph retaining average degree greater than r/(r-2) has the same obstruction (for nonuniform hypergraphs use the displayed sum directly). Their valid arbitrary line-range lower bound is not contradicted: line intersections are not full ball traces. A transfer which lets points of each edge become noncollinear, or lets balls contain additional stock hits beyond the edges, is outside this theorem.

Primary source: https://arxiv.org/abs/2608.11457, v1 full text, Section 4. We use only their stated high-degree grid family for the obstruction.

## 5. Exact arithmetic controls

The replay uses literal rational point coordinates, original sphere-power classifications, and exact weighted margin identities for distinct-line witnesses and interval traces. It includes actual intersecting carrier families with shared endpoints (allowed), genuine highly lacunary full traces where geometric middle-depth arguments fail but every nonendpoint label is still owned, and substantial integer/weighted net checks against every enumerated physical ball trace. It also compares finite grid line ranges against the necessary incidence condition. The proofs above, not finite replay coverage, establish the unrestricted theorem.
