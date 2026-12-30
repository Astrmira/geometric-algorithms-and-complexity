# C5: exact small-circuit metric fitting, tree gluing, and sharp six-label nonlinear zonoid-to-SPD parameter gap

## 1. The squared metric cone and its exact dual

For nonzero rows v_i spanning R^d, set F(Q)_i=v_i^T Q v_i. The cone of squared reciprocal evaluations is
M2(V)={F(Q): Q positive semidefinite}.
This is a closed convex cone inside the linear evaluation space. To see closedness, let F(Q_j) converge with Q_j>=0. The matrix A=sum_i v_i v_i^T is positive definite. Since sum_i F(Q_j)_i=trace(A Q_j), that sum bounds trace(Q_j) up to the positive least eigenvalue of A. Thus the PSD matrices lie in a bounded set; a convergent subsequence supplies a PSD preimage of the limit.

For every reciprocal vector s, the exact squared metric condition is:
s_i>0 and s^(elementwise 2) lies in the relative interior of M2(V) iff there is Q strictly positive definite with s_i^2=v_i^T Q v_i.

Indeed if Q>0, a linear right inverse on the evaluation image shows every sufficiently small relative perturbation of F(Q) has a positive definite preimage. Conversely if q in ri M2, then q-e F(I) lies in M2 for sufficiently small positive e; take a PSD preimage and add e I. This elementary argument also handles noninjective evaluation maps.

The best homogeneous squared-value linear inequalities have the exact spectral dual:
c.s^2>=0 for every SPD iff sum_i c_i v_i v_i^T >=0.
The forward implication follows by approximating rank-one positive semidefinite Q=uu^T by SPD, yielding nonnegative quadratic form in u. The reverse follows by trace of PSD product. Thus the nonlinear (in s) metric membership can be expressed by positive-definite existence in a finite quadratic-value linear system. This complements, rather than replaces, the earlier exact optimal convex conic relaxation Z(V) in the unsquared s.

## 2. Literature relation: ellipsoid fitting and correlation subspaces

The underlying metric fitting is classical. In Saunderson, Chandrasekaran, Parrilo, Willsky, *Diagonal and Low-Rank Matrix Decompositions, Correlation Matrices, and Ellipsoid Fitting* (2012), arXiv:1204.1220, Proposition 3.1 identifies ellipsoid fitting with a realizable kernel subspace of a correlation matrix. Theorem 3.4 and Corollary 3.6 record the rank-one kernel balance characterization (attributed there to earlier work); Theorem 4.2 is the coherence <1/2 sufficient condition. These are not claimed new here.

In our direction notation put P_i=v_i/s_i and let P be the matrix with those rows. A true fit is P Q P^T PSD with unit diagonal, rank d and kernel ker(P^T)=diag(s)ker(V^T). Their realizability formulation allows a containing kernel (possibly a degenerate fit). The strict positive definite fit used here corresponds to exact kernel. The proof of their coherence sufficient result via P_perp diag(lambda) P_perp actually obtains positive lambda by the stated Walters theorem in Appendix A, hence exact kernel under that strict coherence assumption. For n=16,d=4 coherence of the kernel is at least 12/16, so that sufficient condition cannot close the full C5 stock. It may apply locally when the kernel dimension is low. The results below give explicit strict constructions and a sharp local gap for the present geometric model, not a claim that the classical rank-one balance theorem is original.

## 3. A single direction circuit: the zonoid relaxation is exact at relative interior

Suppose a stock of m nonzero rows has rank m-1 and exactly one linear dependency direction lambda. First assume full support, so the circuit is minimal with m>=3. Put l_i=|lambda_i| s_i. The linear image u -> y_i=lambda_i v_i.u is the complete hyperplane sum y_i=0 (same dimension m-1, and its image contained in it). In these scaled reciprocal coordinates the absolute-evaluation generator cone Z is therefore exactly cone{|y|:sum y_i=0}.

Every such |y| is a nonnegative combination of e_i+e_j: transport its equal positive and negative masses between the two sign sets. Conversely each e_i+e_j is attained by y=e_i-e_j, so these are precisely generators. This degree cone is
l_i>=0 and l_i<=sum_{j!=i} l_j for every i.
One direct sufficiency proof is to place consecutive half-open intervals of lengths l_i on a circle of circumference S=sum l_i. The half-turn shift sends a point to another interval since every length <=S/2 (ignore endpoints of measure zero). Assign to pair i,j the measure of points of interval i whose opposite point belongs to j. The weights are symmetric and nonnegative, with each desired degree l_i. The case S=0 is trivial. Thus these are exactly the polygon inequalities. For m>=3 the cone is full dimensional (e_i+e_j span R^m), and its interior is l_i>0 and all strict polygon inequalities.

These strict polygon inequalities are **necessary and sufficient for an actual SPD fit**, not merely a semidefinite one. Necessity is the triangle inequality applied to the unique linear vector relation; equality would make the circuit vectors collinear in the SPD metric, impossible for a minimal circuit of m>=3.

For sufficiency, construct m real vectors w_i of lengths l_i with sum zero and rank m-1. The three-vector base is a strict triangle, rank two. Inductively for m>=4 merge the first two lengths a,b to a positive resultant length r. Let S be the sum and M the maximum of the remaining m-2 lengths. Choose r in the intersection of
(|a-b|,a+b) and (max(0,2M-S),S).
This intersection is strictly nonempty: original strict polygon inequalities imply |a-b|<S and 2M-S<a+b; the remaining at least two lengths are positive so 2M-S<S. The shorter list r,remaining lengths satisfies strict polygon inequalities. By induction obtain its closed full-rank system in dimension m-2, with first vector W of length r. Split W into new edges
w_1=alpha W+Z, w_2=(1-alpha)W-Z,
alpha=(r^2+a^2-b^2)/(2r^2),
where Z is perpendicular to the old span and ||Z||^2=a^2-alpha^2 r^2>0 by the strict triangle interval. This adds a new independent dimension and gives the desired first two lengths while preserving the zero sum and all other lengths. Hence rank m-1.

The scaled original vectors lambda_i v_i have only the relation that their sum is zero, just like w_i. Consequently an invertible linear map on their span sends the former to the latter. Its metric has actual reciprocal s, since |lambda_i| times its norm of v_i is l_i. This constructive proof is the strict full-rank version of the classical single-kernel balance result. It also gives rational metric construction for rational lengths and directions: choose resultant r rational in the explicit interval; construct Gram matrices by the splitting formula with alpha and ||Z||^2 rational, not coordinates involving individual square roots. The corresponding basis congruence gives a rational SPD form.

If the unique circuit has size two, mutual proportionality requires the two scaled lengths equal; that equality with positive length is exactly the relative interior of its one-dimensional degree cone and is attained by a rank-one span metric. If the sole circuit is supported on a proper subset, the remaining rows extend a basis freely, and any positive additional lengths can be realized by extending the metric making those basis additions orthogonal. If no dependency exists, choose all independent rows orthogonal with arbitrary requested lengths. For ambient d larger than the direction rank, extend any positive definite metric on the span to a full SPD form by an arbitrary positive definite form on a complement.

Therefore whenever the direction nullity is at most one, the positive relative interior of Z exactly equals the attainable SPD reciprocal set (with the equality constraint for a two-circuit). Its closed cone already equals the norm-evaluation cone N. For a family of strict local cap requests, feasibility over the closed Z cone implies SPD feasibility by adding a small true-metric reciprocal vector to get its relative interior while preserving strict wall inequalities, then using the construction. Here **local** means requests on this direction subinventory only; no automatic exclusion of additional labels outside it is claimed.

## 4. Exact tree-like gluing of local metrics

The single-circuit result extends to a direct sum of independent subspaces whose local direction inventories each have nullity at most one: choose the local metrics and make the subspaces orthogonal in the new inner product. More generally take an ordered chain of subspaces W_j whose union spans all directions. Suppose the intersection S_j of W_j with the previously accumulated span is a subspace on which the local metric and accumulated metric agree. They then glue to a positive definite inner product on their sum: choose complements of S_j orthogonal to it in the respective original positive definite forms, and declare the two complements mutually orthogonal. This is well-defined because the complements intersect trivially and gives a strictly positive form extending each local one. In particular, it suffices to overlap in a single ray whose length is the same, or to share sufficiently many directions whose rank-one outer products span Sym(S_j), with the same squared evaluations on those common directions. The latter force equality of the restricted quadratic forms. The zero-intersection case is the direct-sum rule. This is the usual inner-product gluing principle; it is used here as an explicit geometric metric compatibility rule.

When the local inventories are independent or single-circuit blocks and their overlaps meet these compatibility conditions, the local closed polygon cones (and any length-ratio equalities) exactly describe Z globally, and joint strict-compatible radial families in this cone have a common SPD realization. Necessity of the local inequalities follows from triangle inequalities; for sufficiency add a small fixed Euclidean reciprocal vector to reach strict local interiors, construct and glue the forms, and pass to the closed cone for boundary points. The claim is restricted to such tree-like overlaps; overlapping higher-rank dependent sets without enough common squared values need not glue.

For C5's generic four-block skeleton, every subinventory of at most five labels has nullity at most one (at most one whole smaller block fits). Thus all its local strict Z-compatible request families have a shared SPD. Certain six-label inventories are exact too: e.g. a full positive antiparallel pair, after removing its duplicate ray one has five labels and can fit the remaining inventory then restore the required norm ratio; or two disjoint complete positive three-blocks spanning complementary two-dimensional planes, by direct sum. A complete two-block and four-block likewise reduce to independent/direct-sum fitting. These are local statements, not a fit of all sixteen directions.

## 5. Sharp six-label nonlinear parameter gap in the genuine generic C5 skeleton

The exact upper preceding characterization for <=5 labels fails already at six labels in a rank-four general-position direction subset. This is a parameter-vector gap in ri Z versus actual SPD, not yet a request-family nonrealizability statement.

Take six directions in R4, first the four coordinate basis vectors e_1,...,e_4, then
u=(1,1,epsilon,2epsilon), v=(1,-1,3epsilon,5epsilon), epsilon=1/1000.
Every four-subset is independent: a subset containing one new direction and three basis vectors uses a nonzero coordinate; a subset containing both new directions and two basis vectors has nonzero complementary two-row determinant, because corresponding ratios 1,-1,3,5/2 are distinct. These are real directions, not formal orientation data.

The exact data embeds their common scaling by 1000 into a genuine sixteen-integer-direction positive (4,4,4,4) block stock with all non-block rank4 determinants nonzero. The selected six labels are 0,1,4,5,8,12. Let the distinct full-stock zonoid generators be G_h. Set the full reciprocal vector
s_i = ||v_i||_1 + tau sum_h G_h[i],
tau = 1/(1+max_i sum_h G_h[i]).
The first term is an absolute-evaluation sum over the four coordinate functionals; the second gives strictly positive weights to every generator. Thus s is in ri Z, all positive and rational. The replay independently gives exact cone-ray decompositions for the four coordinate functionals, checks full and local generator counts, and checks that every local six-stock generator occurs up to positive scale as a restriction of some full-stock generator. Consequently the local reciprocal restriction itself lies in ri Z: we have positive weights on every local generator, not just in the larger cone.

On the normalized six directions (divide both coordinates and reciprocals by 1000), basis reciprocals are at most 1.001 while the two additional reciprocals are at least 2. Suppose a PSD quadratic form Q attained them. Put R=u u^T+v v^T and L_i=sum_j |R_ij|. Then
diag(L)-R = sum_{i<j}|R_ij|(e_i-sgn(R_ij)e_j)(e_i-sgn(R_ij)e_j)^T
is positive semidefinite. Therefore, exactly as the squared metric cone dual,
s_u^2+s_v^2 <= sum_{i=1}^4 L_i s_{e_i}^2.
The leading offdiagonal R_12 cancels because of the two opposite second coordinates, and the remaining cross terms are tiny; direct exact computation with the supplied s yields the right side strictly less than five. The left side at least eight. Contradiction, even for a singular PSD candidate. The exact verifier checks the full sum-of-squares decomposition and strict rational numerical inequality. This exhibits a true rank-four general-position six-ray direction subinventory with a positive interior-zonoid reciprocal parameter that no Euclidean PSD form can fit. By the <=5 direction result it is sharp in label number within the generic C5 skeleton. (Other lower-rank degenerate ray inventories can have gaps earlier; not claimed otherwise.)

This gap is robust relative to small block-positive perturbations of the integer direction stock: the eligible determinant signs, null-ray list and positive interior generator sum persist continuously; the four selected basis directions remain independent, and expressing the two remaining directions in this moving basis yields the same squared matrix dual construction with coefficients continuous in the basis coordinates. The strictly violated numerical margin persists. This is a qualitative open statement, not a fixed cap-family exclusion or explicit perturbation-radius claim.

## 6. Exact controls and replay

verify.py checks all 1820 full-stock rank4 conditions and 15 local-six rank4 conditions, finite full/local generator counts 548/20, explicit local interior coverage, and the exact squared separating dual. It also contains three elementary positive metric controls of dimension 2/3/4.

gram.py independently implements the rational Gram recursion for strict polygon lengths, checks it on 57 independent rational-length and rational-circuit cases in dimensions 2 through 8 with 288 exact norm-square evaluations, and checks three additional genuine 6-label local metrics: complementary positive triple circuits, two circuits glued over a common ray, and a generic six direction inventory containing an antiparallel positive pair. All matrices proved SPD by principal minors and all prescribed lengths verified exactly.

Both native replays are byte-identical. Run python3 verify.py && python3 gram.py (standard library only). No numerical SDP solver is part of the certificate. The local gap is sharp as a reciprocal **parameter** statement, while the request-level nonlinear Z-to-Euclidean gap and unrestricted H(16,3) remain separate open targets.
