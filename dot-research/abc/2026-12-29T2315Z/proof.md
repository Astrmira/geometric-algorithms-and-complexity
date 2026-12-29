# C7: finite-module amplification lemma for equal-width pairs

This is a conditional generalization of the monograph's 04-many-pairs construction (three-label/two-pair bridge module). It identifies exactly what finite improvement would yield a larger asymptotic lower bound. No improved module is assumed to exist.

## Statement

Suppose a finite rational cubic module consists of h≥3 polynomials P_0,...,P_r (r=h−1), with ν disjoint marked finite equal-width run pairs after real offsets d_0,...,d_r, positive shifts and overlaps as usual. In both old and new whole-axis envelopes assume the left eventual winner is P_0 and right eventual winner P_r. Assume
* the cubic leading coefficient difference κ=lc(P_r−P_0)>0;
* the offsets are pairwise distinct, d_0 is strictly largest and d_r strictly smallest (Δ=d_0−d_r>0);
* all marked endpoint/neighbor contacts are simple with strict third-label gaps, so that the finite module's contacts are intrinsic exact runs. The compression argument actually preserves the module internally without perturbing its shape, but this regularity is convenient and matches prior modules.

Then for rational cubics and real offsets,
\[
 M_{\rm pair}(N)\ge \left(\frac{\nu+1}{h-1}-o(1)\right)N.
\]
The scales and modules need not form an analytic small-offset family intrinsically. A single fixed finite module suffices. For h=3,ν=2 this recovers the known 3/2 coefficient. A six-label/seven-pair module meeting the tail assumptions would give 8/5, a strict improvement.

## 1. Compression and periodic bridge sharing

Start with an arbitrary rational cubic envelope G_l of h_old labels and L consecutive strict runs with distinct leading coefficients and simple switches; translate/scale the compact list as in 04-many-pairs. Let b=1/4, x=t−b, σ>0 small rational, μ=1−σ², K(t)=r x³. Use old groups
\[
 H_l(t)=\frac r2\left(x^3+\mu x^2/2+\sigma^6G_l(x/\sigma)\right),
 \quad K(t)+H_l(t-1).
\]
This is exactly the positive r/2 rescaling of the old group in 04-many-pairs-check. Let α_i be its compact-run boundaries (in x/σ), z_i=σα_i and a_i=b+z_i, including endpoints in the two outside runs.

At boundary a_i use bridge scores with common start U_i and increments relative to it
\[
 F_{i,l}^\tau(t)=\frac r\kappa\tau^3\bigl(P_l((t-a_i)/\tau)-P_0((t-a_i)/\tau)\bigr).
\]
Here τ is a positive rational chosen much smaller than fixed σ. F_{i,0}=0 and I_i(t)=F_{i,r}^\tau(t) has leading coefficient r, tending coefficientwise to r(t−a_i)^3 as τ→0. Set \(Q_a(t)=((t-a)^4+2(t-a)^3+(t-a)^2)/2\) and choose the common U_i as the unique cubic with
\[
 U_i(t)-U_i(t-1)=K(t)-I_i(t),\qquad
 U_i(0)=\frac r2\bigl(Q_b(0)-Q_{a_i}(0)+C_i\bigr).
\]
Uniqueness is the triangular difference system for cubics with one anchor value: the right side has degree ≤2, and the finite difference map has kernel the constants. Here
\[
 C_i=-(1-\mu)z_i^2/2-z_i^4/2+D_i\sigma^4,\qquad D_i>0.
\]
At τ=0 this U_i is exactly \(\frac r2(Q_b-Q_{a_i}+C_i)\) as in 04-many-pairs-check.

The local bridge scores are U_i+F_{i,l}^\tau, l=0,...,r. Their end equals K(t)+U_i(t−1). Every lc(P_l−P_0) is between 0 and κ because P_0,P_r are the old left/right tail owners. Thus on compact t ranges the bridge maximum converges uniformly as τ→0 to
\[
 \frac r2(Q_b-Q_{a_i}+C_i) + \max\{0,r(t-a_i)^3\},
\]
which is exactly the r/2-scaled old three-score bridge maximum in the monograph. Its outer contacts straddle a_i by Θ(σ²), all other bridge groups are strictly below there, and underlying old labels are strictly below each bridge throughout a smaller fixed neighborhood of a_i, by the explicit scaled concavity calculation of 04-many-pairs-check. For fixed sufficiently small σ and D_i, these strict inequalities persist for sufficiently small τ. At both outer contacts the local argument (t−a_i)/τ is far in a tail of the module, so the correct bridge score there is the start or end respectively; those simple contact derivatives converge to the old scaled ones. All ν paired module runs, compressed into the Θ(τ) central region, are entirely inside the strict bridge-dominance neighborhood. Since their within-bridge score differences are exactly the compressed module's differences, they retain their exact endpoints, widths and marked overlap structure.

In q periods j=0,...,q−1 use \(S_j(t)+P(t-j)\) for every local score P, with \(S_j(t)=\sum_{m<j}K(t-m)\). Each end polynomial is the next start, so only r new bridge labels per period per boundary (plus one), and one new old-group label per period per original label.

No label from another period can interfere inside a period: for every local argument t>1 the module's end dominates every other member (because its compressed finite non-tail runs are strictly inside (0,1)); for t<0 the start dominates, and exactly the same holds after its own scaled offsets, since the module has the same old and new tail owners. The old groups' analogous tail comparisons are precisely those of the original proof after positive r/2 rescaling. For an earlier period the end-identification replaces its score by the next period's start score at least as large; iterate. For a later period replace the start by the previous end and iterate. This argument uses only tail dominance, not a sign property of individual differences.

## 2. Offsets and old-run widths

The scaled module offset drop is
\[
 s=\frac r\kappa\tau^3\Delta>0 .
\]
Give original old starts b_l s (b_l increasing in first-appearance order with consecutive gaps greater than one), and their ends b_l s−s. Give bridge start i a common offset A_i and its internal label l offset
\[
 A_i+\frac r\kappa\tau^3(d_l-d_0),
\]
so its end is A_i−s. Repeat with period decrement s, consistently with the shared labels. Within each bridge module, these are exactly the scaled original offsets plus a common constant, so all ν marks are preserved automatically, for every value of A_i. They involve no unknown width equations.

Delete the first and last occurrence of each original owner from the intended old-run marks. If two retained runs of owners A,B are consecutive, then b_A>b_B by the original order-three argument. Define Δ_j=b_A−b_B−1>0 and choose \(D_j=\Delta_j^2/(2r^2)\) at their shared boundary. At other boundaries D_i may be freely chosen positive rational as needed. In a retained run j, let f_j(y) be its owner's score minus the preceding bridge end at the old left contact shifted by y, and g_j(y) the following bridge start minus its owner at the old right contact shifted by y. They vanish at zero and have strictly positive derivatives there. As τ→0 and then σ→0, their derivatives divided by σ² tend to \((r/2)\sqrt{2D_i}\) at each adjacent boundary. At a shared retained boundary both limits are Δ_j/2.

A common positive displacement h_j of the two endpoints is equivalent to
\[
 A_{j-1}=(b_{l_j}+1)s+f_j(h_j),\qquad A_j=b_{l_j}s-g_j(h_j).
\]
At a shared boundary we therefore solve precisely
\[
 g_j(h_j)+f_{j+1}(h_{j+1})=\Delta_j s.
\]
Start a consecutive stretch at h_j=s/σ² and invert f_{j+1} locally. For small fixed σ and subsequently τ→0, these solutions exist and are positive. To justify the order of limits, substitute h_j=s z_j/σ², divide the equations by s, and extend their left sides continuously to s=0 by the derivative divided by σ². The τ-dependence of f_j,g_j and their simple contacts is continuous near zero, as those contacts occur strictly outside the compressed module center. At τ=0 and then σ→0 the successive solved z_j tend to 1; for fixed finite stretch they are all strictly positive for sufficiently small σ and τ. Thus the actual solved h_j=O(s/σ²) are positive and as small as desired relative to every fixed outer run and every central compressed module run. The latter widths and shifts are not changed by A_i and their marked spans remain deep inside the bridge center, away from the outer contacts.

Offset distinctness can be handled exactly as in the original proof. For a shared retained boundary the limit of A_j/s as σ→0 is (b_A+b_B+1)/2. The unordered pairs of A,B are distinct for such transitions, by the same DS3 argument in 04-many-pairs. Rational generic b_l avoid every equality modulo one among these linear forms shifted by the finitely many fixed module fractions (d_l−d_0)/Δ, and the old b_l themselves; none of the relevant linear parts are identically equal. For boundaries with one constraint choose the free \(\sqrt{2D_i}\) rational generically, and for unconstrained bridges choose A_i/s freely. Module internal fractions lie strictly between −1 and 0 and are distinct by its strict extremal tail offsets, so no residues collide within a group or its periodic copies except the intended shared end/start. The actual small-σ, small-τ values preserve this nonintegral separation; add a common constant to make all offsets positive if desired. Strictly winning polynomial labels from different groups cannot accidentally coincide because of the strict local and out-of-period dominance; any irrelevant duplicate may be omitted. The coefficients of the constructed cubics are rational when the module, σ,τ,D_i,b_l are rational (only the final offsets need be real).

## 3. Count

Each boundary module contributes rq+1 polynomial labels and νq marked pairs. Every old owner contributes q+1 labels and at least L−2h_old retained marks per full period. Therefore
\[
 N\le (r(L+1)+h_{\rm old})q+L+1+h_{\rm old},\quad
 m\ge (\nu(L+1)+L-2h_{\rm old})q .
\]
There are rational cubic envelopes with L/h_old arbitrarily large by the monograph's whole-axis envelope construction. First choose that ratio large, then q large, and pad target N with never-winning lowered copies if needed. This yields (ν+1)/r−o(1) as claimed.

The previously established explicit three-label module built from a cubic F and its horizontal translate F(t−w) has ν=2 and ordered endpoint offsets with drop positive, so the conditional statement recovers the known coefficient 3/2. The new lemma by itself does not establish any larger coefficient: indeed the four-label four-pair possibility required for 5/3 via this route has now been rigorously ruled out (c7-four-label-pair-root). A six-label/seven-pair module remains a concrete target.

## 4. Mild relaxation of tail offset extrema

The strict largest/smallest endpoint-offset assumption is only a convenient sufficient condition for avoiding repeated offsets across shared periods. It can be weakened to positive drop Δ=d_0−d_r>0 and the requirement that (d_l−d_j)/Δ is not an integer for every distinct pair of module labels other than the two identified tails. The offsets may lie outside the endpoint range. Distinct fractional residues modulo the period decrement then still hold; the shared endpoint pair is the only intended congruence. All tail domination, compressed width preservation, old-run matching and generic cross-group residue arguments are unchanged (the finitely many normalized module offsets are fixed real numbers and s→0). Thus the same amplification theorem holds under this relaxed residue condition.
