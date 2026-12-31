# C2: radial mass concentration under the exponential overlap-tail law, with quantitative group-code allowance

This is a direct consequence of the weighted sign-transfer theorem in c2_weighted_overlap_tail_balanced_radial_groups, not another strong-net closure. We keep fixed constants \(a,b,\ell>0,C\ge0\) of its law: actual ball traces of size \(k\in[a\ln N,b\ln N]\) and
\[
 \pi\{I:|I\cap A|\ge t\}\le N^{-1}(\ln N)^C e^{-\ell t}
\]
for each actual member A and \(1\le t\le k\).

## 1. A small positive group exponent is allowed when the mark density is genuinely fixed

The weighted proof only needs \(z_0=H(J\mid Pmark,G)/\ln N\) sufficiently small depending on its fixed aggregate mark-density constant c and the tail parameters, not necessarily tending to zero. More precisely there is an absolute constant A depending on \(a,\ell\) and on the fixed entropy mechanism constants such that, for \(0<c\le1\), one can allow
\[
             z_0\le \theta(c)+o(1),
                  \qquad \theta(c)=\exp[-\exp(A(1+1/c))].         \tag{1}
\]
The required sampled overlap/sign-exception parameter η and the eventual exceptional probability exponent \(\gamma>0\) can be chosen sufficiently small in terms of these constants; use η≤θ(c) and γ≤η. The sample count m_c can then be arbitrarily increased as needed for the finite-sample geometry.

Indeed in that proof \(\delta=\min(1/10,\ell c a/10^4)\) gives the entropy lower bound at terminal states. The mean node comparison overlap is at most \(\eta+C_2(z+\gamma)+o(1)\) with \(C_2=O(1+1/(\ell ca))\). Binary entropy and the fixed sign-transfer disagreement constant therefore yield its recurrence
\[
 y_{d+1}\le y_d+\frac{C_3}{\ln N}y_d\ln(e/y_d),\qquad
                 y_d=z_d+\eta,\qquad C_3=O(1+1/c),
\]
whenever \(y_d\le c_1 c\) for a sufficiently small absolute \(c_1>0\) depending on a,ℓ (use the small-argument bound on binary entropy after the \(O(1+1/c)\) scaling). All active splits reduce probability by a fixed factor, so depth ≤\(C_0\ln N\) with absolute C₀. As before,
\(\ln(e/y_D)\ge e^{-2C_0 C_3}\ln(e/y_0)\).
With \(y_0\le3\theta(c)\) for large N, choose A sufficiently large to keep all iterates below both \(c_1c\) and \(\delta/4\), since \(\delta\) is at least a fixed positive multiple of c for fixed tail parameters and \(\exp(A/c)\) dominates \(\ln(1/c)\) times \(\exp(2C_0 C_3)\). This yields the same contradiction. The constants are crude and depend on the fixed tail constants but this explicit functional dependence is enough below.

The crucial requirement remains that c is fixed **before** choosing group exponent and η. A loss \(c\to0\) coupled adversarially to θ can defeat (1).

## 2. Uniform radial concentration around a bounded-multiplicity apex library

For any fixed requested loss \(0<\xi<1\) there exist sufficiently small fixed \(\theta>0\), fixed integer \(M_\xi<\infty\) and \(\gamma>0\) such that the following property holds.

Use any stock-apex library \((S,a')\) of physical points (with each actual label belonging to at most \(O(N^\theta)\) group stocks) and a fixed finite Cartesian frame palette. For each stock chart, use the positive dominant x as in the radial theorem, and require that the number of its nonempty base-16 annuli is \(N^{o(1)}\), uniformly over the library. Then outside \(\pi\)-mass \(N^{-\gamma}\), **simultaneously for every accessible group and chart**, all but \(\xi k\) of the actual row hits within that group/chart lie in at most \(M_\xi\) of its annuli. The witness group/chart may be chosen after the row. More generally the same result holds for any group complexity giving mark-conditioned code entropy ≤a sufficiently small fraction θ of \(\ln N\), plus o(\(\ln N\)) for annulus interval endpoints.

Application when the apex stock library consists of actual log-bit rational stock apices: all nonzero coordinate differences from any such apex have magnitude in a polynomial range of N (up to the fixed data bit exponent), so the number of nonempty positive radial annuli is O(log N), independent of how nearly dependent their directions are. This theorem does not require any rationality itself, only the stated number of nonempty radial bins and stock library membership.

Proof: set \(c_0=\xi/2\) and \(c=c_0/4\) conservatively. Fix θ strictly below the allowance (1), choose η,m_c and the tail parameters of the weighted theorem, and use the two annulus parities. Choose \(\omega>0\) sufficiently small that \(\omega\le c_0/(4m_c)\) (allow harmless integer rounding by reducing it further). Put \(M_\xi=\lceil1/\omega\rceil+1\). Suppose a row fails the conclusion in some actual stock group and chart. Remove the annuli with ≥\(\omega k\) of its actual hits there; at most \(1/\omega<M_\xi\) are removed. Failure implies more than \(\xi k\) genuine hits remain, and each remaining radial block has fewer than \(\omega k\) marks. One of the two parities retains at least \(c_0 k\) genuine hits. These are exactly the pools eligible for the weighted-tail raw radial theorem: greedily accumulate disjoint ordered block intervals until each color has ≥\(c_0k/(2m_c)\) retained marks, with overshoot at most \(\omega k\). There are enough marks for all colors because total used is at most \(3c_0 k/4+O(m_c)\). Their uniform distributions have aggregate atom bound \(1/(ck)\). This fixed c did not decrease when m_c was chosen.

Deterministically choose one failing group/chart/parity per failing row. Its shared group code consists of the apex stock group, fixed flags, and \(2m_c\) endpoints of the actual ordered nonempty radial blocks. The per-label number of choices is \(O(N^\theta)N^{o(1)}\), hence the initial entropy allowed in (1). All nonzero-angular normalized ball-score differences and exact radial sign transfer apply, with \(\eta_0\le5/m_c\); zero-angular trace-equivalence classes have total mass at most \(N^{\theta-\ell c_0a+o(1)}\) by the same shallow halfspace/tail estimate (θ can be made far smaller than \(\ell c_0 a\)). Therefore the entire failing mass is \(<N^{-\gamma}\), modifying its positive constant exponent to absorb this negligible affine branch and any fixed prefactor. This is simultaneous over library groups/charts because we encoded a selected witness of failure, rather than taking a union bound over their number. It uses actual row hit mass, not approximate angular traces.

For a fixed apex, summing over its six dominant charts gives the corresponding Euclidean radial-shell statement: take the loss per chart \(\xi/6\), and note that if \(x\in[16^j,16^{j+1})\) then its true Euclidean radius lies in \([16^j,16^{j+1}\sqrt3)\). Include the apex label separately if present. Thus a bounded number of bounded-relative-thickness annuli around that apex covers all but \(\xi k\) actual labels, even with arbitrary near-dependencies between directions. This is different from a radial-window decomposition of the actual ranges.

## 3. Limits

The earlier unrestricted relative-overlap proof's stock size-band apex library can have arbitrarily small fixed exponent θ, so this is an additional necessary structure for an expensive trace law using such libraries whenever a fixed positive fraction is available in one group. But its global comb extraction can retain a fraction \(c_*\) that decays exponentially or worse as θ is decreased; nothing shown here ensures that the prescribed θ in (1) can be made smaller than that required extraction cost at its own \(c_*\). Likewise a simple bounded-membership stock-apex library does not automatically capture tip-near apices for all possible mark clusters while retaining constant mass.

The conclusion is a geometric concentration condition under the expensive-family overlap tail, not a guarantee of a net on arbitrary free stock. It supplements the main local-spatial and angular concentration theorems with radial-scale concentration around accessible apices; it does not assert that iterating their exceptions with parameter-dependent shell counts exhausts every original trace.
