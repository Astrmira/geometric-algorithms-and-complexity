# C6: all-parameter geometric tetra embeddings of cyclic-block Hales–Jewett line subfamilies

For the four-letter word cube \(\{0,1,2,3\}^n\), fix a block length \(1\le \ell<n\), and allow as wildcard sets all cyclic intervals of exactly \(\ell\) coordinates. With every other coordinate fixed arbitrarily, each wildcard set gives the usual synchronized four-point combinatorial line. **For every \(n,\ell\) there is a genuine rational linear embedding of this entire four-uniform restricted line hypergraph into \(\mathbb R^3\): every selected four-set spans a tetrahedron, and any two meet only in their common vertices.** This includes all \(n\) axis directions (\(\ell=1\)). It also extends to all rotations of any fixed nonempty proper wildcard subset with nonzero first Fourier sum, as detailed below.

The construction deliberately uses a controlled second- and third-order perturbation of an affine word placement. It avoids the earlier forced-degeneracy obstruction because the selected directions have strictly opposite transverse curvatures for every pair that can meet; synchronized additive triples with coplanar directions cannot occur under these direction conditions. It does not prove embeddability of the unrestricted HJ line family, regularity/Delaunay, or high asymptotic transversal ratio. The earlier actual partial 52-line embedding of \(HJ(4,3)\) is independent and includes a larger subfamily in that specific small cube.

## 1. A general direction and curvature construction

Let \(\mathcal S\) be a finite collection of distinct nonempty wildcard subsets of \(n\) coordinates. Put
\[
      p_\sigma^0=\sum_{i=1}^n \sigma_i v_i\in\mathbb R^3 .
\]
Write \(V_S=\sum_{i\in S} v_i\), and choose a common nonzero vector \(w\). Suppose:
1. distinct affine cube word points have distinct images, and the map \(\sigma\mapsto p_\sigma^0\) preserves every pair of chosen combinatorial line segments' intersection type;
2. for every chosen \(S\), \(V_S\) is not parallel to \(w\);
3. for every distinct \(S,T\in\mathcal S\), the two scalars
\[
\begin{split}
    (V_S\times V_T)\cdot (V_S\times w)&>0,\\
    (V_S\times V_T)\cdot (V_T\times w)&<0
\end{split}
\]
hold (in particular the two directions are nonparallel; these inequalities are symmetric in swapping the ordered names).

Define a single point bank
\[
 p_\sigma^\epsilon
 =\sum_i \sigma_i v_i
   +\epsilon\sum_i\sigma_i^2(v_i\times w)
   +\epsilon^2\sum_i\sigma_i^3w\qquad(\epsilon>0).
\]
For each line with variable set \(S\), its four points as variable \(t=0,1,2,3\) are a common translation plus
\[
            t V_S+\epsilon t^2 Q_S+\epsilon^2 t^3 R_S,
       \quad Q_S=V_S\times w,\quad R_S=|S|w .
\]
The three coefficient vectors \(V_S,Q_S,R_S\) are independent by item 2, so the four distinct moment parameters give a full tetrahedron for every \(\epsilon>0\).

If two original line segments are disjoint, they are compact and have positive distance in the finite bank, so sufficiently small perturbation keeps their four-point convex hulls disjoint. If two distinct selected lines meet, they meet in exactly one common word (or, for two lines with the same variable set, they are disjoint). At a common word \(\sigma\), write \(a,b\in\{0,1,2,3\}\) for the two line parameters. Their tangent derivatives at that point are
\[
       T_S=V_S+2\epsilon aQ_S+3\epsilon^2 a^2R_S,\qquad
       T_T=V_T+2\epsilon bQ_T+3\epsilon^2 b^2R_T .
\]
The separator plane through the common perturbed vertex has normal \(N_\epsilon=T_S\times T_T\), tending to \(V_S\times V_T\). For any other parameter \(t\ne a\) on the first line, its displacement from the common perturbed vertex has exact normal value
\[
  N_\epsilon\cdot(p^\epsilon(t)-p^\epsilon(a))
   =(t-a)^2\bigl[\epsilon\,N_\epsilon\cdot Q_S+
                    \epsilon^2(t+2a)N_\epsilon\cdot R_S\bigr].
\]
The linear Taylor term is annihilated by the choice of plane. By item 3 this value is strictly positive for small \(\epsilon\); the analogous expression on the second line is strictly negative. Thus all three exclusive vertices of the two tetrahedra are on strictly opposite sides, and they meet only in their common vertex. As the total family is finite, one common sufficiently small positive \(\epsilon\) works simultaneously for every pair, including every disjoint pair. Distinct point locations also persist from item 1. For rational \(v_i,w\), choose rational small positive \(\epsilon\), giving an actual rational geometric embedding.

This explicit curvature construction gives a sufficient condition on the projected direction system. It is not a universal method for all wildcard subsets: e.g. two disjoint variable sets and their union have coplanar directions, and the three pairwise opposite curvature signs cannot all hold, agreeing with the preceding first-order obstruction.

## 2. Achieving the direction condition for a whole cyclic wildcard orbit

First work with real vectors
\[
 v_i^*=(1,\cos(2\pi i/n),\sin(2\pi i/n)),\quad
 w=(1,0,0).
\]
For each cyclic interval \(S\) of length \(\ell\), its sum direction \(V_S^*\) has first coordinate \(\ell\) and planar last-two-coordinate vector of norm
\[
                       \rho=\frac{\sin(\ell\pi/n)}{\sin(\pi/n)}>0 .
\]
Their planar arguments rotate equally around the circle, so the \(n\) distinct wildcard blocks give distinct directions with the same positive first coordinate and same norm. For two distinct such directions \(U,V\), the vector identities give
\[
\begin{split}
 (U\times V)\cdot(U\times w)
     &=\|U\|^2(V\cdot w)-(U\cdot V)(U\cdot w)
       =\ell(\|U\|^2-U\cdot V)>0,\\
 (U\times V)\cdot(V\times w)
     &=(U\cdot V)(V\cdot w)-\|V\|^2(U\cdot w)
       =-\ell(\|V\|^2-U\cdot V)<0.
\end{split}
\]
Each direction is nonparallel to \(w\) by \(\rho>0\). These are strict inequalities, hence all persist under sufficiently small changes in the individual \(v_i\).

We may choose these changes to also ensure item 1 of Section 1. In the original affine cube in \(\mathbb R^n\), all distinct combinatorial-line segments intersect only when they share a word. To see this, consider their wildcard direction sets \(S,T\). If equal, distinct lines are parallel and separated by a fixed coordinate. If disjoint, both intersection parameters (if they intersect) must be fixed symbol values imposed by the other line's constants. If overlapping and unequal, the common coordinate forces the two parameters equal, and a coordinate in the symmetric difference fixes that parameter to a symbol. Thus every intersection is a shared word. The affine span of any two lines has dimension at most three. A generic linear map to \(\mathbb R^3\) is injective on each of these finitely many affine-span direction spaces, and on every nonzero difference of word vertices; failure on each specified subspace is a proper algebraic rank condition. For \(n<3\) take full rank into \(\mathbb R^3\). Hence the choice of matrix entries ensuring all line-intersection types and word distinctness forms a dense open set. It intersects the open strict direction-sign neighborhood around the \(v_i^*\), and we can choose rational vectors within this intersection (also rational \(w\)). This proves all hypotheses of Section 1 for every finite \(n,\ell\), using genuine real intersection geometry rather than treating the unperturbed collinear strings as tetrahedra.

More generally let \(\mathcal S\) be the distinct cyclic rotations of any fixed nonempty proper wildcard subset \(S_0\), with \(\sum_{i\in S_0} e^{2\pi \mathrm{i} i/n}\ne0\) (here \(\mathrm{i}=\sqrt{-1}\)). All rotated sums have the same first coordinate \(|S_0|\) and nonzero common planar norm, and their arguments rotate by multiples of \(2\pi/n\). They are distinct: a nontrivial cyclic period of the subset would force this Fourier sum to equal a nontrivial unit rotation of itself, hence zero. The same strict inequalities and generic rational perturbation proof apply. Cyclic intervals of length less than \(n\) satisfy the nonzero-sum condition explicitly.

Thus there is an all-parameter geometric tetrahedral line family with a controlled spatial curvature law; the unrestricted Hales–Jewett family remains outside it. No inference is made that a single orbit already yields a useful density/transversal theorem (density Hales–Jewett relies on an unrestricted wildcard family), nor that these tetrahedra extend to any specific ordinary Delaunay triangulation.

## 3. Independent exact physical controls

Run `node check.mjs. For eleven banks on \(n=2,\ldots,6\) (all \(1\le\ell<n\) for \(n\le4\), and specified larger examples), choose reproducible integer direction vectors near the scaled circular vectors, verify the strict direction inequalities exactly, and form all labeled points by the displayed rational perturbation with a common integer denominator for their coordinates.

For every pair of **disjoint** original line segments, explicitly choose an integer affine-separating normal at the baseline (cross-product normal of skew lines, or exact endpoint-to-segment closest-point normal when coplanar/parallel). Verify the strict gap of the final tetrahedra under this same separator after perturbation. For every pair of lines meeting in one word, compute the exact corrected derivative cross-product plane given above and directly test all six exclusive vertex values for strict prescribed opposite signs. Verify vertex distinctness at baseline and full nonzero tetra volume. The finite epsilon values are selected by a deterministic shrinking power-of-ten search; the final accepted banks are all rational with explicit direction coordinates and \(\epsilon\) denominators in the result.

The complete controls are 944 tetrahedral line sets and 95,224 unordered tetrahedron-pair strict separator checks, across 11 independent stocks, with 97,134 reported checks. In particular the \(n=3,\ell=1\) bank embeds all 48 axial lines on 64 points, but the separate \(n=3,\ell=2\) bank embeds the 12 two-variable cyclic block lines, not both families in one stock. They must not be combined as a solution to 60 lines: different block sizes use separate direction banks. The previous 52-of-61 \(HJ(4,3)\) extrusion remains the stronger single-bank mixed positive result.

Scope: actual three-dimensional tetrahedral compatibility of this restricted but all-parameter combinatorial-line family, not full \(HJ(4,n)\), arbitrary four-polytopes, or asymptotic transversal saturation.
