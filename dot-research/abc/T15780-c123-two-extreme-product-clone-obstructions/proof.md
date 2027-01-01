# Two extreme tensor-product / clone architecture obstructions for real 3D balls

## Context and scope

The simultaneous all-threshold 5D construction in main note41 uses a hard base label family R and an extra prefix factor w, realizing every E_query × {w with chosen prefix}. Main note49 implements the hard base family in R³ by congruent balls, but not the full prefix product in R³. Two natural attempts to embed this product by simple copies are obstructed:
  A. separate spatial groups, each contains a nearly similar copy of the full hard base; global queries select the same mixed base traces in every group;
  B. keep original label centers, place tiny clones for all groups around each original label; subgroup queries select some clones from each chosen label, rejecting the other clones.
The following are rigorous limitations of these two architectures, NOT a no-go for arbitrary 3D product embedding or unrestricted C1. In particular jointly coupled anisotropic or strongly degenerate shapes can evade the specific hypotheses.

## A. Separated full-stock groups imply large-radius / halfspace local traces

Take two cluster centers x_1,x_2 with d0=||x_2−x_1||>0. Group 1 consists of labeled points x_1+eps p_i (p_i bounded by M); group 2 arbitrary within distance r_2 of x_2. Put r_1=eps M. Assume r_1,r_2<=d0/8. An ordinary ball with power q(x)=a||x||²+b·x+c (a>0), written after translation x_1=0, is **mixed** on a cluster if it contains at least one and excludes at least one cluster label (allow actual closed/open ties). If mixed on both groups, sign bracket and the Euclidean expansion give
 |c| <= ||b|| r_1 + a r_1²,
 |q(x_2)| <= (||b||+2a d0)r_2+a r_2².
Consequently
 a d0² <= ||b|| (d0+r_1+r_2)+a(r_1²+r_2²+2d0 r_2).
As r_i<=d0/8, rearrange (23/32)a d0² <= (5/4)d0 ||b||, hence
     a d0 <= (40/23)||b|| < 2||b||.                                  (1)
In particular b≠0, and on first cluster after dividing by eps||b||, power has exact form
     q(x_1+eps p)/(eps||b||) = alpha + u·p + beta ||p||²,
where ||u||=1, alpha=c/(eps||b||), and 0<beta=a eps/||b|| <=2 eps/d0. For mixed first-group trace, |alpha|<=M+beta M².

### A.1 Stable generic local stock, quantitative obstruction

Let fixed distinct limiting label points P=(p_i) be 3D general position (at least four points, no four coplanar, hence every triple noncollinear). Define for each nontrivial mixed E not a strict affine halfspace trace of P the positive number
 g(E)=min over ||u||=1, |alpha|<=M+1 of max{ max_{p in E}(alpha+u·p)_+, max_{p outside E}(-alpha-u·p)_+ },
where M bounds all p. This is positive: a zero would give a nonzero-normal weak affine separator; at most 3 points lie on its boundary, affinely independent. An affine form assigning any desired strict signs on those <=3 labels exists by full row rank (1,p) of that independent set. Add a sufficiently small multiple to the weak separator, preserving finite strict signs on all other labels and strictifying the boundary labels according to E. This would make E a strict halfspace trace, contradiction. The minimum exists by compactness. Let g_P be minimum over the finite non-halfspace trace patterns, or +infinity if none.

If actual rescaled local positions p_i' satisfy max_i ||p_i'−p_i||<=eta and both sets bounded by M, equation (1) implies the weak sign violation on the fixed P of any shared mixed query is at most eta+2eps M²/d0. Alpha in [-M-1,M+1] provided 2eps M²/d0<=1. Thus if eta+2eps M²/d0<g_P, every such trace on group1 is a strict affine halfspace trace on the corresponding fixed label stock P. No further assumption on centers/radii of queries, nor second-group shape, and no need to take a subsequence of each individual query. In particular as eps/d0 and eta tend to zero with fixed generic limit, this eventually holds uniformly for all mixed queries and not just a fixed bank.

Halfspace strong epsilon-nets in R³ have size O(m/k) for m actual labels and any integer threshold k. Thus ANY family of shared mixed traces on a stable generic copied stock admits a label hitting set of that size. A base hard family requiring a full-log factor at its chosen threshold cannot survive such global group-copy queries when ratio sufficiently small (threshold net constants fixed before selecting a sufficiently hard base). Trivial all-group traces can be hit by one label if needed.

### A.2 Arbitrary fixed shape, limiting weak separator

For a fixed rescaled stock P not necessarily generic, the same local expansion as eps/d0->0 and compactness of (u,alpha) give: any trace E that persists for arbitrarily small such ratios is contained between the open and closed side of a nonconstant affine hyperplane L. Its boundary labels P∩L are split by an ordinary planar disk (possibly empty/full or degenerate): restrict any one of the actual local balls producing E to this fixed plane. Thus E belongs exactly to the lexicographic family of strict halfspace interior plus an arbitrary disk trace on the boundary plane. If there were shared mixed ball traces outside this family for arbitrarily small ratios, by finitely many label sign patterns choose a constant E subsequence, and use preceding argument to contradict. This proves eventual inclusion uniformly over all shared mixed queries, for a fixed rescaled stock. The earlier large-radius lexicographic linear-net theorem for fixed ordinary stock can be invoked directly for this same conclusion on hitting numbers: ball includes a point from each separate cluster, so radius>= (d0−r1−r2)/2, and after scaling by eps local radius→infinity. The general-position version A.1 above is independent of that earlier lexicographic-net theorem and also permits perturbation of rescaled shape to a stable generic limit.

If local shapes vary toward nongeneric limit P (with distinct labeled limit points), only weak separator inclusion survives automatically; the disk boundary split on the limit need not survive arbitrary nonuniform perturbations, and we do not claim it. Nevertheless for each base trace realized persistently there is limit halfspace with strict-side labels included and its boundary possibly split arbitrarily. If |E|>=k, then either >=k/2 strict-side labels, or >=k/2 labels lie on a plane in P. Let Z be the union of all limit labels lying on some plane containing at least ceil(k/2) distinct P labels. Halfspace nets of size O(m/k) hit the first branch, and selecting whole Z hits every second branch. Therefore tau<=|Z|+O(m/k) for any such fixed limit shared-trace family. A near-critical full-log hardness tau=Omega(m) at k~ln m requires positive fraction of limit labels in these rich planes, not just a few isolated degeneracies. This is a weak inverse only, with no guarantee that such degeneracy suffices.

## B. Spatially tiny clones around separate label centers require contact parents

Let P be a fixed finite distinct set of m stock label centers in R³. For each label p_i there is a nonempty finite group of actual sublabels within eps of p_i (no symmetry needed). A subgroup-selection ball for E⊂P nonempty must be mixed on every E cluster (at least one included and at least one excluded, possibly boundary ties) and exclude every sublabel on every cluster outside E. In particular this holds when a nontrivial group-prefix subset is selected among clones of each base label in E, and no base label outside E is hit.

If eps->0 and such balls exist for a fixed E, normalize power coefficients by their positive max absolute value. Let q_n(x)=a_n||x||²+b_n·x+c_n with a_n>0 and max coefficient magnitude=1. Take a convergent subsequence to nonzero q0 (a0>=0). Actual mixed signs and continuity force q0(p)=0 for all p∈E, actual excluded child labels force q0(p)>=0 for all p∈P\E. No strict outside assertion: other parent labels may also contact the limiting support. If a0>0, complete square to get an exact empty sphere contact parent containing E, with positive radius if |E|>=2. If a0=0, q0 affine nonzero; since vanishes on nonempty E it is nonconstant and defines a supporting plane containing E. If P has full-dimensional paraboloid hull, this contact/support parent is proper. Otherwise whole-stock support possible only when P itself lies on a sphere or plane. Thus in either case genuine empty-sphere or original-face parent contains E.

In 3D GP parent stock with no five cospherical and no four coplanar, no such nonzero q0 can vanish on E of at least five labels. Consequently for any fixed E size>=5, all sufficiently tiny clones fail to admit a subgroup-selection ball. In fact finitely many possible E, hence uniform for all such E at once on a fixed GP parent stock. Generic perturbation of any fixed base family preserving its strict ordinary-ball traces therefore destroys this kind of infinitesimal prefix replication for its >4-label traces. This does not claim no nongeneric/large-scale replication.

### B.1 Explicit short-bit small-radius cutoff, even when E only contained in a support

Assume P rational coordinates numerator/denominator <=2^B, B>=1. For any normalized power q with coefficients bounded by1, leading a>=0, and any x within eps<=1 of p∈P,
 |q(x)−q(p)| <= (2||p||+eps+||b||) eps <=2^(5B) eps.
Here ||p||<=sqrt3*2^B, ||b||<=sqrt3. Thus from actual mixed/fully excluded child signs,
 |q(p)|<=2^(5B)eps on E, q(p)>=−2^(5B)eps on all P.

For each of 10 possible unit-coordinate sign faces (one among 5 coefficients equal +1 or -1), use the compact LP in six variables (five signed coefficients z, slack t):
 minimize t,
 0<=t<=2^(5B), |z_j|<=1, specified z_j=±1, z_last>=0,
 |phi(p)·z|<=t for p∈E,
 phi(p)·z>=−t for all p∈P.
Here phi(p)=(1,p,||p||²). Any actual normalized ball q has one such face and feasible t<=2^(5B) eps. Infeasible faces not used. Clearing per-label rational row denominators as in333 gives integer coefficients bounded by M=2^(10B) (including t coefficient), other constraint bounds within M. On a nonempty compact feasible polytope a linear objective attains a vertex optimum; active normals span the six variable dimensions at a vertex (otherwise a small two-sided perturbation contradicts extremality), even when there are specified equalities/lower dimension. Choose six independent active equations. Integer determinant bounded by 6! M^6<=2^(70B), so by Cramer any positive optimal t>=2^(−70B). If eps<2^(−76B), actual t<2^(−71B), contradiction unless optimal t=0. At t=0 q0 has some coefficient ±1, exactly zero on E, nonnegative all P, leading>=0. Hence the exact supporting-parent conclusion holds already for these sufficiently tiny clones, not merely infinitesimal limiting sequences. This uses only coordinate bits of parent P, not child coordinates or query coefficients, and does not require any outside gap. The latter is why conclusion is containment in contact parent, unlike exact E crystallization in333.

### B.2 Relation to original C1

If E itself is an actual ordinary-ball trace on the parent stock (e.g. the existing strict base hard bank to be replicated), and E contained in an empty-sphere or supporting-plane contact parent as shown, the entire such parent-base trace family above sqrt(m) thresholds, or the stronger sublog cutoff from332 in the polynomial window, admits the previous contact-contained strong-net bounds. Proper plane supports add O(m) total incidence (333); a whole-stock cospherical/planar support itself also has linear nets by halfspaces/disks. For generic parent stocks, any >4 label mixed-prefix query already impossible, even at critical ln m. For arbitrary nongeneric base stocks at small thresholds this does not prove impossibility: in principle a hard base bank embedded in genuine rich contacts could evade, as investigated in327. We also do not infer E itself is a ball trace from the limiting support; that is a separate base-family hypothesis (necessary to invoke 331/332, not needed for containment or GP impossibility).

## Architectural lesson

If insisting on the same combinatorial prefix-product mechanism as 5D note41, neither extreme of simply copying the whole ordinary 3D hard base into separate tiny stable generic groups, nor scattering group members as tiny clones around generic original labels, can implement all required global/subgroup tests. The former loses curved ball power to local halfspaces; the latter forces true support contacts of the base. This is a qualitative geometric reason an extra independent prefix direction matters, not a proof of minimum ambient dimension for arbitrary product representations. Real 3D C1 may require coupled, multiscale strongly degenerate embeddings rather than this tensor-product route; no closure.
