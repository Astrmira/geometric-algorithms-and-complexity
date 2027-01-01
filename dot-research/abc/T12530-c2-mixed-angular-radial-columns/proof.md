# C2: a precision-free mixed angular/radial projection for heavy-path combs

This complements packet 227's angularly dispersed heavy-path localization. In that theorem both bounded angular coordinates had to be dispersed away from affine lines. Here the angular projections may lie arbitrarily close to a line. It is enough that one bounded angular coordinate is dispersed at a small additive scale and the reciprocal radial coordinate is dispersed in large multiplicative windows. A rank-balanced tree of the distinct radial values provides interval carriers without encoding their bit lengths, and elementary line geometry shows those carriers have low line-stabbing number. The result still has explicit geometric hypotheses and is not a general localization theorem for free ball stocks.

## 1. Statement

Keep the abstract sample tree and heavy-path departure model of 227 c2_heavy_path_projective_angular_columns. Thus N physical sites, M columns whose pairwise exclusive sets are strictly affinely separable, a rooted partition tree of the N labels with one largest-cardinality heavy child at each node, each maximal heavy path P ending at a physical anchor, and a physical mark departing at most log_2 N such paths. We assume the column trace family has a fixed polynomial shatter bound on every finite label subset (true for ordinary actual ball traces).

Fix a desired epsilon>0. Choose eta>0 sufficiently small relative to epsilon with 20 eta<1/2, a constant-size uniform sample size K=K(eta) as below, and a fixed sufficiently small delta>0 depending on epsilon,K. For large N let F=2^floor(delta log_2 N)>=2. Set H_0=ceil(2/delta)+2, lambda=eta/100, beta_0=lambda^H_0, and take a fixed sigma>0 with

sigma <= beta_0 eta/100.

For each column assume some heavy path P, signed coordinate cone and eligible set S_I are specified as follows:

(a) All eligible labels depart that same heavy path, and relative to its physical terminal anchor have signed/permuted orthogonal coordinates (x,y,z) in the cone x>0, |y|,|z|<=x.

(b) Each different actual column contains at most sigma |S_I| of these eligible labels.

(c) For one selected angular scalar Y, either y/x or z/x, every real interval of length F^(-10) contains at most sigma |S_I| of the eligible labels (counting multiplicities of coordinates).

(d) With W=1/x>0, every multiplicative window [a,F^16 a], a>0, contains at most sigma |S_I| of the eligible labels.

Then for all sufficiently large N,

M <= N^(1+epsilon).                                             (1)

Neither physical bit length, radial range, radius, nor distance of the complete angular projections to a line is assumed. In a low-overlap family of actual k-rich balls, (b) follows from the actual pairwise intersection fraction if the eligible set is a constant proportion of k and that fraction is sufficiently small. All constants are fixed independently of N, after choosing epsilon in the stated order. Conditions (c),(d) are substantive: this theorem does not treat columns whose marks concentrate on one angular direction or one multiplicative radial window.

## 2. Rank-balanced radial bins remove large numeric gaps

For each fixed heavy path P and signed coordinate cone, consider all original physical points which depart that path and belong to that cone. Form the sorted distinct positive values W=1/x of these points. Build a balanced rank partition tree of this finite ordered value list. At each node with more than one distinct value, split into at most F consecutive child blocks whose numbers of distinct values differ by at most one (use a child for every value if there are fewer than F). Stop at a singleton value. Multiple physical labels having that value are in the same block and never distributed between children.

Each node is assigned the closed W interval from its least to its greatest value. Sibling intervals are disjoint and strictly ordered, with whatever numerical gaps exist between them. No finite arithmetic representation is needed. Each root-to-leaf path has depth <=ceil(log_F N)+1<=H_0 for sufficiently large N. In particular a given physical point's radial-value leaf and its ancestor node list are uniquely determined once P and the signed cone are known; its ancestor count is bounded by H_0+1.

For a column with eligible set S_I, descend this particular radial tree. At a current node, if some child contains more than lambda times the number of currently retained eligible labels, replace the retained set by that child's eligible labels and descend. Stop at an internal node if no child has more than lambda fraction. The retained label count is always more than beta_0 |S_I| along at most H_0 descents (or at least beta_0 |S_I| with harmless equality conventions). It cannot reach a singleton W value since that would contradict (d): the entire surviving set would be in a multiplicative radial window, giving at most sigma |S_I| < beta_0 |S_I|.

Thus at some internal node V_I the process stops with a retained set S'_I of at least beta_0 |S_I| labels such that each child bin contains at most lambda |S'_I|. This constant fraction retention is valid regardless of how concentrated the original eligible labels were at any radial scale. The reason is that the depth of the tree of **distinct W values by counts**, unlike numerical dyadic decomposition, is bounded by the fixed H_0.

The overlap, angular interval and multiplicative radial-window proportions on S'_I are now at most sigma/beta_0 <=eta/100; each child bin proportion is at most lambda=eta/100. All these statements apply simultaneously.

## 3. Constant-size marks and common rectangular carriers

Choose K depending only on eta so that a uniform sample of K physical labels with replacement in S'_I can approximate every relevant relative frequency to additive eta/100. The relevant systems are the actual column traces, all scalar Y intervals, all W intervals (including the stated multiplicative windows and the fixed child intervals). Their union has a fixed polynomial trace-count bound; actual ordinary balls and one-dimensional intervals meet it. The standard finite-VC uniform approximation argument (or the double-sampling/hypergeometric proof used in main 103) gives this choice uniformly independently of N, radial ranges, and the particular radial tree. Fix one such sample for every column and color its K sample positions.

Consequently the marks of each column obey the following stronger simplified bounds:
- marks belonging to any other actual column: <=(eta/50)K;
- marks in any Y interval of length F^(-10): <=(eta/50)K;
- marks in any W interval [a,F^16 a]: <=(eta/50)K;
- marks in any one child bin of V_I: <=(eta/50)K.

In the cone x>0, the projective affine-sign-preserving coordinates are (y/x,z/x,1/x), as in 227. Now use the projection plane (Y,W), with the other angular scalar as third coordinate. This is just a permutation of those projective coordinates, so every strict separating plane remains an affine separator on all chart points, regardless of the W range. Real physical labels remain distinct under the chart.

Round each color's marked Y to mesh F^(-60), obtaining q_g. Record the index of the child W-bin containing that mark. Group columns by

J=(P, signed cone, choice of Y, radial node V_I,
          all K pairs (rounded q_g, child-bin index)).

For one fixed group the projective chart and all color carriers are common. Use as C_g the rectangle

[q_g-2F^(-60), q_g+2F^(-60)] x [W_min(g),W_max(g)],

where the second interval is the recorded child bin. These nonempty convex rectangles contain every appropriate actual projected mark. Their W intervals may be points or have arbitrarily large widths and ratios. The only guaranteed separation is the strict order and disjointness of the child bins.

## 4. Any affine line stabs at most eta K of these carriers

This is the key geometric argument. Work with one group's carriers and any one of its columns, using its simplified mark bounds from §3. Let delta_y=F^(-60).

A vertical line Y=c can intersect carriers only for marks whose actual Y are within 3 delta_y of c. This set lies in an interval of length F^(-10) for F>=2, giving the desired small count.

A horizontal line W=c can intersect at most one child bin, by strict disjointness and order. Thus again at most (eta/50)K carriers are hit.

Otherwise the line is W=A(Y-y0), with A nonzero real and some y0. First ignore colors with |q_g-y0|<=tau, where tau=F^(-10)/4. Their actual marked Y values lie within tau+delta_y of y0, hence in an interval of length F^(-10). They contribute at most (eta/50)K carriers.

For any remaining carrier and any point of it, |Y-y0|>=tau-2delta_y>=tau/2, and Y in [-2,2]. On portions of the line with W>0 (the only portions meeting these carriers), all such W values of interest lie in a single multiplicative interval [a,F^16 a] with some a>0. To see this, if |y0|<=4, then |Y-y0| ranges between tau/2 and 6; multiplying by |A| leaves ratio at most 12/tau=48F^10<=F^16 for F>=2. If |y0|>4 then the ratio is bounded above by (|y0|+2)/(|y0|-2)<=3<=F^16. The sign requirement W>0 can only restrict this interval further.

Every remaining carrier intersected by the line must therefore have its recorded child W interval intersect this one positive interval. Among the ordered disjoint child intervals, all intersecting ones except at most two boundary intervals are wholly contained in it. For every carrier of an interior bin, its actual marked W is consequently in [a,F^16 a]; all such colors together number at most (eta/50)K by radial dispersion. The at most two boundary bins contribute at most 2(eta/50)K more by terminal child-bin mass control. Together with the ignored small Y band, the total count is <=4(eta/50)K<eta K. All constants were chosen with room, so endpoint intersections, degenerate bins, and equality at the positive interval endpoints cause no difficulty.

This proves precisely the carrier line-stabbing hypothesis of 226, using no numerical width bound on the W bins and no noncollinearity condition on the full original angular direction set.

## 5. Entropy bound and conditional count

Two distinct columns of a group have at most eta K marked overlap and their exclusive points remain strictly affinely separated in the common projective chart, by §3. As in 227 we restrict to valid chart sites when applying 226; physical marks remain actual labels, and no two nonidentical columns become indistinguishable on the marked restrictions under the small-overlap hypothesis.

For a fixed physical mark p and color, the departure path choice has at most 1+log_2 N possibilities, the cone six, the scalar Y choice two, and the radial node at most H_0+1 ancestors of its W-value leaf in the corresponding distinct-value tree. Each color's angular grid coordinate has O(F^60) possibilities since |Y|<=1, and the recorded child index at most F. Hence the conditional number of group types is at most

B <= 12(1+log_2 N)(H_0+1)(C F^61)^K.

Apply the precision-free near-projected-mark entropy theorem 226 in this common (Y,W) projection with the convex rectangular carriers. It gives

M <= C_eta (N B)^(1/(1-h_2(20 eta))).

Choose eta small enough relative to epsilon, then K, then delta small enough that the contribution F^(61K) is sufficiently small in the N exponent. H_0,lambda,beta_0,sigma are then fixed as above; no reverse dependence on K or delta arises. Absorb the logarithmic and constant prefactors for sufficiently large N. This proves (1).

## 6. Significance and scope

This is a second precision-free mechanism for heavy-path combs, complementing the angular-plane mechanism 227. It permits almost one-dimensional angular projections: radial separation itself supplies the second projected direction needed by the entropy argument. The elementary line ratio argument is the replacement for tracking absolute radial bit scales. Balanced-rank descent is what handles initially heavy W bins without sacrificing more than a fixed fraction of marks. It differs fundamentally from shrinking a spatial cube or a thin strip by a fixed metric ratio over an unbounded number of numeric scales.

The homogeneous projective chart preserves every actual plane separation, but not arbitrary Euclidean distances. This is sufficient because the entropy proof needs only pairwise strict affine separation of exclusive physical labels. No unsupported claim that the projected columns are still ordinary ball traces is made.

A genuine actual thin-angle example is the multi-shell stock from 227 with angular curve (Y,2^(-B_0)Y²), B_0 large, and radii across the shells with huge ratios. Enlarging the last component of the sphere center by 2^B_0 preserves the same angular-interval sign formula, so actual open spheres still select their separated angular patches across all radial shells. While the full angular projection is almost a line, the mixed (Y,W) carriers can be horizontally separated and exponentially radially separated. The native replay checks actual true sphere memberships on this thin-angle source and a finite mixed-projection line-stabbing bank with exact rational arithmetic. The finite replay uses illustrative explicit small bands and does not assert that its small fixed number of shells meets the asymptotic required sigma.

The general free-C2 localization remains open. In particular neither this theorem nor 227 handles arbitrary columns whose eligible marks concentrate into an arbitrarily small angular direction *and* one radial range, or whose eligible mass must disperse among many different heavy paths. A complete geometric decomposition with these and any necessary additional local models is still needed.
