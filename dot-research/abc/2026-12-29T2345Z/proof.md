
# Rank splitting removes the coordinate precision from overlap entropy (main note 112)

This is the large-intersection counterpart of the preceding precision-free note-102 argument. It preserves the crucial fixed retained fraction \(c\) in note 112, but completely removes the coordinate-bit bound, the random geometric-midpoint tree, and the dependence on numeric height gaps.

## Statement in a form directly usable

Let \(n\) stock labels have a finite family of \(M\le n^C\) distinct columns, each with \(k=\Theta(\ln n)\) hits, and suppose any two columns' exclusive point sets are strictly plane separable. Let \(\mu\) be a distribution on these columns with the overlap-tail hypothesis of note 112:
\[
 \mu\{I:|I\cap B|\ge t\}
               \le n^{-1}\exp(a_n-\lambda t)
         \quad\hbox{for every column }B,\quad 1\le t\le k,
 \qquad a_n=o(\ln n),\quad \lambda>0.                               \tag{1}
\]
The original note 112 supplies such a distribution under a fixed positive-fraction strong transversal lower bound. Its derivation is independent of the coordinate precision.

Suppose there is a fixed \(c>0\), **independent of \(\eta\)**, such that for each arbitrarily small fixed \(\eta>0\) we can do the following throughout the support of \(\mu\) (or on a subfamily of mass \(n^{-o(1)}\), renormalizing):
* For each column select at least \(ck\) of its points, assign a group label \(J\), and choose \(K=K(\eta)\) marked points/colors from these selected points, possibly with repetition.
* In each group use common affine coordinates \((X,Z)\). Color \(g\)'s projections lie in a common convex cell \(C_g\); every line meets at most \(\eta K\) cells, counted by colors.
* For each other column \(B\), the fraction of the \(K\) marks of the current column \(I\) that belong to \(B\) is at most
  \[
           \eta+\frac{|I\cap B|}{ck}.                               \tag{2}
  \]
* If \(I\sim\mu\), \(G\) is independent uniform color and \(P_*=p_I(G)\), then
  \[
                        H(J\mid P_*,G)=o(\ln n).                    \tag{3}
  \]

All entropies here use natural logarithms. Under these hypotheses (1) is impossible for sufficiently large \(n\). In particular, the sufficient projected-dispersion criterion in note 112 remains valid for arbitrary real coordinates, with its bit-length bound deleted. The constants \(c,\lambda\) and the constants in \(k=\Theta(\ln n)\), \(M\le n^C\) must remain fixed independently of \(\eta\).

To obtain (2) from the original note's selected-point distribution, use its constant-size VC uniform sample; the selected-point overlap is at most \(|I\cap B|/(ck)\). Its original projected-location hypothesis also implies the cell condition: choose reference locations \(q_g\) by rounding the marks to a sufficiently fine grid, and take small disks around them containing all same-color marks. A line meeting such a disk is near its \(q_g\), so the dispersion bound supplies the cell count. With \(\ln F=o(\ln n)\), storing the finitely many rounded color locations costs \(O_\eta(\ln F)=o(\ln n)\), regardless of bit lengths of the actual projected marks. There is no requirement to encode high-precision actual coordinates. The more general convex-cell formulation is equivalent for the proof below.

## 1. Heights allowing ties

The centerpoint and interval-Helly construction in the precision-free note-102 proof gives, for every group, a common vertical line \(X=o\). Each column \(I\) has a representative height \(T_I\) belonging to the convex hull of its marks after any deletion of at most \(K/20\) colors. Indeed the cell crossing bound and centerpoint depth \(K/3\) allow deleting \(K/10\) colors and still having projected convex hull contain \(o\); two deletion-height intervals intersect by taking their union deletion.

If two columns have at most \(K/20\) marked overlap in each direction, the representative heights lie strictly on opposite sides of their separating plane. Their heights are distinct, and when \(T_I<T_B\), write the oriented separator as \(Z=A_{IB}(X)\), with \(I\)'s exclusive points below and \(B\)'s above. Any other pair may have tied heights; no comparison for such a pair will be used.

Within each group order columns by \(T_I\), breaking ties by an arbitrary fixed total ordering. Recursively split by **number of columns** into rank halves until singleton columns remain. Pad shorter branches by fixed decisions. Since there are at most \(n^C\) columns, the resulting common depth is at most
\[
                              C_2\ln n                              \tag{4}
\]
with \(C_2\) depending only on \(C\). This replaces the numeric-height range bound of note 112.

## 2. Low-overlap references in a weighted node

Write \(L=\ln n\). For a node \(v\) (including its group), let \(p_v=\mu(v)\); nodes with zero mass do not matter. Define
\[
 u_v=2\eta+\frac{(\ln(1/p_v)-L)_+ + b_n}{\lambda c k},
 \qquad b_n=a_n+4\ln L
\]
where \(b_n\) can be enlarged by a bounded constant and by replacing \(a_n\) with \(\max(a_n,0)\), without affecting \(b_n=o(L)\).

For any fixed column \(B\), (1) implies, conditional on \(I\in v\),
\[
 \Pr\bigl(|I\cap B|> ck(u_v-\eta)\mid v\bigr)
                       \le L^{-4}                                 \tag{5}
\]
whenever \(u_v<1/100\), for \(n\) sufficiently large depending on fixed parameters. The event with a noninteger threshold is bounded by the tail at the next integer, which only improves the bound. The exponent of its upper bound is at most
\[
 a_n-L-\ln p_v-\lambda ck(u_v-\eta)
                 \le a_n-b_n-\lambda ck\eta\le -4\ln L .
\]
When the threshold falls below one the same bound by the \(t=1\) event is valid; for the asymptotic regime it tends to infinity because \(\eta\) is fixed positive. For a pair satisfying the low-overlap bound, the marked overlaps in **both** directions are at most \(u_v\) by (2). Since \(u_v<1/100\), orientation by \(T\) is permissible. Also every individual column atom within such a node has conditional mass at most \(L^{-4}\): take that column as \(B\) in (5), noting its intersection with itself is \(k>ck(u_v-\eta)\).

If \(u_v\ge1/100\), predict either side by any rule and later bound its error by \(100u_v\). Otherwise consider the rank-halves. If either half has conditional mass less than \(4\eta\), predict the other half, with error at most \(4\eta\). In the remaining case each side has mass at least \(4\eta\), and every individual atom has mass at most \(L^{-4}\). Starting next to the rank midpoint, take the first two disjoint consecutive segments in each half, each of mass at least \(\eta\) and at most \(\eta+L^{-4}\). On the left, denote the outer/inner segments by \(B,C\); on the right, the inner/outer segments by \(D,E\). In each choose one reference column, denoted by its segment's letter, with all six pair combinations satisfying the low-overlap threshold of (5). These choices can be made successively: each previous reference excludes conditional node mass at most \(L^{-4}\), whereas each segment has mass at least \(\eta\). Hence the four fixed references have strictly ordered heights \(T_B<T_C<T_D<T_E\).

Temporarily ignore every endpoint lying in these four segments (total conditional mass at most \(4\eta+4L^{-4}\)). Other lower endpoints have rank \(I<B\); other upper endpoints rank \(I>E\). Ignore also any lower endpoint whose overlap with reference \(B\) exceeds the threshold, and any upper endpoint whose overlap with \(E\) exceeds it. These extra exclusions have total conditional mass at most \(2L^{-4}\), by (5). For any remaining lower endpoint \(L_0\) and upper endpoint \(R_0\), the needed affine separators \(A_{L_0B}\) and \(A_{ER_0}\) exist and have strict vertical orientations. Their heights cannot tie the corresponding references, by the marked-overlap argument. We never need a separator between the endpoints themselves, nor any bound on their mutual overlap.

## 3. Exact good-color compatibility across the rank split

For a remaining lower endpoint, exclude colors of its marked point belonging to \(B\), colors of \(B\)'s marked point belonging to \(L_0\cup C\), and colors whose common cell meets the zero line of \(A_{BC}-A_{L_0B}\). Each exclusion uses at most \(u_v K\), \(2u_v K\), and \(\eta K\) colors respectively. For an upper endpoint \(R_0\), use the symmetric sets involving \(E,D\) and \(A_{ER_0}-A_{DE}\).

As common exceptions exclude colors where \(C\)'s mark belongs to \(B\cup D\), \(D\)'s mark belongs to \(C\cup E\), or where the cells meet either zero line of \(A_{CD}-A_{BC}\) and \(A_{DE}-A_{CD}\). At most \((4u_v+2\eta)K\) common colors are excluded.

All four affine differences are either positive constants or nonconstant zero-line functions: their values at \(o\) are strictly positive by the order of their adjacent reference heights. A cell that does not meet their zero line has the same sign at all actual marks of its color. Consequently outside the indicated bad sets, if a lower and upper endpoint mark the same point \(p\) in the same color, their exclusive points give
\[
                       A_{L_0B}(X(p))>Z(p)>A_{ER_0}(X(p)),
\]
whereas sign transfer from the four reference marks gives
\[
 A_{L_0B}(X(p))<A_{BC}(X(p))<A_{CD}(X(p))
                      <A_{DE}(X(p))<A_{ER_0}(X(p)).
\]
Contradiction. This is precisely the precision-free strict-chain mechanism, independent of numerical height lengths, slopes or gaps. In particular it applies even if the extreme endpoints have large overlap.

Given node \(v\), color and marked point, predict the side of any good candidate endpoint, if one exists, and choose either side otherwise. All good candidates agree on the side by the argument just given. The conditional node-average error is at most the mass of the ignored segments and high-overlap endpoints, plus the average bad color fraction of a remaining endpoint:
\[
 4\eta+6L^{-4} + 7u_v+3\eta \le C_0(u_v+L^{-4}).
\]
The majority shortcut and high-\(u_v\) case satisfy the same type of bound with one absolute constant \(C_0\). The predictor is deterministic given node, color, point and fixed reference choices; no posterior resampling or random geometric shifts are required.

## 4. Entropy iteration, now with ordinal depth

Let \(V_i\) be the node including group after \(i\) rank decisions, and use
\[
                         z_i=H(V_i\mid P_*,G)/L.
\]
By (3), \(z_0=o(1)\). We need the following elementary information bound:
\[
       \mathbb E(\ln(1/p_{V_i})-L)_+
                   \le H(V_i\mid P_*)+1
                   \le z_i L+\ln K+1.                              \tag{6}
\]
For a realized pair \((V_i,P_*)\), its joint probability is at most \(p_{V_i}\), giving
\(-\ln p_{V_i}\le-\ln \Pr(P_*)-\ln\Pr(V_i\mid P_*)\).
The second term is nonnegative. The tail of \((-\ln\Pr(P_*)-L)_+\) is at most \(e^{-t}\) at level \(t>0\), since \(P_*\) has at most \(n\) possible labels. Its expectation is at most one. The last inequality in (6) follows from conditioning on the at most \(K\) colors.

Average the predictor error of part 3 over nodes at rank depth \(i\), and use (6):
\[
 e_i\le C_3\left(z_i+\eta+
                   \frac{b_n+\ln K+1}{L}+L^{-4}\right).
\]
Here \(C_3\) is independent of \(\eta\), because \(ck\) is bounded below by a fixed positive multiple of \(L\), and \(\lambda,c\) are fixed. For fixed \(\eta\) and large \(n\), put \(y_i=z_i+2\eta\). As long as \(y_i\) remains below a sufficiently small fixed constant, the conditional binary entropy bound applied to the predictor gives
\[
 y_{i+1}\le y_i+\frac{C_4}{L}y_i\ln(e/y_i).
\]
For \(w_i=\ln(e/y_i)\), this yields
\[
            w_{i+1}\ge(1-C_4/L)w_i.
\]
By (4) there are at most \(C_2L\) rank steps, so \(w_i\ge e^{-2C_2C_4}w_0\) throughout this regime for large \(n\). First choose \(\eta>0\) so small that this lower bound, with \(w_0\sim\ln(e/(2\eta))\), prevents exiting the small-\(y\) regime and ensures the final \(z_i\) is less than any prescribed fixed positive number. This is a bootstrap: the same estimate at the first prospective exit contradicts the crossing.

At the final rank depth the node identifies the exact column \(I\), not just its height equivalence class. The tail (1) at \(t=k\), applied to each column itself, gives \(\mu(I)\le n^{-1}\exp(a_n-\lambda k)\), hence
\[
 H(I)\ge L+\lambda k-a_n,\qquad
 H(I\mid P_*,G)=H(I)-H(P_*\mid G)\ge \lambda k-a_n .
\]
Because \(k=\Theta(L)\) with a fixed positive lower constant, the final \(z_i\) is bounded below by a fixed positive number for large \(n\). This contradicts the preceding entropy iteration. Conditioning the original distribution to a subfamily of mass \(n^{-o(1)}\) only enlarges \(a_n\) by \(o(L)\) and leaves the argument unchanged.

## 5. What is and is not removed

The original note 112's sufficient condition asks for a fixed positive retained fraction and projected dispersion into groups of low conditional information. This proof preserves those requirements and strengthens only the entropy step. It no longer needs new coordinates of \(O(\log n)\) bits, a height-grid scaling or a geometric midpoint gap, and is valid for arbitrary real group charts satisfying the geometric dispersion properties. In fact the final entropy contradiction is directly at singleton rank leaves rather than bounding equal-height classes by the overlap tail.

This cannot be applied to arbitrary cylinder logarithmic-hard examples merely by using the earlier cylinder small-overlap localization. In that localization the retained fraction \(\alpha=\xi^D/b\) may deteriorate as \(\eta\) decreases, whereas the present weighted entropy iteration needs \(c\) independent of \(\eta\). The precision-free small-overlap packing theorem and the precision-free large-overlap sufficient criterion therefore address different obstacles, as did notes 103 and 112. Neither result by itself settles C1/C2/C3 for a fully unrestricted stock.

## 6. Exact weighted rank/tie control

The frozen replay constructs 802 columns at 401 distinct exact height representatives, with two columns per height. Each tied pair shares 239 of its 240 colors; its distinct remaining projected marks are strictly separable by a vertical plane. All cross-height column pairs have explicit strict affine separators, and a few extreme rows share their zeroth mark across different heights. The replay uses deterministically uneven integer column weights and chooses the four middle reference segments by weight, while splitting nodes by rank count. It chooses references only from low-overlap pairs. Some small finite nodes cannot produce four such segments/references, faithfully reported as unsupported in the control; the asymptotic proof handles these through the tail/atom bound or the high-error/majority shortcut.

The integer geometry tests 1,924,788 strict exclusive separator endpoint signs, 321,201 pair-overlap identities, 401 tied-pair configurations, 557,040 exact zero-line tests and 1,654,119 strict sign transfers. At seven successfully constructed weighted rank splits it sees 960 same-color same-point cross-half instances, of which **956 come from high-overlap endpoint pairs with tied heights**, all excluded by the proved good-state conditions. The deterministic predictor charges every error to its actual ignored mass or bad colors; total observed weighted error is 36,832 mark-weight units, with maximum rate 0.026980 at any tested node. The 159 low-overlap reference-pair selections include successful partial choices before a small-node test reports unsupported. These tests exercise the distinction between low-overlap reference comparisons and arbitrary endpoint overlap, and the possibility of equal heights across a rank split. The original overlap tail and entropy recurrence are mathematical hypotheses/arguments, not claimed to be realized by this artificial regression bank.
