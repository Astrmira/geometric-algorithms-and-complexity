# Addendum: exact divided-difference separation for diagonals and a linear graph-independent set obstruction for iid transverse data

These two geometric consequences sharpen the regular-flip characterization. In particular the second rules out the seemingly natural independent-random-height construction route to high transversal ratios on convex planar projections.

## 1. Exact two-dimensional diagonal test for arbitrary convex base polygon

Continue the setup \(P_i=(p_i,z_i)\), with each \(z_i=(A_i,B_i)\in\mathbb R^2\) and p_i the vertices of a strictly convex planar polygon in cyclic order. Fix a nonboundary diagonal ij. Choose affine coordinate functions s,t on the base plane, with \(s(p_i)=0,s(p_j)=1\), and t vanishing exactly on their line and having opposite nonzero signs on the two open arcs of the polygon away from the endpoints. They form an affine coordinate system because s varies nontrivially along the line. For k distinct from i,j define the transverse vectors
\[
R_k=\frac{z_k-(1-s(p_k))z_i-s(p_k)z_j}{t(p_k)}.
\]
Let \(K_+\) be the convex hull of these vectors for t(p_k)>0, and \(K_-\) the hull for t(p_k)<0. Both are nonempty since ij is a nonboundary polygon diagonal.

For a direction w in transverse space, an affine lower support function interpolating just the endpoints' heights can be written uniquely as
\[
\ell(p)=w\cdot[(1-s(p))z_i+s(p)z_j]+\mu\,t(p)
\]
for some real \(\mu\). Strict support at the two endpoints and nowhere else is precisely
\[
 w\cdot R_k>\mu\quad(t(p_k)>0),\qquad
 w\cdot R_k<\mu\quad(t(p_k)<0).
\]
Hence the exact strict-edge exposure cone from proof.md is
\[
\boxed{K_d=\{w:\max_{y\in K_-}w\cdot y<\min_{x\in K_+}w\cdot x\}.}
\]
Strict separation of compact convex sets gives the equivalent used-diagonal criterion
\[
\boxed{ij\text{ is an actual four-polytope edge}
\ \Longleftrightarrow\ K_+\cap K_-=\varnothing.}
\]
Here a nonboundary diagonal is an actual 4D edge iff it has some strict exposing support with nonzero transverse direction, as proved in proof.md. Disjoint compact convex hulls admit strict linear separation, and intersecting ones do not. This is a finite two-dimensional geometric test for each diagonal, with no search over unknown four-point facets.

Changing s to another valid interpolation coordinate adds a common vector to all R_k (because the difference is a multiple of t). Rescaling t rescales the two hulls together, swapping their names if the sign reverses. Thus the criterion is intrinsic.

For the parabolic-cylinder model \(p_i=(x_i,x_i^2)\), ordered by x, take
\[
s(p)=\frac{x-x_i}{x_j-x_i},\qquad
t(p)=y-(x_i+x_j)x+x_ix_j.
\]
At polygon labels t(p_k)=(x_k−x_i)(x_k−x_j), negative for indices strictly between i,j and positive outside them. The residual vector is precisely the ordinary vector second divided difference
\[
R_k=z[x_i,x_k,x_j].
\]
So whether any long diagonal survives is determined by disjointness of the convex hull of its inside second divided differences and the convex hull of its outside ones.

## 2. Exact exchange partners from the two separating tangencies

The direction cone is equivalently the set of w with \(w\cdot(x-y)>0\) for every x in K_+, y in K_-. Its closed boundary rays are separating tangency directions. At each nonzero boundary direction w, all pair inequalities hold nonstrictly and at least one is equality. Put \(\mu=\max_{K_-}w\cdot y=\min_{K_+}w\cdot x\). Then precisely the corresponding affine lower hyperplane through i,j also touches some k from the positive set and l from the negative set. In a simplex-facet full-dimensional four-polytope it cannot touch any additional labels (every proper exposed face has at most four vertices), so these two labels are unique. The four base sites are convex and their other crossing diagonal is kl, the precise exchange partner at that boundary ray.

In fact in any full-dimensional model of this form the strict cone of a used nonboundary diagonal has aperture **strictly less than pi**, not just for the angle-generic case. If its closure contained opposite nonzero directions w,-w, both would give nonnegative separation inequalities, forcing \(w\cdot(R_+-R_-)=0\) for every plus/minus label pair. All residual projections would equal one common μ, and the affine support reconstructed above would tie **every** original vertex. Since w is nonzero, this is a nonzero affine equation on the full vertex set, contradicting full dimension. A halfplane cone has opposite boundary rays; thus no used cone is a halfplane. The exchange-cycle length/occupancy inequality \(2r_C<|C|\) in the generic sweep follows without any extra antipodal exclusion.

This gives a direct method to list all tetra facets without enumerating every four-tuple: compute the two residual hulls for each nonboundary diagonal, discard intersecting hulls, find the two separating tangencies when disjoint, and emit the corresponding crossing partner facet. Each actual facet is emitted from its two exchange diagonals. The proof is an exact geometric equivalence, not an independence-rate result.

## 3. Deterministic guard lemma: a linear vertex-graph independent set

The following statement applies to any fixed strictly convex planar base polygon, not necessarily a parabola, and arbitrary transverse dimension \(\mathbb R^k\) if desired (we use k=2 in C6). Fix a transverse reference vector z_0 and radii 0<=r<R.

Suppose some labels I have \(\|z_i-z_0\|\le r\). Assume for each i in I there are two guard blocks of other consecutive polygon labels, one occurring strictly before i and one strictly after i in the cyclic order. Each individual guard block's transverse convex hull contains the full disk (or k-ball) of radius R centered at z_0. The blocks may be longer than k+1, but no guard block contains any selected label. It suffices, for the statement below, that for every two distinct selected i,j each of the two open polygon arcs between i and j contains a whole guard block; disjoint linear-order blocks consisting of left guard, one central selected label, right guard automatically ensure this condition (including the wrap arc).

Then **no two selected labels are vertices of a common proper exposed face**, and in particular I is an independent set in the actual one-skeleton of the four-polytope.

Here is the short proof. Fix distinct i,j in I. They are nonadjacent in the base polygon by the guard condition. A supporting functional exposing both cannot have zero transverse coefficient, since a supporting line of the strictly convex base cannot touch a nonadjacent pair. Normalize and orient its nonzero transverse coefficient to unit w, writing the inequality on all sites as \(w\cdot z_k\ge\ell(p_k)\) for some affine ell, with equality at i,j. Set \(\gamma=w\cdot z_0-r\). At those two selected labels,
\[
\ell(p_i)=w\cdot z_i\ge\gamma,\qquad
\ell(p_j)=w\cdot z_j\ge\gamma.
\]
In the guard block on each open arc between i,j, some guard point has \(w\cdot z_k\le w\cdot z_0-R<\gamma\): a linear functional attains its minimum over a convex hull at one of its vertices, and the hull contains z_0−Rw. Let these two actual guard labels be k and l on opposite arcs. Supporting inequalities give \(\ell(p_k)<\gamma\), \(\ell(p_l)<\gamma\). The planar diagonals p_i p_j and p_k p_l cross at an interior point, since their endpoints alternate around a strictly convex polygon. Evaluating the same affine ell at the intersection gives at least gamma from the first diagonal's convex interpolation and strictly less than gamma from the second. Contradiction.

This argument does not require generic heights or simpliciality; its conclusion is stronger than facet independence. It also shows geometrically why isolated random transverse features cannot generate enough long-range interactions in this model.

The guard property is robust: if the central disk is strictly smaller than the disk inside each guard hull, sufficiently small perturbations preserving strict convex base order and central/guard margins preserve the result. No exact alignment of the guard vectors is necessary.

## 4. iid transverse data gives linear independence with high probability

Fix a probability law for transverse z in R² with the following nondegenerate interior property: some closed disk of radius r centered at z_0 has positive mass \(\pi_0>0\), and some finite ordered list of s independent draws has positive probability \(\pi_G>0\) that its convex hull contains the radius-R disk about z_0, for some R>r. This holds, for example, for a Gaussian, for a uniform disk or square, or for any distribution having density bounded below by a positive constant on a sufficiently large open neighborhood of z_0: choose a central smaller disk, and small positive-mass neighborhoods of finitely many surrounding vertices whose convex hull strictly contains a larger disk, then use independence. More generally the explicit two-event property is all that is needed.

Let n transverse vectors be iid from this law, assigned to any deterministic strictly convex base polygon p_1,...,p_n in cyclic order. Divide the cyclic list (starting at one fixed index) into disjoint blocks of 2s+1 consecutive labels, ignoring a possible final remainder. Call a block good if its left s vectors, central vector, and right s vectors satisfy the two guard events and central disk event respectively. These events are independent within a block, and good-block events are independent across disjoint blocks. A block is good with the fixed positive probability \(p=\pi_G^2\pi_0\).

With probability at least \(1-\exp(-c n)\), for some c>0 depending only on this fixed law and s, at least half the mean number of blocks are good (ordinary binomial lower-tail Chernoff estimate). Choose the central label of every good block. Every pair of selected labels has a whole guard block on each intervening cyclic arc, so the deterministic guard lemma gives an actual vertex-graph independent set of cardinality at least \(c' n\) for some c'>0 depending only on the law. In particular the facet independence is \(\Omega(n)\) with exponentially high probability.

This obstruction applies even if the convex polygon projections depend arbitrarily on n; the argument only uses their cyclic strict convexity. For a transverse law with a density, the resulting full data is generically simplicial whenever n>=5: for any fixed five distinct convex base labels the determinant on columns 1,p_x,p_y has rank three and the remaining two independent arbitrary transverse columns can make rank five, so the five-row determinant polynomial is not identically zero. The joint density makes its zero set null; finitely many subsets suffice.

Thus iid independently randomized height vectors of the stated nondegenerate law **cannot produce even a vanishing facet-independent fraction** in the convex-projection/parabolic-cylinder architecture. In particular a search for polynomial C6 savings must use correlations, structured dependencies, or a substantially different marginal law/architecture. The source logarithmic construction does indeed use strong hierarchical correlations across the labels.

The hypothesis is not asserted for laws supported entirely on a convex boundary (for example exactly circular transverse points), or for laws depending on n whose central/guard event probabilities vanish. Those are distinct models; no universal random-law impossibility is claimed. Also this does not prove an independence lower bound for arbitrary deterministic cylindrical configurations.

## 5. Exact replay

The replay independently constructs rational parabolic-cylinder banks and computes, for every nonboundary diagonal, its two residual convex hulls and strict separation feasibility by exact rational convex hull intersection (equivalently whether zero lies outside their Minkowski difference). It recovers both separating endpoint directions and unique exchange partner pairs from the exact pairwise residual inequalities, and compares the resulting full facet inventory to independent four-point support and regular-triangulation sweeps. This checks the new diagonal test and endpoints directly.

The guard replay uses actual rational transverse datum banks whose good guard blocks have literal convex hull disk containment, checked by the polygon edge-distance/center-side rational inequalities. For every pair of selected central labels it independently computes the full inside/outside second-divided-difference hulls and confirms they intersect, so the pair is not an actual 4D edge. It includes deterministic complete guard patterns, rational perturbed guard points, and several independent seeded mixture-law samples. The analytical binomial argument, not the finite samples, establishes the asymptotic random obstruction.
