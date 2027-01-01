# Exact marked ball spectrum as a random Delaunay cell polynomial

## Main theorem: all finite distinct stocks, any dimension, degeneracies allowed

Let P={p_1,...,p_n} subset R^d, d>=1. Let B(P) be the different ordinary finite strict ball traces: A subset [n] for which an ordinary radius r>0 ball includes exactly A with strict inside/outside signs. The empty trace is included. For finite P, weak closed/open boundary conventions give the same set after a small radius adjustment.

For a sample T subset [n], let D(T) be the ordinary Delaunay polyhedral subdivision of conv(P_T), including every face and the empty face (even if T lies in a lower affine dimension or has cospherical degeneracies). Write I(F) for the label set of vertices of cell F, and define
 w(F)=(-1)^{|I(F)|-dim(F)-1}, for F nonempty;
 w(empty)=1.

Then the following exact identity in n independent indeterminates z_i holds:

 (1)  sum_{A in B(P)} product_{i notin A}(1+z_i)
    = sum_{T subset [n]} sum_{F in D(T)} w(F) product_{i in T\I(F)} z_i.

This is a multiaffine polynomial identity, not just an average or a leading-term equality. Its generic version has only positive unit cell weights: each Delaunay cell is a simplex in affine and Euclidean-sphere GP. In degenerate stocks the signs are essential (e.g. a cocircular square gives a 4-vertex planar cell of weight -1).

### Heterogeneous Bernoulli sampling identity

Take independent retention probabilities 0<p_i<1, let T be the resulting random sample, and q_i=1-p_i. Set z_i=p_i/q_i in (1) and multiply by product q_i. Then

 (2) sum_{A in B(P)} product_{i in A} q_i =
 E_T [sum_{F in D(T)} w(F) product_{i in I(F)} (q_i/p_i)].

No generic assumption, asymptotic limit or identical probability assumption. For p_i common p, q=1-p, exact cardinality spectrum b_k is

 (3) sum_{k=0}^n b_k q^k =
 E_T [sum_{F in D(T)} w(F)(q/p)^{|I(F)|}].

The entire marked trace family can be recovered from the multiaffine polynomial (1) by replacing each z_i with y_i-1; the coefficient of product_{i notin A} y_i is exactly 0 or 1. These identities connect all shallow/deep order traces, nonuniform weighted thinning, and ordinary first-order Delaunay complexes. They do not claim that sampling efficiently reconstructs the full family or resolve H(16,3).

## Proof: compact-support Euler inclusion-exclusion

Use affine ball parameters (c,s) in R^{d+1}, f_i(c,s)=2c·p_i+s-||p_i||^2 with s=r^2-||c||^2. For a strict sign pattern containing some positive label, r^2=s+||c||^2>0 automatically, because f_i=r^2-||c-p_i||^2>0. The all-negative pattern corresponds to the empty trace (an actual small ball placed far away also has that trace). Thus the set of all nonempty open sign chambers of the affine arrangement H_i={f_i=0} is in bijection with ordinary strict ball traces: each sign chamber is convex and hence connected, even if normals have lower rank.

Fix a set S of excluded labels. Q_S={f_i<0 for all i in S} is open convex nonempty in full R^{d+1} (take s very negative). The coefficient of z_S on the left side of (1) is the number of open chambers in Q_S cut by H_i for i outside S. Each chamber is a nonempty open convex polyhedron of dimension d+1. For a subset I disjoint from S let X_I=intersection_{i in I} H_i, taking X_empty=ambient. If X_I meets Q_S, Q_S∩X_I is relatively open and convex in the full affine flat X_I; its dimension is d+1-rank(A_I), A_I the matrix with rows (2p_i,1). This statement does not assume affine independence. All sets involved are semialgebraic locally closed; compact-support Euler characteristic is additive on finite semialgebraic decompositions, and a nonempty relatively open convex set in dimension m has compact-support Euler characteristic (-1)^m. Ordinary finite inclusion-exclusion inside Q_S therefore gives

 (-1)^{d+1} (# open chambers)
 = sum_{I disjoint S, X_I∩Q_S nonempty} (-1)^|I| (-1)^{d+1-rank(A_I)}.

Dividing by (-1)^{d+1} yields chamber count as sum (-1)^{|I|-rank(A_I)} over the same subsets. This is the signed arrangement mechanism; no generic region formula is needed.

For nonempty I, the equality/strict-sign feasibility means an actual sphere through I strictly excluding S. Radius squared is nonnegative from a contact; if zero (possible only a singleton), a sufficiently small center perturbation with radius chosen through that contact preserves all strict exterior signs and makes radius positive. Put T=S union I. The labels I are exactly a Delaunay cell contact set on T. Every label on a sphere boundary is an extreme vertex of its convex hull by strict convexity of Euclidean norm. Every Delaunay cell/face is an exact contact set: exposed faces of a nearest-site contact cell are obtained by perturbing the center in the face-exposing direction and adjusting s to keep its vertices tied, preserving strict exterior signs and removing contacts at the other vertices. This works in the affine span of T and in ambient space. The converse is the defining Delaunay empty-sphere construction. For I nonempty, rank(A_I)=dim conv(P_I)+1, so the inclusion-exclusion multiplier is w(F). If I empty, use the empty face. Reindex the sum for fixed S by T=S union I; comparison with coefficient z_S on RHS proves (1). All steps hold for arbitrary distinct real sites. Formula (2) follows by elementary weight algebra: product q_i product_{i∈T\I} p_i/q_i = Pr(T) product_{i∈I} q_i/p_i.

## Generic univariate transform and exact three-dimensional defect factorization

For generic P define b_k as above, and B_P(x)=sum_{k=0}^n b_k x^{n-k}. Set all z_i=z=x-1. With f_{-1}=1, f_j(T) ordinary Delaunay simplex counts, formula (1) becomes

 (4) B_P(1+z)=sum_{m=0}^n sum_{|T|=m} sum_{i=0}^{d+1} f_{i-1}(T) z^{m-i},

omitting i>m. This expresses exact all-level trace density through averaged sample f-vectors. For d=3, define D_m=sum_{|T|=m}(C(m,2)-e(T)), and H_m=sum_{|T|=m}(m-h(T)), where e is Delaunay edge count and h hull vertex count in the sample. Since generic small subsets of m<=3 are affine-independent simplices, D_m=H_m=0. For m>=4, Euler of a triangulated 3-ball and its boundary yield

 f_2(T)=2e(T)-2m-h(T)+4,
 f_3(T)=e(T)-m-h(T)+3.

As a reference choose any n distinct ordered t and physical stock p(t)=(t,t^2,t^3). Every sample has all sites on hull (support by tangent parabola) and complete Delaunay graph: for pair t_i,t_j, take the cubic Hermite interpolant of h(t)=t^2+t^4+t^6 at these two arguments. The interpolation remainder h^(4)(xi)(t-t_i)^2(t-t_j)^2/4! is strictly positive elsewhere, since h^(4)=24+360t^2>0. Thus the affine-lift sphere power vanishes at pair, positive elsewhere; radius positive by distinct pair. GP follows generalized divided difference positive and usual Vandermonde. Its reference B_cyc is explicitly computed by (4) with complete e and h=m. Equivalently cardinality k>=1 has b_k^cyc=(n-k+1)+(k-1)C(n-k+1,2): a sphere trace of the curve has at most two runs by positive fourth derivative, and any pattern up to two runs follows from interpolation four interleaving roots and the remainder sign (for fewer runs add roots outside the finite stock). The formula also follows directly by (4) and binomial expansion; neither latter run description is necessary for factorization.

Relative to this reference, f_1 differs by -delta(T), f_2 by -2delta(T)+eta(T), f_3 by -delta(T)+eta(T), where delta=C(m,2)-e, eta=m-h. Thus (4) factors exactly:

 (5) B_P(x)-B_cyc(x)
   = x sum_{m>=4} (x-1)^{m-4} [H_m-x D_m].

This is an exact all-level decomposition into missing Delaunay pairs and non-extreme labels across sample sizes, not an inequality formed by differencing cumulative bounds. For uniform Bernoulli retention p and q=1-p, substitute x=1/q and multiply by q^n:

 (6) sum_k (b_k-b_k^cyc) q^k =
 q^3 p^-4 E[eta(T)] - q^2 p^-4 E[delta(T)].

The positive hull deficit and negative pair deficit have different exact prefactors. For any fixed p in (0,1), hull correction is only O_p(n). Since b_k^cyc has the given formula, using the fact E C(|T|,2)=p^2 C(n,2) gives at fixed p

 (7) sum_k b_k q^k = q^2 p^-4 E[e(T)] + O_p(n)

uniformly across all generic n-point stocks. Thus asymptotic normalized ball-spectrum generating functions equal ordinary Delaunay edge-survival density under thinning up to the explicit factor, rather than being controlled only by a one-way random-sampling estimate. This is not a per-level domination or a claim about the sharp leading constants of arbitrary large-level strata.

## Verification

Two independent exact implementations are provided.

* verify-gp.py uses integer Bareiss determinants and true circumcenter sign tests, constructs ordinary strict trace sets by full arrangement vertices (GP ensures vertex-based enumeration and every tie assignment), reconstructs the Delaunay faces of each subsample from actual empty simplex circumballs, computes all multiaffine coefficients separately and checks a heterogeneous integer Bernoulli numerator. In 3D it independently counts hull vertices by actual supporting faces and verifies every coefficient of (5), and the cyclic reference. Includes random integer stocks d=1..5 and four actual moment-curve stocks. 34 exact stocks, 966 contact spheres, 3,366 full trace chambers, 5,448 subsets and marked coefficients, 161,948 simplex-contact entries.
* verify-degenerate.py is an independent Fraction row-reduction + exact strict Fourier-Motzkin feasibility implementation; it enumerates every binary sign pattern for traces and every ternary (excluded/contact/unrestricted) pattern of a Delaunay sample, then checks the signed coefficient and heterogeneous Bernoulli identities. No GP or simplex assumptions. Stocks include cocircular squares and hexagons (with and without center), planar grid, cube and cross-polytopes, collinear and lower-dimensional embeddings. 14 stocks, 722 actual trace chambers, 1,680 multiaffine coefficients, 41,148 contact/exterior pattern feasibility tests, 21,182 signed cell entries of which 597 are negative. The negative weights are actually necessary for these degeneracies. No numerical solver.

The raw records (including all integer coordinates) are deterministic. Run each script with Python3 and compare the first JSON output line to its replay.json, then check PASS. All hashes in manifest.

## Literature scope

The identities use standard compact-support Euler calculus of arrangements, ordinary paraboloid ball lift and Delaunay f-vector identities. Related existing work: *Counting Cells of Order-k Voronoi Tessellations in R^3 with Morse Theory*, SoCG 2021, https://doi.org/10.4230/LIPIcs.SoCG.2021.16; their published abstract gives order-k counts via Morse-theoretic sums of Euler characteristics. Standard higher-order Delaunay cell structure is treated in *A Simple Algorithm for Higher-Order Delaunay Mosaics and Alpha Shapes*, https://doi.org/10.1007/s00453-022-01027-6. The current proof gives a particular marked sampling identity with signed degenerate Delaunay weights and explicit 3D deficit factorization; no claim of prior-literature uniqueness without broader review. Main repo A0372 provides cumulative ball-trace counts and is logically separate.
