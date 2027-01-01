# 324. Minimal rank-density and projection balancing: an actual-contact obstruction for dense linear designs

This is a new scoped structural obstruction relevant to the relaxed rich-face construction target of packet 323. It mixes local affine matroids, convex determinant balancing, projection energy, and the planar Euler graph bound. It does NOT rule out arbitrary sphere incidences, the sparse arithmetic line bank degree regime, or unrestricted ordinary 3D ball strong-net lower constructions.

## 1. A general projection-rank theorem for regular linear banks

Let V be a set of N distinct labels and F a nonempty k-uniform Delta-regular LINEAR hypergraph on V: k≥2, Delta≥1, and each unordered pair of distinct labels belongs to at most one bank edge. Thus |F|=N Delta/k. Attach a nonzero real row vector f_v (in an arbitrary fixed finite-dimensional vector space) to each label. For T⊂V define

    R(T) = Σ_{e∈F} rank{ f_v : v∈e∩T },

with empty rank zero. Choose a nonempty subset S⊂V of minimum rank density, and write

    n=|S|,       b=R(S)/n.

Then R(T)≥b|T| for each T⊂S by the choice; this is true even for T empty. Suppose b<Delta. We prove

    rank{f_v:v∈S} ≤ n b/[Delta(Delta−b)+b].               (1)

In particular if every full e has row rank≤r_0<k, then b≤r_0 Delta/k and monotonicity of the right side gives

    rank{f_v:v∈S} ≤ r_0 N/[Delta(k−r_0)+r_0].            (2)

These upper bounds are on the rank of SOME minimum-density subset, not necessarily all the original labels.

## 2. Global positive diagonal leverage balancing through local matroids

For each e let E=e∩S have n_e labels and r_e=rank{f_v:v∈E}. If E empty, omit it below. Fix a real full-column-rank n_e×r_e matrix F_e whose column space is precisely the span of the columns of the original feature matrix restricted to E. For x∈R^S set D_x=diag(exp(x_v/2)) and restrict that diagonal to E. Define

    g(x) = Σ_e log det(F_e^T D_x² F_e) − b Σ_{v∈S} x_v.

All retained Gram determinants are positive. Cauchy–Binet gives

    det(F_e^T D_x² F_e)
      = Σ_{B⊂E: B a row basis} a_{eB} exp(Σ_{v∈B}x_v),
      a_{eB}=(det(F_e[B]))² >0.                          (3)

The log is therefore a smooth log-sum-exp. We show g is bounded below even though an exact balanced global scaling need not exist with finite coefficients.

Order the n labels v_1,...,v_n with x_1≥...≥x_n, T_j={v_1,...,v_j}. For each e, scan this order adding a row when it increases local rank, skipping nonmembers. At each prefix T_j the selected rows form a basis of the local row span on e∩T_j, so their count equals rank(e∩T_j). This greedy basis maximizes Σ_{v∈B}x_v: indeed for any basis its prefix counts are at most the corresponding ranks, and summation by parts gives

    max_{B basis of e∩S} Σ_{v∈B} x_v
      = r_e x_n + Σ_{j=1}^{n−1}(x_j−x_{j+1}) rank(e∩T_j).

This proof covers tied and negative x without assuming a uniform matroid; it is the ordinary linear-matroid greedy argument with exact prefix equality. Sum over e and use Σ r_e=bn and R(T_j)≥bj. Each difference x_j−x_{j+1} is nonnegative; the x_n coefficient is exactly bn. Consequently

    Σ_e max_B Σ_{v∈B} x_v ≥ b Σ_{v∈S} x_v.

For each e choose min_{B:a>0} log a_{eB}, a finite number. Equation (3) now shows that g(x) is bounded below by the sum of these minima. No strict interiority or nondegenerate local basis assumption is needed.

To obtain balanced leverage, minimize g(x)+η||x||² for η>0. A minimizer x(η) exists by continuity and coercivity of this regularized function (since g has a common lower bound). Comparing with x=0 gives η||x(η)||²≤g(0)−inf g, and the first-order condition ∇g(x(η))=−2η x(η) implies ||∇g(x(η))||→0 as η↓0. This regularization also handles any common scaling or component-constant directions. The local leverage score ℓ_{ev} is the diagonal entry of the orthogonal projector Q_e onto col(D_x F_e) in R^E. Differentiation of the Gram logdet gives

    ∂g/∂x_v = Σ_{e∋v} ℓ_{ev}−b.

For example the derivative of the Gram matrix in x_v is exp(x_v) times the outer product of its original row, and the logdet derivative is its Gram-inverse quadratic form, exactly the indicated leverage. Therefore along these regularized minimizers

    Σ_{e∋v} ℓ_{ev} → b  for every v∈S.                   (4)

If every e has a uniform row matroid of rank r_0 and the full family is regular k-uniform, one may alternatively balance at the full stock directly by targeting r_0 Delta/k; the uniform-basis average implies the requisite rank-density inequalities. The minimum-density argument is stronger and removes that premise.

## 3. Projection energy and rank inequality

Embed each local dependency projection P_e=I_E−Q_e as an n×n real symmetric PSD matrix supported on E×E (zero if E empty); write M_x=Σ_e P_e. At original label v∈S, which belongs to exactly Delta original edges,

    (M_x)_{vv}=Delta−Σ_{e∋v}ℓ_{ev} → Delta−b.

Every column of the globally scaled feature matrix D_x F is annihilated by each supported P_e, since col(D_x F restricted to E)=col(D_x F_e). The global rank of that matrix equals the unscaled feature rank on S for every finite x, because the diagonal scaling is invertible. Hence every M_x has nullity at least that global rank, independent of x.

For v≠w, by linearity of F at most one e contains both; thus off-diagonal entries from different P_e never add in the same position. Since Q_e is an orthogonal projection of rank r_e, its Frobenius norm squared is r_e. Hence

    Σ_{v≠w}|(M_x)_{vw}|²
     = Σ_e (r_e−Σ_{v∈E} ℓ_{ev}²)
     ≤ bn − (bn)²/(Delta n)
     = nb(1−b/Delta).                                   (5)

The inequality uses Σ_e Σ_v ℓ_{ev}=Σ r_e=bn and Cauchy–Schwarz over exactly Delta n incidences of active S labels in the original bank; singleton/restricted low-rank edges cause no problem. This does not require convergence of individual leverage scores.

For any symmetric PSD matrix, Cauchy–Schwarz on its nonzero eigenvalues gives rank≥(tr M)²/tr(M²) when trace positive. Along the positive-invertible regularizing scalings, tr M=Delta n−bn=n(Delta−b)>0 exactly, diagonal square sum tends n(Delta−b)² by (4), and off-diagonal square sum satisfies (5) uniformly. Thus a limit lower bound on each rank is

    liminf rank(M_x) ≥ n(Delta−b)² / [(Delta−b)²+b(1−b/Delta)].

Since every rank is at most n−rank(F|S), we may rearrange and simplify the complement to obtain (1):

    n − n(Delta−b)²/[(Delta−b)²+b(1−b/Delta)]
        = n b/[Delta(Delta−b)+b].

We take no singular diagonal scaling as a physical transformation and make no claim that the limiting feature matrix retains rank. The rank inequality uses the common rank bound at each finite positive scaling before taking limits. When b=Delta, no nontrivial dependency trace is available and this argument gives no such result; in our geometry k>r_0 guarantees b<Delta.

Monotonicity of b/[Delta²−(Delta−1)b] for 0≤b<Delta and n≤N, with b≤r_0 Delta/k, gives (2) exactly. This proof also makes visible where the linear-bank premise is used: repeated pair occurrences would contribute cross terms to (5).

## 4. Minimum subset is large when each local triple is independent

Assume now every subset of at most three distinct labels in an original e has linearly independent feature rows. For m=|e∩S|,

    rank(e∩S)≥min(3,m),  and for m≥1, min(3,m)≥3m/(m+2).

Let m_e denote all active counts. Since the original bank is Delta-regular and linear,

    Σ_e m_e=Delta n,
    Σ_e m_e(m_e−1)≤n(n−1).

By Cauchy–Schwarz applied to Σ m_e/(m_e+2), omitting zero counts,

    bn = R(S) ≥ 3 Σ_e m_e/(m_e+2)
       ≥ 3 (Σ_e m_e)² / Σ_e m_e(m_e+2)
       ≥ 3 Delta² n/(n−1+3Delta).                        (6)

Combining b≤r_0 Delta/k with (6), and correcting the factor n carefully after division, gives

    n ≥ (3/r_0) Delta k − 3Delta + 1.                   (7)

Indeed b≥3 Delta²/(n−1+3Delta). Equation (7) is only useful when its right side is positive; it is strong in dense linear designs.

## 5. True ordinary EMPTY-sphere contacts: dense pair coverage is obstructed

Let P={p_v} be N DISTINCT true points in R³ (possibly a chosen active labeled subset of a larger finite stock). The designated actual bank edges are exact contact traces of true empty-interior ordinary spheres on the active stock: for each e there is an actual sphere power q_e(x)=|x−c_e|²−r_e², r_e>0, nonnegative on all active stock and zero exactly on e. Inactive extra sites do not help because these same true signed contacts remain exact on the active stock. Assume the edge family is k-uniform, Delta-regular, linear, k>4. Set

    f_v=(1,p_v,|p_v|²) in R⁵.

Every edge has row rank≤4, by its actual nonzero sphere equation, and every three of its distinct points are noncollinear (a line meets a sphere in at most two points), hence any ≤3 f_v are independent. Apply §§1–4 with r_0=4:

    rank(f|S) ≤ 4N/[Delta(k−4)+4],
    n ≥ 3 Delta k/4 − 3Delta + 1.                        (8)

If

    4N < 5[Delta(k−4)+4]                                 (9)

then rank(f|S)≤4 because it is an integer. There is a nonzero affine-quadratic relation

    a|x|²+u·x+c=0    on all p_v,v∈S.

If a=0, u must be nonzero (otherwise a nonzero constant could not vanish on a nonempty stock), giving coplanarity. If a≠0, complete the square: S lies on a common sphere; its squared radius is nonnegative since it contains actual points, and positive if n≥2. A line/singleton subcase cannot contain any triple of original edge labels; our later incidence count in fact guarantees many such triples. No conclusion is being drawn about points outside S.

We now additionally assume

    n_0 := 3 Delta k/4 −3Delta+1 > k,
    (Delta−3) n_0 > 2 N Delta/k,       Delta>3.           (10)

These explicit sufficient inequalities ensure n>k and enough polygon incidence. Restrict each original e to S. Every restriction of size≥3 consists of noncollinear points on its original actual empty-contact sphere, and its actual contact signs on S remain exact.

If S is coplanar, the intersection of that sphere with the plane is a genuine positive-radius circle for every ≥3 restriction. The corresponding empty disk contacts are the full polygons of the planar Delaunay subdivision of S (as usual via planar paraboloid lifting). Their sides are actual planar Delaunay graph edges. Distinct designated original e share at most one label, hence these polygon sides are all distinct across the bank. The planar graph has ≤3n−6 edges.

If S lies on a common sphere, subtraction of the common-sphere equation from the actual query-sphere power gives an affine function on S, nonnegative at every stock point and zero exactly on the restriction. A query sphere IDENTICAL to the common sphere, or an affine function vanishing throughout S for any other reason, would have full S as its contact set, which is impossible because n>k≥|e∩S|. Thus each nonempty proper ≥3 contact corresponds to a true supporting plane and actual face of conv(S). All points on this common sphere are extreme vertices of conv(S) (strict supporting tangent plane at each distinct point). If conv(S) has dimension≤2, any proper support face has dimension≤1, so a noncollinear triple is impossible. If it has dimension 3, every designated ≥3 contact is an actual convex polygon facet, and each side an actual convex-hull edge. Again pairwise linearity makes their sides all distinct across the designated bank, and the 3D hull graph has ≤3n−6 edges.

In either permitted geometry, sum of side counts of the ≥3 polygons is at least

    Σ_{e:|e∩S|≥3} |e∩S|
       ≥ Delta n − 2|F|
       = Delta n − 2N Delta/k.

By (10) this exceeds 3n, a contradiction. This proves:

**No actual ordinary empty-sphere contact bank with the stated regular linear hypotheses exists if (9) and (10) hold.** It is not an impossibility theorem for arbitrary spheres with points inside, general strict ball traces, or nonregular/very sparse incidence systems. Nor does it contradict the sufficient target of packet 323 at sparse critical scales.

## 6. Finite projective plane specializations

For any finite projective plane of order q, axioms give k=Delta=q+1, N=q²+q+1=k²−k+1, each pair of points on exactly one line. This proof is independent of Desarguesian assumptions. In (8), r_0=4 gives

    rank(f|S) ≤ 4(k²−k+1)/[k(k−4)+4].

This is strictly less than 5 for every integer k≥15, since k²−16k+16>0 there. Also n_0=3k²/4−3k+1≥N/2 for k≥10. For k≥15, n_0>k and (k−3)n_0>2N (indeed k−3≥12). Thus (10) holds. We conclude **no finite projective plane of order q≥14 can be represented by exact contacts of actual empty-interior spheres in R³**. This includes mixed full-dimensional/ridge contacts, co-spherical degeneracies within a block, and arbitrary inactive scaffold. For order prime powers the first covered order is 16; no assumption of prime power is needed for the implication if such a plane exists. No claim about q<14.

There is also a related strictly scoped noncrossing polygon obstruction, requiring no sphere condition. Suppose a k=Delta=q+1 projective plane is represented by planar polygons in R³, with each polygon's labeled vertices distinct and **no three of those labeled vertices collinear**, and different polygon interiors disjoint, no labeled corner of one lying on the other except at a common labeled corner, and only shared labeled vertices serving as their contacts. In particular, the stronger convention that closed polygons meet only at their common labeled corners is sufficient. Genuinely strictly convex polygon corners and cyclic polygon vertices satisfy the no-three-collinear premise. The argument does not silently include weak-convex polygons with collinear labeled side points.

Use f_v=(1,p_v) in R⁴ instead, r_0=3. Equations (2),(7) give

    rank(f|S) ≤ 3(k²−k+1)/[k(k−3)+3],
    n ≥ k²−3k+1.

For k≥8 the first quantity is strictly less than 4 (k²−9k+9>0), so S is coplanar. For every original polygon with at least three active S labels, its entire polygon plane is this same plane, because the three labels are distinct noncollinear. Their ENTIRE boundaries thus form a noncrossing planar graph on at most N original labeled vertices (including those not in S). Under the stated open-interior convention, a transverse crossing of two side interiors in this common plane would force overlap of polygon interiors locally. A collinear side overlap or a corner-to-side interior contact would put a labeled corner on another polygon other than at its common labeled corner (the only remaining coincidence of entire sides would share two labels). These are ruled out, and linearity forbids repeated sides. Therefore crossings of boundary segments are allowed only at their common labeled vertices. Each original polygon contributes exactly k boundary sides, so the count of these sides is at least the active incidence sum k n−2N. For k≥8,

    k(k²−3k+1)−2(k²−k+1) > 3(k²−k+1),

as direct expansion k³−8k²+6k−5>0 (at k=8 equals43, and positive increasing thereafter). This contradicts the planar edge bound ≤3N−6. Hence **no projective plane of order q≥7 has such a noncrossing representation by polygons with no three collinear labeled vertices in any polygon**. This is NOT a solution to the more specific PG(3) convex-polygon question, nor to the Steiner triple-system question, nor does it exclude collinear labeled polygon corners. The sphere-contact theorem above does not require a pre-existing polygon representation.

## 7. Provenance/novelty scope

Rank methods here are inspired by the design-matrix and Sylvester–Gallai literature, especially Z. Dvir, S. Saraf and A. Wigderson, *Improved rank bounds for design matrices and a new proof of Kelly's theorem*, https://arxiv.org/abs/1211.0330; Z. Dvir and A. Hu, *Sylvester-Gallai for Arrangements of Subspaces*. We use direct local dependency orthogonal projections and trace energy, not an asserted new rank theorem citation. Sections 2–3 explicitly prove the needed determinant-balancing and rank inequality rather than assuming a standard generic matrix rank bound. The combination with true ordinary empty-sphere contacts, min-density subset, and planar face-edge budget gives the stated geometric obstruction.

W. Evans, P. Rzążewski, N. Saeedi, C.-S. Shin, A. Wolff, *Representing Graphs and Hypergraphs by Touching Polygons in 3D*, arXiv:1908.08273v3, https://arxiv.org/html/1908.08273v3, §3.2 "Projective Planes", Observation 3.17, considers PG(3) and gives non-coplanarity of its convex quadrilateral faces in a hypothetical representation; numbered Open Problem 3.15 concerns larger Steiner triple systems, not our condition. Their corner convention need not guarantee no collinear labeled sides. We report only a large-order scoped no-three-collinear obstruction related to their direction, not an external-open-problem closure for PG(3) or any numbered problem.

Together with packet 323 this says: density sufficient for weighted sampling hardness does not by itself ensure a geometric realization. The dense projective-plane/near-complete pair-cover architecture is ruled out for genuine empty sphere contacts by a rank/planarity obstruction. The sparse Hoshen–Samotij arithmetic line regime has Delta(k−1) much smaller than N, so (9) fails there; no free C2 result follows. Native finite controls check incidence designs, exact matroid greedy/rank-prefix identities and minimum subset estimates, local rational projections and global annihilation, and exact balanced examples/threshold arithmetic. These do not substitute for the regularized scaling proof.
