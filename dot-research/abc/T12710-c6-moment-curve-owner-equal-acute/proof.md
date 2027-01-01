# C6 — moment-curve owner spheres in higher dimensions: common radius and simultaneous acute normals

## Theorem

Let d≥3, k≤floor((d−1)/2), and H be any finite linear d-uniform hypergraph (distinct edges share at most one label) in which any label belongs to at most k edges. Then for every angular tolerance eta>0 there is a real strict empty-sphere realization of H in R^(d−1) by actual nondegenerate Delaunay (d−1)-simplices, with **one exact common circumradius** and with every pair of incident sphere outward normals at every shared label making angle <eta, simultaneously. One can require full affine and sphere general position. Scaling the entire stock permits any prescribed common radius while keeping angles.

Inverse stereographic projection gives selected actual simplex facets in an inscribed d-polytope. For d odd, the degree threshold equals floor(d/2), matching the ordinary-polar neighborliness threshold with these stronger geometric conditions. In even d, the general moment-curve proof is one degree short (k≤d/2−1); the specific d=4,degree2 theorem of ../T12575-c6-universal-degree2-strict-Delaunay/proof.md supplies arbitrary acute and ../T12605-c6-common-radius-universal-degree2/ supplies exact common radius separately, not their simultaneous joint property. Here the theorem is only the displayed degree range. We do not claim rational common-radius sites, nor arbitrary degree beyond the range.

## Exposed owner sphere intersections

Write q=d−1 for the spatial dimension. Assign a distinct owner center C_i=(t_i,t_i²,...,t_i^q)∈R^q to each selected hyperedge, with distinct real t_i. Any at most q+1 centers are affinely independent by Vandermonde. For each site label a of positive degree, let I_a be its set of incident owners, |I_a|=s≤k. Consider the polynomial
    f_I(t)=prod_{i∈I}(t−t_i)²,
of degree 2s≤q. It vanishes exactly at intended centers' parameters and is strictly positive at all others. The negative nonconstant coefficient vector v_I∈R^q is therefore a nonzero strict supporting normal maximizing v_I·C_i exactly on I (the constant polynomial term makes no difference). It is orthogonal to all differences C_j−C_i within I.

Let O_I be the affine circumcenter of centers in I inside their affine span; it exists uniquely by affine independence (for |I|=1, it is that center). The ray
    X(T)=O_I+T v_I
is equidistant to the centers in I, since v_I is perpendicular to their differences. Its squared distances to intended centers are
    r_I²+T²||v_I||²,
where r_I=||O_I−C_i||. For any external owner j, squared-distance difference to j versus i∈I equals
    ||O_I−C_j||²−||O_I−C_i||² + 2T v_I·(C_i−C_j),
whose coefficient of T is strictly positive. Thus for all sufficiently large T this difference is positive. For each I the distance on the ray tends continuously and strictly monotonically to infinity for T>0.

There are finitely many specified site incidence sets. Choose a single sufficiently large R so each ray intersects its corresponding distance-R level at a positive T in the strict exterior region for all nonincident owners, and R>r_I for every I. Uniformly for all shared pairs we may also require ||C_i−C_j||/R<2sin(eta/2) (taking eta<pi if needed). The locus of exact distance-R from every center in I is a genuine sphere within the affine equal-distance subspace:
    A_I={X: ||X−C_i||²=||X−C_j||² for all i,j∈I},
whose dimension is q−s+1, because its s−1 linear radical equations are independent. The sphere within it has center O_I, radius sqrt(R²−r_I²)>0 and intrinsic dimension q−s. The ray intersection point lies on a nonempty relatively open patch on that sphere strictly outside all other closed balls.

Choose one site independently on each designated incidence patch. If I has one owner this gives a private patch; multiple labels with identical singleton I can independently use it. Distinct non-singleton incidence sets are different labels by linearity: two labels shared by the same two owners would violate linearity. Every intended site lies on precisely its incident owner spheres and strictly outside all others.

## Simultaneously nondegenerate contacts and global general position at exact R

A patch of a genuine sphere in affine space A_I (dimension q−s+1≥2 in the degree range except harmless zero-dimensional very small cases) affinely spans A_I. Its homogeneous spatial vectors (1,X) span a subspace of dimension q−s+2=d+1−s in R^d. Its annihilator is exactly the span of the s−1 independent radical equations corresponding to center differences in I.

For two distinct label variables with owner sets I,J, their intersection has size≤1 by linearity (two hyperedges cannot share two labels). Their union has size≤2k≤q. The entire set of center differences from bases in I and J is jointly independent: if disjoint, they are differences within two disjoint groups of an affinely independent center set; if they share one center, choose it as both bases and use joint affine independence. Consequently their radical equation spans have zero intersection (already their spatial-normal projections are independent), even when one or both is a singleton with no radical equations. The homogeneous spatial spans for these two labels therefore sum to all R^d. For any set of d label variables, each singleton has positive span dimension and every subset of size≥2 has full sum dimension. The linear independent-representatives fact yields independent d homogeneous vectors for some choices. In particular every owner's d labels and every d-point stock subset can be chosen affinely independent.

Likewise one may guarantee no d+1 selected points cospherical. If desired first perturb all sphere centers slightly and generically while retaining the same radius R and the open strict exposure patches: the equal-distance space and its sphere center/radius vary continuously for affinely independent incident center sets, and an initial strict witness on the patch can be continuously tracked by orthogonal projection of its direction to the new parallel space and renormalization. Finite strict signs, positive radii, and angular margins remain. Keep independence of every≤d union center subset and ensure independently that every subset of at most d+1 lifted sphere-equation vectors
    Q_i=(||C_i||²−R²,−2C_i,1)∈R^(d+1)
is independent. This is a nontrivial polynomial condition on freely perturbable centers: q+2=d+1 centers with independent homogeneous paraboloid lifts exist, e.g. 0,e_1,...,e_q,2e_1. A common invertible linear transformation gives their Q vectors. Avoid finitely many nonzero polynomial zero sets.

The lifted label vectors (1,X,||X||²) for patch I span exactly the dimension d+1−|I| subspace annihilated by span{Q_i:i∈I}: on patch one sphere equation expresses the last coordinate affinely in the spatial coordinates, whose homogeneous span was just computed. For two label variables I,J, independence of all Q rows in their union yields intersection of annihilator spans exactly span{Q_i:i∈I∩J}, dimension ≤1. Thus every subset of 2 through d choices has combined span dimension ≥d≥its count. A subset of d+1 label variables has combined full dimension d+1: choose any two, their common annihilator is either zero, or the line generated by a common Q_i. For this line to belong to every other label's annihilator requires i∈every owner set (by independence of Q_i with all≤k other rows). That would mean owner i has at least d+1 labels, impossible for a d-uniform owner. Single-variable spans have positive dimension. The linear independent representatives criterion therefore shows a nonzero lifted determinant for some choices of every d+1-label subset as well.

For completeness, the criterion used here is: subspaces V_1,...,V_m admit independent representatives iff dim(sum_{i∈S}V_i)≥|S| for all subsets S. Necessity immediate; induct on m by splitting any nonempty proper equality subset and applying induction in its span and quotient. If none is tight, choose a nonzero first vector and quotient by its line; every subset of remaining spans loses at most one dimension and had strict inequality. If each V_i is spanned by its patch-vector choice set, determinant multilinearity (or exterior product) gives nonzero determinant/wedge for actual patch choices, not just arbitrary subspace vectors.

Choose small connected analytic patch parametrizations. Every prohibited determinant just shown is nonidentically zero on the product of all independent patch charts. Analytic zero sets have empty interior; finitely many such zero sets and equality coincidences can be avoided simultaneously. Same-private-owner labels are independent choices and have positive-dimensional patches; all others' distinct incidences forbid coincident sites. Any owner-free isolated labels can be added arbitrarily far from all selected balls, generically. This proves exact radius R and all nondegenerate simplices, affine/sphere global general position, without arbitrarily perturbing the chosen sites off their fixed-radius spheres.

Finally, at a common contact X of equal-radius spheres i,j, their outward unit normals n_i=(X−C_i)/R,n_j=(X−C_j)/R obey
    ||n_i−n_j||=||C_i−C_j||/R=2sin(angle(n_i,n_j)/2).
Thus all specified angles can be arbitrarily small simultaneously simply by choosing R large enough at the start and keeping the subsequent center perturbation small. If there are fewer than d+1 distinct labels, a distant auxiliary generic site ensures full-dimensionality under stereographic lift.

This gives genuine inscribed-polytope facet realizability with both common radius and simultaneous acute geometry in the stated dimension/degree range, not just proper straight simplices or an ordinary polar realization.
