# Common outward inversion eliminates the normalized radius bound in dispersed local localization

This removes the remaining huge-center restriction in the preceding wide/moderate local theorem. It is a clean geometric reduction using only ordinary inversions about one of six fixed points outside a known local cube. For the class of rows that furnish a sufficiently dispersed fixed-size local marker set, it yields the precision-free low-codegree near-linear count for **all physical radii**, without a common anchor. The separate no-dispersed-cube (lacunary radial-chain) alternative is not settled.

## 1. Exact sphere chart with bounded inverted radius

Work after normalizing a whole-stock dyadic cell C to \([0,1)^3\). Let the original actual open ball have center c and radius r>0. If it does not contain every stock label in C, fix any original label q in C that it misses; then
\[
\|c-q\|^2-r^2\ge0,\qquad r\le\|c\|+\sqrt3 .
\tag{1}
\]
This uses a genuine missed label, not an artificial point outside the row.

Choose a coordinate j with \(|c_j|\ge\|c\|/\sqrt3\), and put
\[
a=-12\,\operatorname{sign}(c_j)e_j
\]
with either sign chosen when c=0. This pole is one of six fixed points outside the normalized cube. Its squared outside power is
\[
\begin{aligned}
\Pi&=\|c-a\|^2-r^2\\
&=(\|c-q\|^2-r^2)+2c\cdot(q-a)+\|a\|^2-\|q\|^2\\
&\ge 2(12/\sqrt3-\sqrt3)\|c\|+141 .
\end{aligned}
\tag{2}
\]
In particular \(\Pi>0\): the chosen pole is definitely strictly outside the actual ball, no hit-margin or bounded-center assumption is needed.

Use ordinary inversion \(y=(x-a)/\|x-a\|^2\). It is defined on the entire cell C. Its exact power identity is
\[
\begin{aligned}
\|y\|^2(\|x-c\|^2-r^2)
&=\Pi\|y\|^2-2(c-a)\cdot y+1\\
&=\Pi\left(\left\|y-\frac{c-a}{\Pi}\right\|^2-\frac{r^2}{\Pi^2}\right).
\end{aligned}
\tag{3}
\]
Since \(\Pi>0\) and \(\|y\|>0\), the trace on all stock labels of C becomes a genuine **bounded open Euclidean ball** of center \((c-a)/\Pi\) and radius \(r/\Pi\). In particular (1)--(2) imply \(r/\Pi=O(1)\) with an absolute bound even if r and c are arbitrarily huge. There is no exterior-ball branch in this chosen pole convention. Actual misses at boundary and all strict hits are preserved with their original labels; strictification is not required. For any two transformed rows at the same pole, true exclusive separation follows either from their transformed ordinary balls or directly their new powers.

Apply the fixed subsequent similarity \(y'=144y+a\). It sends the inversion of the normalized origin to zero. The exact inversion distance identity is
\[
\tag{4}
\|y'_1-y'_2\|=
\frac{144\|x_1-x_2\|}{\|x_1-a\|\|x_2-a\|}.
\]
For \(x\in C\), the factors in the denominator lie in \([12-\sqrt3,12+\sqrt3]\). Thus the entire transformed cell lies in a fixed bounded box and the chart is bi-Lipschitz with absolute constants in both directions. The new physical ball radius \(144r/\Pi\) is bounded by a fixed absolute constant, and (2) also bounds its center after this similarity. This chart is determined by original cell C and the one pole code a; nothing depends on the query other than choosing which of the six poles to use.

## 2. Transfer of local dispersion, not of arbitrary affine power

Suppose the originally selected initial local marks were inside a physical cube of side D and any cube of side \(D/F\) contained at most \(\beta K'\) of its K' marks. By whole-stock global light-edge ownership choose containing cell C of side \(S\in(3D,6D]\), normalize to the unit cube, discard its heavy-descendant marks (at most \(\beta K'\)), and retain the others. This is done **before** inversion. Every eventual retained mark continues to own the original normalization cell code among only \(O(\log F\log n)\) possibilities.

In the normalized physical coordinates, any cube of side \(1/(6F)\) contains at most \(\beta K'\) original markers. By (4) any transformed cube of side \(c/F\) for a sufficiently small absolute c pulls back into a set of diameter at most \(1/(6F)\), hence into an original cube of that side. Thus the retained transformed actual markers lie in a bounded cube, with at most \(\beta K'\) in any smaller cube of side \(c/F\). This is the same local dispersion hypothesis used by the moderate-radius theorem, up to a harmless fixed factor in the small cube side.

For detail on constants: in the thin-stock determinant proof of the preceding theorem, choose the t interval length \(c_4/F\) sufficiently small relative to this new c. The line-tube width \(F^{-3}\) is negligible against that interval, power-rounding precision \(F^{-8}\) remains smaller than the deep threshold \(F^{-6}\), and separated triple area remains \(\gtrsim_c F^{-3}\gg F^{-12}\). Its wide triple projection also needs only the much smaller \(F^{-3}\) short-pair threshold. Thus the same exponents and code counts apply; no new arithmetic assumption or second ownership selection is needed. Equivalently one may use a slightly finer small-cube exponent and replace thin width by \(F^{-5}\), but the constant-factor adjustment is enough.

Note that inversion is nonlinear. We do **not** transport an arbitrary affine power or line dispersion through it. Instead (3) proves the rows are still ordinary balls and (4) transports only the cube occupancy needed in the moderate-radius proof. The latter then computes the actual true powers and genuine projected coordinates in the transformed chart anew.

## 3. Precision-free incidence consequence for every dispersed-local-cube row

Let the original physical stock have N≤n labels, M≤n^C distinct ordinary ball rows, fixed point-pair codegree λ. If the original rows have polylogarithmic size, one may first apply the usual polynomial-in-row-size greedy thinning to make pairwise overlap at most one, losing only a polylogarithmic factor. For each target ε>0, choose η,K,β and other fixed constants as in the preceding projected/localization theorem, and finally choose \(F=n^\delta\) with δ sufficiently small. Suppose each row can provide a fixed-size initial local marker stock (or size in a fixed finite interval of sufficiently large integers) in a cube of side D with at most β fraction in every cube of side \(D/F\). No assumption on physical radius, actual precision, or common anchor.

Apply original light-edge cell selection and marked ownership as in §2. There are two cases.
* If the ball contains the entire stock in that chosen C, then every original row assigned this same C in this case contains all those labels, of which there are at least two marks. Hence at most λ such rows per cell. Every such row has a retained owner mark with only \(O(\log F\log n)\) possible cells; the count is at most \(O(\lambda N\log F\log n)\).
* Otherwise choose one of the six outside poles of §1. With the row restricted to stock labels in its C, this is a genuine open ball in the common chart for (C,a), of fixed bounded normalized radius and bounded center. Its retained markers obey the transformed local dispersion just proved. Use the moderate-radius deep/shallow localization from the preceding packet `c2_local_wide_and_moderate_radius_localization` **inside this chart**, without invoking a second cell code. In the deep case the rounded transformed power defines a subtrace of real original labels in C with at least two deep markers, so equal rounded codes and equal (C,a) can be used by at most λ rows. In the shallow wide and thin cases the actual projected affine charts are now constructed on the inverted physical labels by that theorem (true powers from (3)); rounded center, line direction, offset and color-center lists have the stated polynomial-in-F number of choices. The projected entropy theorem applies within each common group, since transformed rows retain labeled overlap/codegree and pairwise exclusive separation.

The cell C was coded once, by original light ownership. In the entropy argument the final row marker is chosen only among the original retained marks, and exactly the stipulated fixed count per group; hence given it there are polylogarithmically many C possibilities, six inversion choices, and \(F^{O(K')}\) subsequent moderate projection/quantized query codes. The original labels, not transformed copies, are P in the entropy bound. There is no sum of full cell populations across levels (which could introduce a spread factor). Instead we use exactly the conditional group-code accounting:
\[
\log M\le\log(NK_{\max})+O(K_{\max}\log F+\log\log n)+\zeta\log M
\]
for the projected subfamilies, plus the direct near-linear deep and full-cell counts. Choose ζ sufficiently small in ε, then all fixed markers/constants, then δ small enough. The complete dispersed-local-cube class consequently satisfies \(M\le n^{1+\varepsilon}\) whenever the hypotheses are met, **for unrestricted ball radii and unrestricted precision**.

## 4. Remaining open case

The previous diameter-descent dichotomy says that a row failing to furnish a sufficiently dispersed local stock must admit a long physically lacunary radial chain around an actual hit anchor (when its original size grows). This inversion theorem eliminates the formerly separate huge-radius/thin-local obstruction but does not resolve that no-dispersed-cube case. Bi-Lipschitz inversion on a known cell does not manufacture dispersion from arbitrary comb marks; moving its pole close to a row-specific anchor would need separate grouping and ownership. The common-anchor angular-dispersion and deep-filter results address parts of that remaining class, but arbitrary row-dependent anchors and direction-conditioned shallow chains are not yet controlled. Thus this is not the full unrestricted-precision C2 low-codegree incidence theorem.

## 5. Exact controls

The replay chooses true original rational balls with centers/radii ranging over enormously large values, hit and miss labels in bounded cells, and explicitly selected external poles. It checks (2), exact ordinary transformed ball powers (3) for every actual label, unchanged strict signs, exact bi-Lipschitz distance identity (4) on rational stock pairs, and the fixed bound on transformed radii and centers. Additional actual shallow line marks to huge spheres verify orientation, positive shallow original powers, and transformed ordinary-ball signs. The frozen replay uses 17 actual ball/cell controls, center scales up to 2^240, 232 actual points and exact true-power identities/signs, 106 genuine misses, 48 actual shallow-mark hits, 17 exterior pole/radius-center bounds, and 1,554 exact pair distance identities/bi-Lipschitz checks. The construction and analytical code bound do not rely on the finite examples.
