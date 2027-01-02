# Projective convexity is a sharp six-local GF(2) condition; exact affine-chart cover and rigidity examples

## Theorem 1 (parity, unique chart signs and sharp six-locality)

Let P be a finite represented real projective planar stock, with any three homogeneous point representatives linearly independent. Choose nonzero homogeneous representatives v_i in R^3; for each increasingly ordered triple T define chi(T) as its determinant sign. For a four-subset W put

    e(W) = product_{T subset W, |T|=3} chi(T) in {+1,-1}.

For any chosen subset S of at least five points, the following are equivalent:

(i) S is genuinely convex in some affine chart (there is a projective change of coordinates making all points finite and extreme);
(ii) the system over GF(2), written multiplicatively, has some signs s_i in {+1,-1} for i in S with

    product_{i in W} s_i = e(W), for every four-subset W of S.      (1)

If a solution exists, its signs are unique up to simultaneous reversal, and either choice is the sign pattern of an actual common nonvanishing linear functional defining a convex affine chart for S. Every projective five-subset is convexifiable. For |S|>=6, S is projectively convexifiable **if and only if every six-subset is projectively convexifiable**. This locality is sharp: an explicit actual six-point stock is not projectively convexifiable despite all its five-subsets being so. We claim no publication priority for these elementary projective/circuit facts.

In particular if two actual global affine charts have sign patterns a,b, a subset S of at least five labels convex in the first is convex in the second iff it lies wholly within the labels where a,b agree or wholly within those where they disagree. This includes arbitrary chart changes, not just nearby projective transformations preserving a designated hull.

## 1. Circuit parity is exactly convexity in an actual affine chart

An affine chart is specified by a nonzero linear functional ell such that ell(v_i)!=0 for all labels considered. Put s_i=sign ell(v_i), choose any other two rows completing ell to an invertible matrix M, and use actual affine coordinates consisting of the first two entries of Mv_i divided by its last entry. The induced triple sign equals

    sign(det M) s_i s_j s_k chi(i,j,k).

This follows from the determinant after column normalization by ell(v_i). The factor sign(det M) is global and irrelevant to convexity.

For a sorted four-set W=(w0,w1,w2,w3), its unique circuit kernel vector has signs c_i=(-1)^i chi(W\{wi}), up to global reversal. In an actual affine chart (coordinates normalized to last component 1) no such dependence can have all signs equal, because the last-coordinate sum must vanish. A nonconvex quartet is exactly a one-versus-three circuit (one point contained in the triangle of the other three), while a convex quartet has two versus two. Hence four convex iff product of the four circuit signs is +1. The product of the alternating factors is +1, and under chart conversion the triple sign product changes by exactly product s_i over W (each label appears three times, global determinant factor appears four). This proves four convex iff (1) on that quartet. Planar Caratheodory/triangle containment proves a whole finite set is convex iff all its four-subsets are convex. Thus (i) implies (ii), and (ii) suffices if the sign vector is an actual chart, but acyclicity of an arbitrary sign vector still needs proof.

## 2. Unique sign solution and actual-chart sufficiency

If s,t solve (1), let r_i=s_i t_i. Every four-subset product of r is +1. For any distinct i,j choose three distinct other labels T in S. Comparing the products for T+i and T+j gives r_i=r_j. Therefore all r_i are equal. Conversely simultaneous reversal changes no four product. When |S|>=5 this proves uniqueness up to global sign and supplies an exact test: fix s_0=+1 on one anchor of S; for each j use any triple T avoiding 0,j to compute s_j=e(T+0)e(T+j), and check every quartet equation.

Every five projective points in general position lie on a nonzero homogeneous quadratic form: there are six coefficients and five linear homogeneous equations. A singular real conic is either a union of two real lines, a doubled line, at most an isolated real projective point or empty. None can contain five points with no three collinear. Thus any nonzero form satisfying the five constraints is nonsingular. Since it has real isotropic points, its signature is (2,1) or (1,2); by real invertible linear coordinate change and a scalar factor it becomes X^2+Y^2-Z^2=0. All five images have Z!=0 and normalize to distinct points on a real circle, hence are convex in that affine chart. The corresponding sign pattern satisfies (1). By uniqueness, any solution on those five is exactly this actual chart pattern up to global reversal.

Now let S>=5 have any solution to (1). Every five-subset restricts to its unique actual convex chart signs. Consequently every four-subset of the reoriented homogeneous vectors s_i v_i has neither a positive nor a negative circuit: extend it by one label, then use that actual five-subset chart (on which every vector can be normalized using a common strictly positive functional). If a nonzero nonnegative dependence of the reoriented vectors existed, choose one with minimal support; it has size four, because any three are independent, and a larger support permits moving along a nonproportional dependence until a coefficient first becomes zero while all remain nonnegative, contradicting minimality. Thus a positive dependence would be precisely a forbidden positive circuit. Equivalently the origin is outside the convex hull of these reoriented vectors. The nearest point of this compact convex hull to the origin yields a strictly separating positive linear functional: if z is that nonzero nearest point then z·w>=||z||^2>0 for all w in the hull, by first variation along the segment z→w. Hence there exists ell with ell(s_i v_i)>0 for every i, that is sign ell(v_i)=s_i. The resulting actual affine chart satisfies all quartet convexities by Section 1. If the original homogeneous representatives are rational, an arbitrarily close rational functional retains all strict signs, and a rational matrix completion gives actual rational coordinates as well. This establishes genuine geometric sufficiency without silently accepting arbitrary reorientation.

## 3. Six-local gluing

Necessity is hereditary. Conversely assume every six-subset of S is projectively convexifiable. For distinct i,j and any triple T disjoint from them define

    r_ij(T)=e(T+i)e(T+j).

If T,T' differ by one element, their union together with i,j has exactly six labels. The actual convexifying signs on that six-subset give the same value s_i s_j for both expressions. The graph of three-subsets of S\{i,j}, joined by single-element replacement, is connected (replace differing elements successively), so r_ij is independent of T. For any distinct i,j,k choose three labels T avoiding them, possible because |S|>=6. The formula gives r_ij r_jk=r_ik. With one anchor i0 define s_i=r_i0,i and s_i0=+1; transitivity ensures s_i s_j=r_ij. Restrict to any five-subset Q. Its actual convexifying sign pattern t exists by Section 2. For any i,j in Q choose T=Q\{i,j}; then t_i t_j=r_ij=s_i s_j. Thus the restriction of s to Q is exactly t or its global reversal, and satisfies every quartet equation there. Every quartet lies in a five-subset, so the global s solves (1). By Section 2 it comes from a genuine affine chart making all S convex. This proves exact six-locality, not only pairwise consistency of hypothetical signs.

For sharpness the six actual integer points

    (0,0),(8,0),(7,5),(1,7),(3,2),(2,4)

are in GP. Anchor sign positive at label 0 forces the negative-label mask 12 (labels 2,3), but e.g. quartet (0,1,2,5) violates (1). The exact checker verifies six inconsistent quartets, reproduces all determinant signs and every five restriction. Thus six cannot be replaced by five. Finally if a subset convex in chart a is also convex in chart b, uniqueness implies (a_i b_i) is constant on S; conversely a constant ratio preserves all four products and chart b is actual. This establishes the chart-agreement corollary.

## 4. Complete actual affine chart enumeration

For n represented projective GP points, ell-space on the sphere has n great circles ell(v_i)=0. Each pair meets at two antipodal points and there are no triple intersections, by independence of three representatives. Adding kth circle is cut into 2(k-1) arcs; each arc splits a region (the strict sign regions are hemispherical-convex), giving exactly n^2-n+2 sign regions. Each distinct realizable sign pattern is one region: its defining open linear halfspaces form a convex cone, whose intersection with the sphere is connected. Modulo simultaneous reversal, there are exactly (n^2-n+2)/2 actual affine-chart sign patterns. For our original Euclidean stocks v_i=(x_i,y_i,1), the constant-positive sign region is included.

The exact chart enumerator in projective.py generates explicit integer functionals. At every original point p, sweep direction rays of lines through p and another old point, their negatives, and the four axes. Between neighboring rays choose an interior rational direction d (sum of primitive integer rays). Let u=perp(d); all projected differences u·(q-p) for q!=p are strictly nonzero. Choose epsilon equal to half their minimum absolute value, and shift the line through p by ±epsilon to assign p either sign, without changing any other sign. Actual sign patterns are canonicalized to label 0 positive by negating ell when needed. The enumeration is complete: it yields exactly the proved number of distinct actual chart masks, all with strict functional signs. Alternatively any nonconstant chart line can be translated until first contact with an old point, and with generic direction its one-point shift appears in the sweep. Full coordinate transforms are obtained by completing ell with two standard coordinate rows such that the determinant is nonzero (choose the missing standard coordinate where ell has a nonzero coefficient). The verifier independently computes actual rational transformed convex hulls for all reported positive chart witnesses.

## Theorem 2 (exact five-heptagon cover of the primary 33-point one-heptagon fixture)

Take the 33-point integer fixture published by Jonas Kgomo, 2026-12-24, Theorem 1.1 and Section 4 of [33 points with one heptagon](https://jonaskgomo.com/papers/33-points-one-heptagon.pdf). The primary-source coordinate CSV is [33-points-one-heptagon.csv](https://jonaskgomo.com/papers/33-points-one-heptagon.csv), also linked from [author's research page](https://jonaskgomo.com/research/heptagon). The CSV is reproduced with attribution here. This fixture has exactly one original affine convex heptagon, labels 0,...,6 in author's order; the independent checker confirms 5,456 nonzero triple determinants, all 40,920 actual quartet hull/parity matches, and full original convex counts sizes 0 through 7:

    (1,33,528,5456,26660,60720,51660,1).

Define a chart cover of size t as a family of t seven-label subsets such that every **actual** affine chart of this projective stock has at least one of those subsets convex. (A subset can be convex in several charts; its shape or cyclic label order need not be the same.) The minimum t for this fixture is exactly **5**. In particular no projective change of affine chart eliminates every convex heptagon.

Upper: the following five actual seven-label subsets cover all 529 antipodal chart regions; individual cover counts are respectively 352,252,165,152,132 (overlaps allowed):

    (0,1,2,3,4,5,6)
    (6,27,28,29,30,31,32)
    (0,1,17,18,20,23,31)
    (1,2,3,4,5,6,32)
    (0,27,28,29,30,31,32).

The checker enumerates every actual chart mask and explicit ell, checks the parity condition and also computes actual rational transformed convex hulls in all 1,053 positive witness/chart occurrences. Their union is the complete mask set.

Lower: five actual chart masks (negative-label bits, canonical label0 positive) are

    0, 64, 2281701312, 4294967294, 8589934590.

Their distinct admissibility is verified by exact chart enumeration. For each of their ten pairs, there is no common convex heptagon: by Theorem 1 any common seven-subset must lie entirely in the agreement block or entirely in the disagreement block of their sign masks. The exact checker independently enumerates all convex subsets through size7 in both restricted blocks in the first chart, using the parity quartet criterion. The 20 resulting seven-counts are all zero; full lower-size counts in kgomo33-packing.json are also reproduced. Thus no one seven-subset serves two of these five charts. Any chart cover needs at least five members. This is an independently replayable small packing certificate, not a reliance on a numerical/set-cover optimizer. Combined with the explicit cover it proves exact t=5.

Optional full subset census (not needed for the minimum proof): there are 237,336 projectively convexifiable five-subsets, 441,606 six-subsets, and 588,232 seven-subsets of the fixture; all of the last have distinct chart-cover cylinders. The exact enumeration starts with each five-subset, uses its unique sign pattern computed by comparing quartet products, and extends it to a larger label only when every old triple yields the same required new sign in (1); bitsets intersect all these requirements. Hence every convexifiable six or seven is reached uniquely from its five smallest labels. `python enumerate_counts.py` reproduces these counts and all cylinder incidences.

This is a theorem about a specified public fixture and all its actual projective charts, not a general ES(7) proof or a new 33-point counterexample. The original one-heptagon construction is the author's; our contribution here is exhaustive exact projective chart analysis and minimum certificate size.

## Theorem 3 (complete projective rigidity of two real prime-32 extremizers)

The two previously frozen genuine integer full-one-local-module-prime 32-point opposite-gate no-seven stocks (first geometric packet manifest ca73f47950af6dd9fb3e47e31684412c9f76eeede7c32c73013c0c58012e2eb7; second full packet manifest 41bbf6b79b4a8d6abe157fcfa13a702f0c94d63e2dcc9fc812c69b9ccdee4c9f) each have exactly **one** antipodal actual affine-chart region with no convex heptagon: the original all-positive chart. Every one of the other 496 actual chart sign masks has a specific convex heptagon whose genuine transformed rational hull is independently verified. There are 39 distinct witness sets used for the first stock, 40 for the second. The all-positive charts independently reproduce their earlier distinct convex counts and six-hull opposite gate; these no-seven claims do not rely on transformed-chart sampling. The equality is about sign regions of possible charts; a region contains continuously many projective maps, so it is not uniqueness of a single projective transformation.

## Replay

`python control_projective.py` uses ten explicit small actual stocks to compare the GF(2) criterion against all actual rational transformed hulls of sizes4..n over every affine chart. It reproduces 18,757 genuine hull comparisons, 372 complete projective subset checks, 132 six-local checks and 1,181 common-chart comparisons, including the sharp six obstruction. `python verify.py` replays both fixture theorems from the frozen actual coordinates, chart masks and exact seven-counts; it validates the positive witness hulls on explicitly transformed rational coordinates. No external solver, numerical arithmetic or earlier scratch state is needed. Optional `python enumerate_counts.py` reproduces the complete projective census independently of the small minimum chart cover certificate.
