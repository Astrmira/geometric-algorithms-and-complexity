# Precision-free two radius bands at a robustly central shallow marker

A local partial reduction for the remaining common-projection localization problem of main note 103. It limits the curvature/radius coding at a shared marker **when it is robustly interior to the tangent-plane projection** of a shallow local hit stock. It does not claim that every row has many such markers (convex-position projection stocks are a genuine remaining case).

## 1. Physical hypotheses and comparison lemma

Fix a label p in an open ball \(I=B(c_I,r_I)\). Place p at the origin. Let \(d_I=\|c_I\|>0\), \(n_I=c_I/d_I\), and define true power \(g_I(v)=r_I^2-\|v-c_I\|^2\). Let \(Q_I\) be a local set of additional hit labels with \(\|v\|\le \ell\), where \(\ell\le\epsilon_0 d_I\); the small fixed \(\epsilon_0\) will depend on fixed a>0 and C≥1. Assume
\[
0<g_I(p)\le a^2\ell^2/2,\qquad 0<g_I(v)\le C\ell^2 \quad(v\in Q_I).
\]
For a second open ball J containing p, suppose it misses all the labels in some subset \(Q'_I\subseteq Q_I\) whose orthogonal projection to \(n_I^\perp\) has convex hull containing the disk of radius \(a\ell\) centered at 0. These are hypotheses on actual physical points, not projected sign substitutes. A miss may lie on the boundary; nonpositive power suffices.

Write \(c_J=z n_I+w\), \(w\perp n_I\). For a point v write \(v=u+h n_I\). The exact power identity gives
\[
h=\frac{\|v\|^2+g_I(v)-g_I(p)}{2d_I},\qquad
|h|\le C_1\ell^2/d_I
\tag{1}
\]
with \(C_1\) depending only on the fixed C,a. The J-miss inequality is
\[
2w\cdot u+2zh\le \|v\|^2-g_J(p)\le \ell^2 .
\tag{2}
\]

Choose opposite tangent vectors of length \(a\ell\) in the disk, each represented by convex combinations of the actual projected labels, and average their coefficients. This produces a convex combination of actual \(v\in Q'_I\) with average projection zero and average squared length \(Q\ge a^2\ell^2\) by Jensen's inequality on each separate combination. Its average height \(H\) satisfies
\[
2d_I H=Q+\overline{g_I(v)}-g_I(p)\ge Q/2.
\]
In particular \(H>0\), even if some individual heights are negative. Averaging the true J-miss powers now yields
\[
2zH\le Q-g_J(p)\le Q,\qquad z\le 2d_I.
\tag{3}
\]
This is a one-sided bound; we do not assert \(|z|\le2d_I\).

For \(w\ne0\), the projected disk condition supplies an actual v whose \(u\cdot w/\|w\|\ge a\ell\) (take the supporting value of a convex combination). Apply (1)--(2), obtaining
\[
\tag{4}
\|w\|\le C_2\ell(1+|z|/d_I).
\]
For w=0 the same holds trivially. Equations (3)--(4) are precision-free, with no dependence on any point separation other than the stated local robust interior.

Let \(d_J=\|c_J\|\). Choose \(\epsilon_0\) sufficiently small and \(L_0\) sufficiently large depending only on a,C (e.g. take \(L_0\ge100\), \(2C_2\epsilon_0<1/20\)). If \(d_J\ge L_0 d_I\), then \(\|w\|/d_J<1/10\), by (4), since \(|z|\le d_J\). The positive sign of z would force \(z/d_J>\sqrt{1-1/100}\), contradicting (3). Therefore
\[
\tag{5}
\|n_J+n_I\|<1/5,\qquad n_J=c_J/d_J .
\]
In words, a much more distant ball center excluding the central shallow stock must be nearly antipodal to I's inward normal. J itself requires no local centrality or shallow-power assumption for this comparison.

## 2. Two bands theorem

Consider any collection of balls all containing p, with pairwise trace intersections of at most one label. Thus each other ball J misses every additional hit label of I. (More generally it is enough for each I comparison to have a missed subset \(Q'_I\) satisfying the disk condition, as in §1.) Suppose every member I has its own local scale \(\ell_I\le\epsilon_0 d_I\) and stock satisfying §1 with the same constants a,C and robust disk condition after any permitted overlap deletion.

There cannot be three members I,J,K with
\[
d_J\ge L_0 d_I,\qquad d_K\ge L_0 d_J.
\]
Indeed the comparison with I forces both n_J and n_K to be within 1/5 of \(-n_I\). The comparison with J forces n_K within 1/5 of \(-n_J\); by the triangle inequality this is impossible for unit vectors. Thus all center distances \(d_I\) lie in at most two multiplicative bands of fixed ratio \(L_0\): greedily start with the smallest distance, take its ratio-\(L_0\) interval, and if any farther member remains start the second at the smallest remaining distance. The stated triple obstruction excludes any third band. Endpoints may be included consistently in either band.

For these central-shallow members their true radii satisfy
\[
r_I^2=d_I^2+g_I(p)\in[d_I^2,(1+a^2\epsilon_0^2/2)d_I^2],
\]
so they also lie in at most two intervals of fixed multiplicative width (enlarge the upper factors by the displayed fixed square root). Consequently a dyadic radius or curvature band code has **only a fixed number of possibilities given such a shared marker p**, regardless of the total metric spread or coordinate bit length. This does not depend on bounding the *number of balls* through p; many radii may belong to the same allowed band.

One can use the comparison even if only the small row is central: all much farther centers of rows missing its local stock lie in a common antipodal cone. Row-to-row overlap at most one is available from a fixed point-pair codegree and polylogarithmic row size by the elementary greedy thinning in note 103; the theorem does not replace the other localization steps.

## 3. What remains

For note 103 a central tangent marker is more than merely an interior point of the original projected coordinate square or being middle-ranked in one coordinate. The disk must be centered at the actual marker's projection and furnished by other exclusive hits at the relevant scale. If each row's marked tangent projections are in convex position, no such marker need exist. The high-multiplicity low-overlap problem can still reside there, or in anisotropic almost-collinear local stocks. Also the theorem controls physical radius codes, not by itself the cube length, tangent-plane thin-strip slope, or cross-row common coordinate chart. It is a genuine precision-free conditional step rather than a claimed general incidence upper bound.

## 4. Exact physical controls

The replay constructs two opposite inward-normal balls with arbitrarily separated center-distance scales \(d=1\) and \(d=2^b\), a common actual interior label p, and actual rational near-tangent ring points on the exactly parameterized spheres of radii d, made strict hits by adding a small positive squared-power slack. The two open balls share only p on this stock. The projected ring convex hull still contains the required centered disk after deleting one ring label, with exact edge-distance verification. The true local powers and averages satisfy (1)--(4); candidate much larger centers sampled on a three-dimensional integer direction grid are evaluated on all real ring labels, establishing that no tested candidate preserves the forbidden third opposite choice. The frozen replay uses 3 distance ratios 2^10, 2^40, 2^80, 48 exact spherical labels, 384 robust projected-edge checks, 96 strict actual ball signs, 6 exact centered convex averages and 12 comparison inequalities. Across 1,026 third-center grid choices it checks 16,416 original signs and 18 nonvacuous antipodal misses. These finite controls illustrate the nonvacuous two-band geometry; the comparison and triple obstruction above are analytical and apply to all centers.
