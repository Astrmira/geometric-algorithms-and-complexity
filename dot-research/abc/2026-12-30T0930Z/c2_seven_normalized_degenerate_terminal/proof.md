# Seven equations: normalized uncorrected cubic tube with no leading-coefficient lower bound

This extends the prior unbinned seven-equation corrected-cubic model to its normalized uncorrected terminal regime, including a vanishing or arbitrarily small cubic coefficient. It yields the same bare first-moment ordered-net upper bound without using an inverse slope or dividing by a small transverse coefficient.

## 1. Model and claim

In a fixed bounded sphere stereographic chart put \(h=\sqrt\gamma\), \(t\in[-T,T]\), \(Y\in\mathbb R^2\),
\[
 L=t^2+\|Y\|^2,\qquad 
 x=(2t,2Y,1-L)/(1+L).
\]
Consider an arbitrary finite multiset of actual sphere labels with point errors \(e_i\ge1\), \(\sum e_i=O(N)\), and
\[
 \|Y_i\|\le\epsilon h,\qquad
 |B(t_i)+P(t_i)\cdot Y_i|
      \le C_0e_ih^3+\epsilon h^2\|P(t_i)\|,\quad
 B(t)=A_2(t)+dt^3.                                                    \tag{1}
\]
Here \(A_2\) is a quadratic, \(P(t)=p_0+p_1t\) an affine two-vector, and \(d\) a scalar. Their coefficient tuple has norm between two fixed positive constants; equivalently its largest coefficient magnitude lies between constants \(c_0,C_1>0\). The coefficient \(d\) itself can be zero; \(P\) can be identically zero. The chart bound and coefficient-norm constants are fixed, and \(\epsilon\) is sufficiently small depending on those constants.

For every original affine spherical test with spatial normal norm at most one and absolute margin \(\gamma\), and for inverse threshold \(R=N/k\ge1\), there is a single strong hitting set of size
\[
                     O(R[1+\alpha(R)]).                             \tag{2}
\]
The proof treats the signed residual unbinned. Its pointwise layer cost is \(O((n/k')[1+\alpha(\max(2,n/k'))]\ln(2+E))\) on any substock with \(e_i\le E\). It is uniform even as \(d\to0\) and \(P\to0\), provided the full coefficient normalization remains.

## 2. Strong cubic coefficient and zero transverse vector

If \(|d|\ge d_0>0\) and \(P\not\equiv0\), the previous corrected-cubic wide-tile theorem applies with \(G=0\), choosing its constants using the fixed \(d_0\).

If \(|d|\ge d_0\) but \(P\equiv0\), the residual alone gives \(|B(t_i)|\le C_0E h^3\) on the pointwise layer. The sublevel set is a union of at most seven key intervals, by the roots of \(B=\pm C_0E h^3\). The full third derivative equals \(6d\), so by third divided differences at four equally spaced keys in any interval, its length is \(O(E^{1/3}h)\le O(Eh)\). This is also a proof for isolated intervals by limits. Every component has physical diameter \(O(Eh)\), hence costs \(O((n'/k')\ln(2+E))\) by the spherical diameter theorem from main chapter 11. A fixed threshold division handles the finitely many components.

We now take \(|d|<d_0\), where \(d_0\) is fixed small enough in terms of \(c_0,T\) as specified below.

## 3. Large transverse vectors: exact cubic sign contradiction

Fix a pointwise layer \(e_i\le E\), \(E\ge1\). Partition its labels using a constant \(L_0\) to be chosen:
\[
 \mathrm{HIGH}: \|P(t_i)\|\ge L_0 E h,\qquad
 \mathrm{LOW}: \|P(t_i)\|< L_0 E h.                                  \tag{3}
\]
The HIGH part has at most two key intervals (the sublevel set of the norm of an affine vector is convex). In fact no extra split is needed: the complete HIGH stock in key order is enough.

For each original mixed test, use the simplified score after clearing its stereographic denominator and omitting the quadratic \(\|Y\|^2\) term,
\[
                     S_i(t,Y)=a_i+b_it+c_it^2+v_i\cdot Y.
\]
Its coefficients remain bounded by an absolute constant and its physical hit sign is unchanged with margin at least \(c h^2\), where \(c>0\) is fixed. For one witness per trace make a small generic perturbation of the \(v_i\)'s, still with this margin, so all distinct directions are independent and all determinants \(\det(v_i,P(t))\) are nonzero on HIGH labels. This is possible because \(P\ne0\) there. Tile HIGH keys at width \(h\), separate parities, and use the standard guard construction of main chapter 11 and the previous wide-tile proof. It selects marks with a common determinant sign and flanking guards of that sign from the actual HIGH row list. The HIGH substock is not necessarily a single interval, but the ordered list, no affine-determinant reversals beyond the unique root, and the monotone order of all guard replacements still hold after deleting LOW labels. Every replacement is also HIGH.

For five alleged same-color private marks \(ijiji\) in different increasing same-parity tiles, apply the original endpoint guard replacements when the non-owner determinant has the other sign; see main chapter 11's corrected-cubic argument. Write \(P=R_i v_i+R_j v_j\), with affine \(R_i,R_j\), and set
\[
 M=|R_i|+|R_j|,\quad V=-R_iS_i-R_jS_j,\quad
 D=B-\sum_{l=i,j}R_l(a_l+b_lt+c_lt^2).
\]
At all five final nodes \(V\) strictly alternates and has magnitude at least \(c h^2M\). This is true also at replacements: both scores there miss, and the relevant opposite determinant sign has flipped by affinity, so the two contributions agree in sign. Meanwhile (1) gives the exact residual identity and estimate
\[
 \begin{split}
 D-V&=B+P\cdot Y,\\
 |D-V|&\le C_0 E h^3+\epsilon h^2\|P\|,\\
 M&\ge \|P\|/C_v\ge L_0 E h/C_v ,
 \end{split}                                                       \tag{4}
\]
where \(C_v\) bounds both perturbed direction norms. Choose \(L_0\) large and \(\epsilon\) small so the last two lines imply \(|D-V|<c h^2M/2\). Consequently the **actual degree-at-most-three polynomial \(D\)** has five nonzero strictly alternating values on increasing keys, impossible by the intermediate value theorem. No third-derivative lower bound is needed here, and there is no small-\(P\) division.

On each HIGH tile the actual spherical diameter is \(O(h)\), so the main paired-projection diameter theorem gives linear per-tile nets. The ordered counting lemma, with all its suffix/intersection repairs on the HIGH stock, therefore gives
\[
                 O((n_H/k_H)[1+\alpha(\max(2,n_H/k_H))]).
\]
The local VC dimension and marking/guard proof are unaffected by deleting a fixed stock-dependent subset. This also covers empty HIGH and vanishing determinants by their trivial alternatives. Note that we have used no bound on the number of high keys or their spacing beyond the original tiling and guard construction.

## 4. Small transverse vectors: a bounded number of cheap physical diameter pieces

For LOW labels, (1) and (3) imply
\[
 |B(t_i)|\le C_0 E h^3+\epsilon h^2 L_0 E h
                    +\epsilon h L_0 E h
             \le C_2 E h^2                                           \tag{5}
\]
for \(0<h\le1\); larger \(h\) is handled by the diameter theorem directly. When \(Eh\) exceeds a fixed positive constant, the whole sphere has diameter \(O(Eh)\), which suffices. Assume henceforth \(Eh\) is below every fixed positive threshold imposed below.

If \(\|p_1\|\ge\kappa>0\) (chosen fixed below), projection of \(P\) onto its slope direction shows that \(\|P(t)\|<L_0Eh\) implies membership in one interval of length at most \(2 L_0 Eh/\kappa\). Thus the actual LOW stock has diameter \(O(Eh)\) by its transverse width.

Suppose instead \(\|p_1\|<\kappa\). If a component of \(p_0\) has magnitude at least \(c_0/2\) and \(\kappa T<c_0/4\), then for every key \(\|P(t)\|\ge c_0/4\). LOW is empty below the fixed threshold \(Eh<c_0/(4L_0)\). Otherwise, choose \(\kappa<c_0/4\), \(d_0<c_0/2\), so the full normalization forces some coefficient of the quadratic \(A_2\) to have magnitude at least \(c_0\). On the entire fixed compact key interval the linear map from the coefficients of a quadratic \(A_2\) to \((A_2(t),A_2'(t),A_2''(t))\) has a uniformly bounded inverse (elementary Taylor formula). Consequently, for a fixed \(c_3>0\),
\[
                 \max(|B(t)|,|B'(t)|,|B''(t)|)\ge c_3
                       \quad(-T\le t\le T).                          \tag{6}
\]
Indeed the three contributions of \(dt^3\) are uniformly \(O_T(d_0)\); choose \(d_0\) sufficiently small in terms of the quadratic Taylor inverse and \(c_0\).

If \(C_2Eh^2\ge c_3/2\), the entire chart already costs \(O((n_L/k_L)\ln(2+E))\) by \(Eh\ge c_3/(2C_2)\). Otherwise every LOW key is contained in the semialgebraic set
\[
 |B(t)|\le C_2 E h^2,\qquad
   \big(|B'(t)|\ge c_3/2\ \text{or}\ |B''(t)|\ge c_3/2\big).\tag{7}
\]
Partition (7) by the real roots of the six polynomial equations \(B=\pm C_2Eh^2\), \(B'=\pm c_3/2\), \(B''=\pm c_3/2\), including only nonidentically-zero equations. Uniformly bounded degree gives a fixed number of intervals/singleton boundary points. On each nonempty interval satisfying (7) some derivative of order \(j=1\) or \(2\) has constant sign and magnitude at least \(c_3/2\) throughout. This remains valid on its closure by continuity. For \(j=1\) the interval length is \(O(Eh^2)\) by the mean-value theorem; for \(j=2\) the three equally spaced key values and the second-divided-difference mean value give length \(O(\sqrt E h)\). Both lengths are \(O(Eh)\). The singleton pieces need no width. Assign every LOW label to precisely one such piece; arbitrary truncation by the other LOW condition only decreases diameters. This proves a bounded cover by genuine spherical sets of diameter \(O(Eh)\), uniformly in \(d,P\).

By the main chapter 11 paired-projection spherical diameter theorem, each resulting piece with \(n'\) labels has nets of size
\[
                         O((n'/k')\ln(2+E)).                         \tag{8}
\]
Divide the threshold into a fixed number of shares. A heavy trace in the LOW part is heavy on at least one piece. Use actual original spherical tests for these nets; no projection, residual replay or approximate sign convention is needed in this LOW argument.

## 5. Combining the pieces, first moment

Combine HIGH and LOW with half of the threshold each. The argument in §§2–4 is valid for every finite multiset (so also row-copy count layers). Every pointwise layer therefore costs
\[
 \boxed{\tau(n,k';E)\le O((n/k')[1+\alpha(\max(2,n/k'))]\ln(2+E)).}      \tag{9}
\]
As in the corrected-cubic wide-tile theorem, let \(E_j=2^j\) bound each dyadic error layer, \(n_j=Np_j\). Set \(W=\sum_j\sqrt{p_j(1+j)}\) and assign thresholds \(k_j=k\sqrt{p_j(1+j)}/W\) for nonempty layers. Since \(\sum_j p_j 2^j=O(1)\), weighted Cauchy--Schwarz gives \(W=O(1)\), and \(R_j=n_j/k_j=O(R)\) uniformly. Sum (9) over layers, skipping heavy thresholds larger than their populations and using all labels if thresholds are below one. This proves (2).

## 6. Scope in the actual seven-equation cover

The main chapter 11 terminal transverse row is a uniformly normalized \(F=A_2(t)+dtL+P(t)\cdot Y\), with residual \(O(Eh^3)\), on its bounded chart and \(\|Y\|\ll h\). For transforms where
\[
        |dt|\|Y\|^2\le \epsilon h^2\|P(t)\| ,
\]
it satisfies (1). In particular this is the available infinitesimal-\(d\) projected branch: the main argument has \(\|P\|\gtrsim s\), \(t=O(s)\), \(\|Y\|\ll h\), so the ratio is infinitesimal. For bounded \(d\) it also applies whenever the original projection test has sufficiently small transverse correction relative to \(h^2\|P\|\); this is stronger than the original bounded-ratio projection condition. One should not silently extend this to a branch with only the bounded-ratio condition and no control of the constant. The nondegenerate corrected branch with its nonzero \(G(t)\) remains handled by the separate wide-tile argument. This result does not prove that all arbitrary moving seven-equation stocks admit one common model (1), nor remove the generic slab/variable-jet branches' linear offsets in the full covering proof. The unrestricted seven-equation endpoint is still open.

The normalization is essential for the LOW diameter argument: allowing all coefficients zero makes all tests of (1) vacuous even for a long, thin straight key stock. That observation is a failure of the diameter-decomposition argument without normalization, not a spherical-net lower bound.

## 7. Independent exact physical controls

The standalone BigInt-rational replay uses six actual \(S^3\) point banks in the chart at \(h=2^{-40}\), \(\epsilon=2^{-12}\). They test (a) a nonconstant \(P=(t,0)\) crossing its small-vector window, with labels both HIGH and LOW; (b) constant \(P=(1,0)\), no LOW labels; (c) tiny constant \(P\), normalized double-root cubic \(t^2+2^{-20}t^3\); (d) tiny constant \(P\), normalized simple-root cubic \((t^2-1/64)(1+2^{-20}t)\) with two disjoint LOW components; (e) identically zero \(P\) and nonzero \(d\); (f) enormous \(E=h^{-1}\), where the entire chart is cheap. The 126 actual labels have exact norm one and exact tube inequalities, including 41 HIGH, 85 LOW. In the two tiny-vector quadratic-dominated banks the residual is exactly canceled by \(P\cdot Y\), and 43 derivative lower bounds are checked. The replay verifies 592 within-piece exact physical diameter inequalities (only within the designated LOW components, not between the separated simple roots).

For 115 actual affine spherical tests there are 2,423 each of physical/simplified numerator identities, physical/retained margin inequalities and full sign-equality checks. The 935 independent direction pairs include 5,535 HIGH node elimination identities \(D-V=B+P\cdot Y\), 5,535 lower bounds on \(M\), and 1,676 HIGH same-determinant-sign private nodes where the magnitude and cubic sign match are checked exactly. The 1,080 parity/sign scans on actual HIGH labels have no forbidden 5-private alternation. These checks exercise the local mechanisms of the proof; the analytic guard and net argument, rather than the finite scans, covers all query witnesses and guard replacements.
