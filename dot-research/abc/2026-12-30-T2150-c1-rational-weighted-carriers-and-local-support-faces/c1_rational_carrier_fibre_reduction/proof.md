# Arithmetic decomposition of arbitrary near-carrier stocks into exact circle/line fibres

An extension of **c1_exact_carrier_heavy_nets**. It upgrades the exact rational stability threshold to a quantitative fibre decomposition for larger tubes. It imposes no rationality or conditioning on the approximating carrier. Use the original ball labels throughout.

## 1. Statement

Let \(A\subset\mathbb Q^3\) be any finite nonempty stock whose site coordinate numerators and positive denominators have absolute value at most \(2^B\), \(B\ge1\). Suppose every one of its sites is within Euclidean distance \(\eta\le1\) of one arbitrary actual circle or straight line. Then \(A\) can be partitioned into at most
\[
g\le C(1+\eta\,2^{37B})^2
\tag{1}
\]
sets, each lying exactly on a real circle or straight line (singletons and pairs may use a line). The constants are absolute and independent of all carrier parameters, site scales, and conditioning. One may also replace the stated bound by the smaller trivial bound \(|A|\) when useful.

If all sites instead lie on a common rational mesh \(D^{-1}\mathbb Z^3\) of denominator \(D\ge1\) in the unit coordinate cube, then the corresponding bound improves to
\[
g\le C(1+\eta D^8)^2.
\tag{2}
\]
This assumes a common denominator, not just separately bounded reduced fractions.

## 2. A uniformly stable low-rank row span

For each actual \(p\in A\), choose a carrier point \(\bar p\) within distance \(\eta\), and use the lifted rows
\[
 y(p)=(1,p,\|p\|^2),\qquad \bar y(p)=(1,\bar p,\|\bar p\|^2)
 \quad\text{in }\mathbb R^5 .
\]
The true carrier rows \(\bar y(p)\) span a space of dimension \(r\le3\) (circle: plane and sphere equations; line: all five entries quadratic or lower in the scalar parameter). The row error is at most \(C\eta 2^B\) in any fixed Euclidean or coordinatewise norm for the bit-bounded stock, since \(\|p\|\le\sqrt3\,2^B\), \(\eta\le1\), and \(|\|p\|^2-\|\bar p\|^2|\le\eta(2\|p\|+\eta)\). In the unit-cube case it is \(O(\eta)\).

Select \(r\) of the exact carrier rows \(\bar y(p_i)\) maximizing their nonzero \(r\)-dimensional exterior volume. Every other exact carrier row is a linear combination of these with each coefficient of absolute value at most one: replacing basis row \(i\) with that row multiplies its exterior volume by the absolute value of coefficient \(i\). Maximality proves the assertion. This is valid even if the true carrier points have arbitrarily bad conditioning or approach a smaller-dimensional span. It involves no arithmetic assumption on the carrier itself.

Let \(S\) be the span of the corresponding **actual** rational lifted rows \(y(p_i)\). Replacing the exact carrier rows in these bounded-coefficient representations by the actual rows introduces error at most \(rC\eta 2^B\), plus the error of the target row. Therefore
\[
\operatorname{dist}(y(p),S)\le C_1\eta 2^B\quad(p\in A)
\tag{3}
\]
(or \(C_1\eta\) on the unit mesh). It does not matter if perturbation lowers the rank of the chosen actual rows. If needed extend their span by standard rational coordinate vectors to obtain an exact three-dimensional rational subspace \(S'\subset\mathbb R^5\). This retains (3). Because a chosen actual row has first coordinate one, the first-coordinate functional is nonzero on \(S'\).

## 3. Integer annihilator forms and fibre counting

For each of at most three actual basis rows, clear denominators by
\[
D_i=\prod_{j=1}^3 b_{i,j}^2\le2^{6B},
\]
where \(b_{i,j}\) are its site-coordinate denominators. The resulting integer row entries have magnitude at most \(3\cdot2^{8B}\): the largest original entry is bounded by \(3\cdot2^{2B}\). Standard basis vectors introduced in the augmentation have no larger magnitude. Choose independent rows among these generators spanning \(S'\), and form their \(3\times5\) integer matrix. It has a nonzero three-by-three pivot minor.

Use its two nonpivot columns separately as free coordinates to construct two independent integer annihilator forms \(\ell_1,\ell_2\). Explicitly, in the form for column \(f\) set that free coefficient equal to the pivot determinant and the other free coefficient zero; solve the three pivot coefficients by Cramer's rule. They are signed three-by-three determinants of the same integer matrix with one replaced column. Every coefficient has absolute value at most
\[
6(3\cdot2^{8B})^3\le 2^{24B+8}.
\]
The two forms are independent because their pivot determinant is nonzero and their free-coordinate supports differ. Their joint kernel is exactly \(S'\).

By (3), on the actual lifted rows their absolute values are bounded by \(C_2\eta\,2^{25B}\). On every lifted site a value \(\ell_i\cdot y(p)\) is rational with denominator dividing that site's \(D_i\le2^{6B}\). Therefore any two *distinct* values of the same form are separated by at least \(2^{-12B}\), regardless of their sign. There are at most \(1+C_3\eta\,2^{37B}\) distinct values of either form. Partition the original labels according to the pair of exact form values. This gives (1).

Every resulting fibre has all its lifted rows in one affine translate of \(S'\). Intersect this translate with their common first-coordinate hyperplane \(y_0=1\); because the first-coordinate functional is nonzero on \(S'\), this lowers its affine dimension to at most two. Hence the span of its lifted rows has linear dimension at most three. The geometric conclusion is exact: the original points have affine span dimension at most two. If dimension at most one, they lie on a line. Otherwise their three-dimensional affine-coordinate column span already exhausts the lifted rank-three span, so \(\|p\|^2\) is an affine function of their actual coordinates restricted to the common plane. Completing the square in that plane forces a real circle, with positive radius when three noncollinear points occur. This holds for each exact fibre separately.

In the common mesh case the same proof can clear each row by the *same* denominator \(D^2\); its integer entries are \(O(D^2)\) since the sites lie in the unit cube. The annihilator coefficients are therefore \(O(D^6)\); (3) holds with \(O(\eta)\), so the residual form values lie in an interval of length \(O(\eta D^6)\). Distinct values are now separated by at least \(D^{-2}\), not the product of two varying denominators. Each form has \(O(1+\eta D^8)\) distinct values, giving (2).

## 4. Consequence for heavy ball near-carrier queries

Apply the absolute same-carrier theorem of **c1_exact_carrier_heavy_nets** to the exact fibres. For a stock of \(N\) distinct rational sites, suppose a ball contains at least \(k\) sites all within distance \(\eta\) of some one actual circle or line; other hits are immaterial. It must contain at least \(k/g\) actual sites on an exact circle or line, for the universal bound \(g\) in (1) or (2). Thus provided
\[
k/g\ge C_4 N^{1/3}
\]
there is one strong net of size \(O(gN/k)\) hitting every such ball, independent of which approximating carriers or which exact fibres occurred. No enumeration of the approximate carriers is needed to choose this abstract net, since the preceding exact-carrier theorem already covers all possible exact carriers.

The single-fibre exact stability argument in the earlier note gives a somewhat better bit exponent for the very thinnest tubes. The present result quantifies the transition to a bounded number of exact carriers for somewhat thicker tubes. For example, in a regime where \((1+\eta 2^{37B})^2=o(\ln(N/k))\) and the threshold condition above holds, such near-carrier traces cannot force the full pointwise logarithmic factor. This is not a claim that the much larger general tube widths in the main expensive-threshold necessary-condition theorem meet these arithmetic conditions. The exponent in (1) is only a sufficient uniform bound, not an optimal coefficient theorem.

## 5. Independent exact controls

The replay selects maximum-volume triples of actual rational lifted approximants on circles and lines, including extremely ill-conditioned small arcs. It checks their compact coefficient representations, constructs the integer annihilator forms by exact pivot determinants, and checks the residual forms and actual rank-three-or-smaller fibres. Independent physical stocks prescribe multiple rational translations of common circles and lines, and also perturb the chosen reference points so the actual basis no longer lies on the original carrier. It includes independent-denominator and common-mesh examples. Every declared fibre is verified by actual exact rational four-by-four lifted minors, not by a numerical fit. These tests check the proof mechanism; the uniform exponent and the resulting net bound are the preceding analytic/arithmetic deductions together with the cited incidence-based exact-carrier theorem.
