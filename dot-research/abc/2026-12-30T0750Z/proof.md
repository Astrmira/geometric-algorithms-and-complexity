# C5: deletion-dual h-polynomials give higher shallow-cap bounds

Status: proved for convex-position affine-general-position point sets, with exact finite controls; this is a new general fixed-threshold omission-count tool, not the unresolved H(16,3) determination. This supplement generalizes the earlier exact 4-cap identity in a different direction. The sharper special r=3 and r=4 results remain preferred at those thresholds.

## 1. A general geometric deletion dual

Let P be n distinct points in convex position in R^d, with every at most d+1 labels affinely independent. Let T be a minimal nonface of the convex hull (2 <= t=|T| <= d): every proper subset is a face, T is not. Put m=n-t, q=d-t+1, D=n-d-2. Assume D>=1. Project the m outside points to the q-dimensional quotient by the direction space of aff(T), and translate the common image of T to 0. Write these outside images y_i. A separating linear functional in the quotient is precisely an affine hyperplane through T strictly separating it from the outside. Thus T is a face iff the origin is outside the convex hull of the projected outside points. In particular 0 belongs to that hull for a nonface.

No subset of at most q outside points has 0 in its projected affine hull: it would give an affine dependence on the union with T, whose size is at most d+1. Consequently 0 is actually interior to the projected hull (otherwise apply Caratheodory within a supporting hyperplane); all minimal representations of 0 use exactly q+1 projected points, affinely independent, with strictly positive coefficients. Their lifted affine intersection with aff(T) lies in the relative interior of conv(T). Indeed, if one of the affine coefficients of T were nonpositive, moving its negative terms to the other side gives intersecting convex hulls of a nonempty proper subset of T and points disjoint from that subset. That contradicts the exposing functional of this proper face. Hence every representation support B is an actual Radon circuit with positive/negative sides T and B. Conversely each such circuit gives a support. The proof uses only affine GP and minimality, not a numerical perturbation.

Consider the bounded polytope

    L_T = {lambda in R^m : lambda_i >= 0, sum(lambda_i)=1, sum(lambda_i y_i)=0}.

Since 0 is interior, one can prescribe a sufficiently small positive common mass at every outside point and represent the remaining translated target in the projected hull. Therefore L_T has a point with every coordinate strictly positive. Its affine equations have rank q+1, and its dimension is D=m-q-1=n-d-2. Every vertex has exactly q+1 positive coordinates: any feasible representation with more positive coordinates has a nonzero kernel direction on that support, allowing both signs of a small perturbation, while q or fewer is prohibited by GP. Every representation on q+1 outside labels is a vertex, by their affine independence. Thus vertices are in bijection with the supports B above.

Call an outside label essential if it belongs to every support B (equivalently removing that label makes T a face). Let u be the number of essential labels. Since D>=1, L_T has at least two vertices with distinct supports; u<=q. The essential coordinate inequalities are strictly slack everywhere. For every nonessential label i, some support avoids i, so 0 is in the interior of the hull after removing i. The same positive-weight argument yields a point with lambda_i=0 and every other coordinate positive. Thus the coordinate face i is a genuine facet of dimension D-1. Different such coordinates give distinct facets, since at this point no other coordinate vanishes. All facets arise from coordinate inequalities. A vertex has exactly m-(q+1)=D zeros, all nonessential, so L_T is simple. Polish: this step does not merely count inequalities; it proves their irredundant facet status and distinctness.

Take the combinatorial polar of L_T after choosing an interior point in its D-dimensional affine hull. Its boundary complex K_T is a simplicial convex polytope of dimension D, with f=m-u vertices and codimension (number of vertices minus dimension)

    c=f-D=q+1-u >= 1.

The vertices are indexed by nonessential coordinates. A set S of these vertices is a face of K_T precisely when the corresponding coordinate facets of L_T have nonempty intersection, equivalently some support B avoids S. Every support B produces the facet consisting of its D zero coordinates. That description includes the empty face; no essential label is a vertex of K_T.

Deleting a set S of outside labels makes T an exposed face of the remaining stock iff it hits every support B. Thus an inclusion-minimal deletion set of size >=2 avoids essential labels, and such deletion sets are in one-to-one correspondence with the minimal nonfaces of K_T of that size. There are no multiplicity factors (unordered subsets); essential singleton deletions are kept separate. Even if the remaining stock is small, strict quotient separation still decides whether T is a face. A deletion hitting all supports leaves origin outside the projected hull, including the empty hull convention.

### 1a. Quantitative bound on higher minimal deletions

Let b_l(T) count inclusion-minimal deletions of l outside labels. For l>=2 with 2(l-1)<D,

    b_l(T) <= binom(c+l-2,l) = binom(q-1-u+l,l).              (1)

In particular, for a missing pair in R^4, q=3 and c=4-u. For n>=11 the l=3 bound is 10,4,1,0 for u=0,1,2,3, respectively; for n>=9 the l=2 bound is binom(4-u,2) as obtained earlier by the lower bound theorem. The condition is not claimed for arbitrary high l or D.

Here is a direct algebraic proof with the required degree preservation. The face ring of K_T over Q is S/I, where S=Q[x_1,...,x_f] and I is generated by squarefree monomials of minimal nonfaces. In degree l, b_l is exactly dim(I_l / S_1 I_{l-1}), since distinct minimal monomials are linearly independent modulo multiples of lower-degree monomials. Each degree-one parameter theta in a regular sequence on S/I is nonzero, and the quotient polynomial ring S' = S/(theta) has one fewer independent variables. If J is the image of I, the natural induced map

    I_l / S_1 I_{l-1}  -->  J_l / S'_1 J_{l-1}

is surjective. Its kernel is zero: lift any expression in S'_1 J_{l-1} to S_1 I_{l-1}; the remaining polynomial lies in I_l intersect theta S_{l-1}. If theta a is in I_l, injectivity of multiplication by theta in (S/I)_{l-1} implies a in I_{l-1}. Thus the remainder is theta a in S_1 I_{l-1}. The argument works also when multiplication is injective only in degree l-1.

The boundary of a simplicial convex polytope has a Cohen-Macaulay face ring. Choose the degree-one l.s.o.p. theta_1,...,theta_D arising in the Danilov-Jurkiewicz cohomology presentation for the projective simplicial toric variety of the fan over the faces of a rational realization of K_T (with interior origin). Cohen-Macaulayness makes this sequence regular, so eliminate its members successively by the preceding lemma. The resulting polynomial ring has c independent variables: theta_1,...,theta_D are linearly independent, and the original I has no linear terms, since all f labels are vertices. Write the quotient as A = S_c/J. Its Hilbert function is the h-vector.

Hard Lefschetz supplies omega in A_1 such that multiplication A_i -> A_{i+1} by omega is injective whenever 2i<D (factor the isomorphism by omega^{D-2i}). In particular omega is nonzero because A_0=Q. Take a nonzero linear lift in S_c. Under 2(l-1)<D one more application of the same degree-preservation lemma gives b_l as the minimal generator dimension of an ideal in a polynomial ring in c-1 variables. Its dimension cannot exceed the entire homogeneous degree-l space of that ring, proving (1). If c=1, the last polynomial ring is Q with no positive-degree terms; the bound is zero, not a negative number. We use binom(a,b)=0 for nonnegative a<b.

We may use a rational realization even when the original P is real: the fan over K_T's faces is realizable rationally with the same combinatorial type by small vertex perturbation of the simplicial dual; equivalently perturb the projected y_i rationally. For the latter argument, every subset of q+1 projected labels either contains 0 strictly inside its affinely independent simplex (positive barycentric coordinates and nonzero determinant) or the origin has positive distance from its compact convex hull. The first status is open, and the second is open, even if that absent simplex is degenerate. Finitely many subsets suffice. The support sets B are unchanged; GP forbids a smaller support, and after a sufficiently small perturbation all smaller sets still avoid the origin by positive distance. Therefore both the facets of K_T, which are the complements of supports, and its entire face lattice are unchanged. Full dimension, simple coordinate facets, and strict positive feasible point persist as proved above. The rational dual can be formed with a rational interior point. No generic-position assertion about a nonrational toric fan is needed.

Classical inputs (not new proofs here): Stanley 1980, *The number of faces of a simplicial convex polytope*, Advances in Mathematics 35, 236-238, https://math.mit.edu/~rstan/pubs/pubfiles/46.pdf (hard Lefschetz and g-theorem necessity); Stanley's *The number of faces of simplicial polytopes and spheres*, https://www-math.mit.edu/~rstan/pubs/pubfiles/54.pdf , Section on Danilov's cohomology presentation (Danilov Theorem 10.8 and Remark 10.9, extending Jurkiewicz), for the explicit face ring modulo degree-one system of parameters; and standard Cohen-Macaulay property of boundary complexes, e.g. Stanley 1975, *The upper bound conjecture and Cohen-Macaulay rings*. These inputs apply to the actual simplicial convex dual, not an arbitrary deletion complex.

## 2. Exact generating function for shallow oriented planes in R^4

Specialize to d=4, n>=9, and put s_k = number of strict affine halfspace traces of size exactly k in P. Let e=s_2. Pair caps and edges coincide: an edge is exposed; conversely if an affine functional strictly separates A={a,b} from all others, modify its linear part toward an exposing functional of the lower of the two, so their scores tie before either crosses any exterior score. This exposes precisely A. Equivalently, for a nonedge the projected origin lies in the hull of outside images and, by convex position as above, the original segment meets the outside convex hull, forbidding strict separation.

Let F_i count oriented affine hyperplanes passing through four labels with exactly i strictly positive outside labels (i=0,...,n-4), with both orientations counted separately. Other labels lie strictly off the plane by affine GP. Each four-tuple gives precisely two oriented planes, so sum_i F_i = 2 binom(n,4). For each missing pair A use K_A above, with D=n-6; h_A(z)=sum_{S in K_A} z^{|S|}(1-z)^{D-|S|}. This is the ordinary h-polynomial of its simplicial dual. Let h_{A,j} be its coefficients, zero outside 0,...,D. Define g_{A,j}=h_{A,j}-h_{A,j-1}, including g_{A,0}=1 and g_{A,-1}=0.

**Exact identity for every 0<=i<=n-4**:

    F_i = (i+1)binom(n,2) - binom(i+2,2)n
          - sum_{A missing pair} (g_{A,i} - g_{A,i-1}).       (2)

Proof. Independently retain each point with probability p=1-z (0<p<1), forming a convex-position restricted sample S. The expected number of oriented empty-positive-side planes through four retained labels is p^4 F(z) with F(z)=sum_i F_i z^i: the supporting four labels must be retained, all positive-side points absent, negative side arbitrary. This expectation is also the expected number e(S)-|S| plus the explicit correction for samples of sizes one and two. For |S|>=5, GP gives a simplicial full-dimensional 4-polytope, with face incidence f_2=2f_3 and Euler f0-f1+f2-f3=0, hence facets f3=e(S)-|S|. For sizes 4,3,0 the same identity holds with both orientations counted (2,0,0 respectively); sizes 1,2 have e(S)-|S|=-1 rather than 0. Accordingly,

    p^4 F(z) = E[e(S)] - np + np z^{n-1} + binom(n,2)p^2 z^{n-2}.

Every retained original edge stays an edge. A missing pair A, conditional on its two labels kept, remains missing exactly when the outside deletion set avoids essentials and is a face of K_A. Its conditional probability of remaining missing is

    sum_{U in K_A} z^{|U|}p^{m-|U|} = p^4 h_A(z),

because m=n-2 and m-D=4. This includes all outside sampling cases and does not assume the retained set is full-dimensional. Thus E[e(S)]=p^2[binom(n,2)-p^4 sum_A h_A(z)]. Substitute and divide by p^4:

    F(z) = binom(n,2)/p^2 - n/p^3 - p^2 sum_A h_A(z)
           + n z^{n-1}/p^3 + binom(n,2) z^{n-2}/p^2.

For coefficients of degrees 0,...,n-4 the last two terms vanish. Expanding p=(1-z) gives (2). This identification is a formal power series identity derived from the polynomial sampling identity on 0<z<1. The exact terms and the index range prevent using an asymptotic sampling approximation.

For 0<=j<=floor(D/2), the g-theorem (or hard Lefschetz quotient in Section 1a) gives

    0 <= g_{A,j} <= binom(j+2,2).

Indeed A/(omega) is generated in degree one by at most c-1<=3 variables; its degree-j dimension is g_{A,j} because multiplication from A_{j-1} is injective in this range (j=0 separately). Note that for j beyond the middle g can be negative, so all following estimates enforce the allowed range.

## 3. K-set polytope and stronger 2-simplicial lower-bound theorem

Define Q_k=conv{sum_{i in U} p_i : |U|=k}, 1<=k<=n-1. This is full-dimensional: for any two labels a,b one can choose k-1 other labels disjoint from both, so p_a-p_b occurs as a difference of its generating points; these span R^4. Its vertices are in bijection with strict k-caps. Each strict cap uniquely maximizes the corresponding linear functional among all k-sums, so its sum is a vertex with no other cap or subset having the same sum. Conversely any vertex has an exposing linear functional in an open normal cone; choose it generically to distinguish all input scores (finitely many nonzero differences). Its unique largest k scores yield a strict cap. Thus f0(Q_k)=s_k.

For any nonzero functional exposing a proper face, the maximizing k-subsets consist of all labels with score strictly higher than the kth value, plus j labels selected among q equal-score labels. If the face has positive dimension, 1<=j<=q-1. Affine GP permits q<=4. The q tied labels are affinely independent, so this face is an affine copy (plus a translation) of the hypersimplex Delta(q,j); the affine map from its sum=j hyperplane is injective by affine independence. Its dimension is q-1. In particular every 2-face is a triangle (q=3,j=1 or 2), and facets (3-faces) have q=4 with j=1,2,3. For j=1,3 the facet is a tetrahedron; for j=2 it is an octahedron. Each corresponding oriented four-label plane has exactly i=k-j points strictly above. This is a bijection: the plane's linear part defines the facet, and a facet of a full-dimensional polytope has a unique outward normal ray, which determines the tied kth value and labels. Distinct combinatorial facets therefore are not counted twice.

Put

    T_k = F_{k-1}+F_{k-3},  O_k = F_{k-2},

and take unavailable F-index values to be zero. Here T_k,O_k are tetrahedral/octahedral facet counts for the range used below. Each tetrahedron has four triangular ridges, each octahedron eight, each ridge lies in exactly two facets. It follows that f2(Q_k)=2T_k+4O_k. Euler gives f1(Q_k)=s_k+T_k+3O_k.

Apply Kalai's 2-simplicial polytope edge lower bound: every d-dimensional convex polytope all of whose 2-faces are triangles satisfies f1>=d f0-binom(d+1,2). This is the explicitly stated 2-simplicial specialization of Theorem 1.4 in G. Kalai, *Rigidity and the lower bound theorem I*, Inventiones Mathematicae 88 (1987), 125-151, https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Kalai/kalai.rigidityI.pdf . Q_k is a full-dimensional convex 2-simplicial 4-polytope, so

    3s_k <= T_k+3O_k+10.                                      (3)

This invokes the genuine 2-simplicial extension, not the simplicial-only version of Barnette's bound.

For comparison there are two weaker bounds, useful as independent cross-checks: every vertex is in at least four facets, giving s_k<=T_k+1.5 O_k. Alternatively split every octahedron along one of its three opposite-vertex diagonals into four tetrahedra. Its interior diagonal is not an existing polytope edge; it cannot be reused in a different facet, since relative interiors of distinct facets are disjoint. The triangulations coincide on all preexisting triangular ridges. They therefore form a triangulated 3-sphere with f0=s_k and f1=s_k+T_k+4O_k, no new vertices and exactly one new edge per octahedron. Kalai's triangulated-manifold edge lower bound (Theorem 1.1/1.2 in the same paper) applies and gives 3s_k<=T_k+4O_k+10. It is weaker than (3); no unproved polytopality of this triangulation is asserted.

## 4. Uniform fixed-k cap bound

Let R=binom(n,2)-e be the number of missing pairs. For k>=4, n>=2k+4,

    s_k <= [5(k-1)/3] binom(n,2) - [(5k^2-5k+2)/6]n
           + [(k-2)(3k-5)/6]R + 10/3.                         (4)

Indeed all four relevant g indices k-1,k-2,k-3,k-4 are nonnegative and <=floor((n-6)/2). Insert (2) into (3). The missing-pair contribution to (T_k+3O_k)/3 is

    [-g_{k-1}-2g_{k-2}+2g_{k-3}+g_{k-4}]/3
    <= [2binom(k-1,2)+binom(k-2,2)]/3
    = (k-2)(3k-5)/6

per pair. The remaining two coefficients follow by direct binomial expansion. This is exactly (4). Since e>=4n-10 by the lower bound theorem for the original simplicial convex 4-polytope, R<=binom(n,2)-4n+10. In particular

    s_k <= [k(3k-1)/12] n^2 + O_k(n),                        (5)

with the explicit linear correction available in (4). For k=5,6,8 the leading coefficients in (5) are 35/6,17/2,46/3, rather than the monograph's previous general 2(k+2)^2 coefficients 98,128,200. The earlier first-degree facet incidence bound would give k(3k+1)/8; intervening triangulated bound would give k(2k-1)/6. The direct 2-simplicial bound is strictly better. The known special k=3 and k=4 bounds (7/6)n^2+O(n) and 3n^2+O(n) are retained.

These are fully geometric bounds on all strict signed caps, hence also on one-sided ball traces in R^3 and on any restricted ellipse families whose standard lift to R^4 lies in convex position (the ordinary paraboloid/Veronese lifts used in the C5 monograph). For finitely many strict traces of a degenerate physical lift, choose one witnessing affine functional for each and a strict exposing functional for each lifted vertex. A common small arbitrary perturbation preserves all signs and all exposed vertices; avoid determinant-zero sets to enforce affine GP. If the underlying physical family is defined by closed balls/ellipses, finite traces can be made strict by increasing radius/scale slightly while retaining exclusion of the finite complement. One need not stay in the physical lift manifold because the signed cap upper bound is for all convex-position R^4 configurations. This is an upper bound, not a claim all signed caps are physical. The results do not settle H(16,3), fixed-threshold sharp constants, or asymptotic optimality.

## 5. Finite exact replay and scope

The companion replay uses integer lifted configurations (16 reused independently certified stocks plus a new actual 20-point integer paraboloid lift). It recomputes all four-contact hyperplanes with signed exterior products and all five-point determinants and six-point Radon supports through fraction-free integer arithmetic, including every exact circuit residual. These are two different geometric computations, used respectively for F_i and for the complementary-support face lattices entering (2).

It constructs each K_A by listing every subset of each support complement; these are precisely face sets by Section 1. Its h-vector is computed by binomial expansion of the face polynomial, and minimal deletions by direct immediate-subset tests, not inferred from the claimed g-vector. It compares the full F_i coefficients one by one. It also constructs each Q_k facet from the actual contact sets, all edges and triangular ridges, checks duplicate-free facets, twofold ridge incidence, all cap sums distinct, Euler and the lower bound. Chambers of the affine score arrangement in R^5 are pointed full-dimensional cones because input homogeneous vectors span R^5. Each chamber has an extreme ray with exactly four independent tight input constraints, by affine GP. Perturbing near such a ray assigns arbitrary signs to the four independent constraints while keeping all remaining signs fixed. Therefore the catalogue of side masks plus contact subsets enumerates all strict traces. The checker verifies all selected cap labels are vertices of its facet incidence structure.

The controls explicitly separate the genuine physical lifts from the one free four-dimensional relaxation stock. They are not a proof that every combinatorial possibility is realized. Across 17 stocks: 470 missing-pair simple polytopes; 24,556 four-contact planes, 303,900 strict side inequalities; 60,780 five-point determinants; 119,191 six-point circuits and 595,955 exact residuals; 32,770 blocker supports; 273,125,088 support-facet subset visits and 13,331,652 distinct dual face visits; 5,287 h-symmetry and 2,875 g-bounds; all 192 oriented plane coefficient checks; 70,255 explicit k-set facet constructions, 376,384 ridge and 564,576 edge incidences, 24,905 distinct cap sum checks and 69 cap-bound checks; 639,492 higher nonface minimality checks. No failed condition. The new actual n=20 stock has s5=520,s6=672,s7=789,s8=908, and F_i [79,198,355,500,652,769,888,941,926,941,888,769,652,500,355,198,79]. The proof concerns upper bounds; these counts are controls, not claimed maxima of s_k.

All proof statements are independent finite-dimensional convex geometry/combinatorics. No universal algorithm or computational-hardness claim is made.