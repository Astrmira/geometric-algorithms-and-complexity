# The codimension-one threshold in the conditional critical-C2 problem, and entropy-deficit equality examples

Two concise consequences of the preceding geometric and harmonic chain. The first removes the need to hypothesize power anticoncentration in a high-local-dimension version of the conditional critical precision problem. The second constructs the exact candidate slope for a natural, separately unproved sharp entropy-deficit principle.

## 1. High-dimensional mass automatically gives polynomial power-slab anticoncentration

Let μ be a compact probability in ordinary R³ with an ambient Frostman bound
\[
 \mu(B(z,t))\le C t^s \quad\text{all centers }z,\ t>0,\qquad 2<s\le3.
\]
Translate and scale a containing box if necessary; normalized powers are preserved up to fixed constants, or work with support in an arbitrary fixed bounded ball and adjust the constants below. Then for every normalized actual power or plane
\[
 F(x)=a|x|^2-2b\cdot x+c,\qquad
 a\ge0,\quad a^2+|b|^2=1,\quad c\in\mathbb R,
\]
one has the uniform estimate
\[
 \mu\{|F|\le h\}\le C' h^{s-2},\qquad 0<h\le1 .
 \tag{1}
\]
In particular this is assumption (S) of 81 with a strictly positive exponent, without any smooth or rectifiable support requirement.

It suffices to prove this for support in the unit ball. A plane slab has Euclidean thickness at most h and, in the bounded support neighborhood, is covered by \(O(h^{-2})\) balls of radius O(h), giving (1).

For a>0 put o=b/a and write \(F=a(|x-o|^2-\rho^2)\), with \(\rho^2=|o|^2-c/a\) allowed to be negative. If |o|≥3, then on the support \(|x-o|\ge(2/3)|o|\), \(a|x-o|\ge(2/3)|b|\ge c_0\), since |o|≥3 and the coefficients are normalized. A nonempty small slab then requires \(\rho^2\ge0\) (otherwise the power has a fixed positive lower bound). Its Euclidean distance to the actual sphere is
\[
 \big||x-o|-\rho\big|\le h/[a(|x-o|+\rho)]\le C_0h .
\]
If the slab is nonempty, the relevant sphere radius is bounded below by a fixed positive constant and its local patch lies in a bounded neighborhood of the unit support ball. Any sphere patch inside a ball of bounded radius has area bounded by an absolute constant: for small spheres use the full area, and for larger spheres choose a patch point and enclose the patch in the spherical cap of a bounded Euclidean chord radius about that point, whose area is π times the squared chord radius. A maximal O(h)-separated family on the local sphere has size \(O(h^{-2})\) (the disjoint smaller sphere caps have area comparable to h² and lie in another bounded patch). Its corresponding enlarged Euclidean balls cover the local sphere tube. Thus the actual slab is covered by \(O(h^{-2})\) balls of radius O(h), proving (1).

If |o|<3 then a≥1/√10. If the squared radius is negative, or \(\rho\le C_1\sqrt h\), the slab lies in a real ball of radius O(√h), which gives mass at most \(C_2h^{s/2}\le C_2h^{s-2}\). Otherwise choose C₁ large enough that its actual tube width \(\delta\le C_3 h/\rho\) is less than \(\rho/10\). A nonempty slab with bounded center and support also has \(\rho\le C_4\). Cover the whole relevant sphere tube by \(O((\rho/\delta)^2)\) Euclidean balls of radius O(δ), by a maximal cap packing as above. The mass bound is at most
\[
 C_5\rho^2\delta^{s-2}\le C_6 h^{s-2}\rho^{4-s}\le C_7 h^{s-2}.
\]
Here s≤3 and the radius is bounded. Larger h, where any of the elementary small-width bounds are unnecessary, are absorbed by increasing the constant. This proves all cases simultaneously. Translation/scaling of a compact support modifies the common coefficient norm by bounded factors (in the transformed nonconstant coefficients \(a r^2,r(b-ap)\)), so the general compact case follows as well.

## 2. Equivalent high-dimensional fixed-law formulation of free critical C2

Let A be the critical full-log polynomial-bit finite actual 3D ball lower assertion of 81/85, with k=Θ(ln n). Then each following assertion is equivalent to A:

* a single compact probability with lower local dimension strictly greater than 2 a.e. has positive leading measure coefficient h;
* the same kind of probability has positive leading iid coefficient with positive probability;
* for any prescribed s∈(2,3), a compact s-Frostman probability has positive h (respectively positive iid coefficient with positive probability).

One may additionally demand, in the existence direction, the sharp linear uniform normalized power-slab bound and Fourier decay for every prescribed fixed exponent below 3, in the precise senses of 86–87 (choose exponent and Frostman target jointly). No full local dimension 3 may be demanded for positive full-log coefficient, by 88–90.

The forward direction is exactly 86/87 conditional on A. For an s-Frostman law with s>2, the reverse follows immediately from (1) and 81/85.

For the more general lower-local-dimension direction, suppose \(\underline d_\mu(x)>2\) a.e. Let \(G_m\) be the set of x such that \(\mu(B(x,t))\le t^{2+1/m}\) for every \(0<t\le1/m\), with a harmless adjustment of radius endpoint conventions. These are measurable (test a countable dense set of radii with the appropriate limiting inequalities), and increasing with m for m sufficiently large since the exponent decreases and the radius range shortens. By the strict lower dimension hypothesis their union has full mass: choose m so that \(2+1/m\) lies strictly below the lower dimension and the radius cutoff lies below the corresponding local mass bound. Restrict μ to any such positive-mass G_m and normalize, obtaining ν_m. It has a uniform \((2+1/m)\)-Frostman estimate for all actual centers: if B(z,t) meets G_m, pick x in that intersection; the G_m mass therein is at most \(\mu(B(x,2t))\), bounded by the defining inequality for small enough t, and large t costs only a constant. Thus (1) applies to each ν_m.

If A were false, 81 would force \(h(\nu_m)=0\), and \(h_{\rm iid}(\nu_m)=0\) a.s., for every positive-mass G_m. The sharp-mixture threshold argument of 88/89 then gives \(h(\mu),h_{\rm iid}(\mu)\le\mu(G_m^c)\) (iid on a common probability-one event over countably many m). Let m tend to infinity. Both coefficients vanish, contradicting either proposed positive coefficient. This proves the reverse direction, including the positive-probability iid formulation, without assuming equivalence of measure and iid hardness for an arbitrary individual law.

The same reasoning, conditional on the negation of A, gives for every compact μ the stronger mass-budget bound
\[
 h(\mu),h_{\rm iid}(\mu)\le\mu\{x:\underline d_\mu(x)\le2\},
\]
with the iid version almost sure. Simply restrict first to the high-dimension component and use its just-proved zero leading coefficient, then use the sharp finite leading mixture bound of 88/89 on the remaining mass. This conditional threshold is distinct from the unconditional cutoff at dimension 3 in 88/89.

## 3. Exact entropy-deficit slope examples in the ambient dimension

Theorem 90 proved \(h,h_{\rm iid}\le C\Delta(1+\ln(1/\Delta))\) for \(\Delta=1-\underline d_E/3\). The following examples show why a possible exact linear improvement is natural.

For every \(0\le p\le1\), there is a compact atomless spatial probability μ_p with lower and upper entropy dimension exactly \(3(1-p)\), and
\[
 h(\mu_p)=p,\qquad h_{\rm iid}(\mu_p)=p\quad\text{almost surely}.
 \tag{2}
\]
Use the maximal hard fixed cylinder law μ_h from 78 with the all-scale zero-upper-entropy modification proved in 82 Section 6. Its hard lower witnesses are actual finite-radius balls from the nested cylinder construction. That construction can keep all witness centers' horizontal offsets below 1/8, all heights within the small height patch, and the radii below 1, as explicitly permitted by the independent vertical scale choice in 78. Consequently the entire designated witness family lies in one fixed bounded ambient region. Its leading coefficients are both one, and its lower/upper entropy dimensions in the local cylinder parameters are zero by 82. The latter remains true for the physical ambient grid: the compact cylinder chart is Lipschitz, so each parameter cell of side δ maps into a set of diameter O(δ), hitting only a constant number of ambient δ-grid cells. Its ambient grid entropy exceeds neither the corresponding parameter entropy plus a constant nor a ratio with different log scale. Thus the physical entropy dimension is zero.

Place a uniform positive-volume ordinary 3D cube law λ so far away that every actual designated hard witness ball misses its whole support. Set \(\mu_p=p\mu_h+(1-p)\lambda\). The two supports have positive separation; at every sufficiently fine ambient grid they occupy disjoint cells, and
\[
 H_j(\mu_p)=H_{\rm Bernoulli}(p)+pH_j(\mu_h)+(1-p)H_j(\lambda).
\]
Since the first component has dimension zero and the cube component has entropy dimension 3, the asserted entropy dimension follows uniformly over all fine levels. The endpoints p=0,1 are immediate.

For p>0 use exactly the designated witness balls giving the maximal hard lower for μ_h, at its inverse masses R_h→∞; at global inverse mass \(R=R_h/p\) they are heavy for μ_p and are missed by all points in the cube. Any actual support-point net must hit them using the hard component, giving the same lower cost with \(R_h=pR\), hence leading lower coefficient p. The iid hard lower is preserved by the same strict child-slot occupancy argument: each hard cell now has precisely p times its old mass; take sufficiently large deterministic sample prefixes at these scales, apply the binomial Chernoff union bound and Borel–Cantelli, and use the corresponding global integer heavy threshold as in 78/80/82. Every selected label hitting a designated hard ball must still come from its prescribed hard slot. The upper coefficient p for both versions is the sharp threshold-split mixture bound of 88/89, since λ has full lower local dimension and therefore zero coefficient. This proves (2).

**Separate conjecture (not a proved consequence):** for every compact probability in ordinary R³,
\[
 h(\mu), h_{\rm iid}(\mu)\ \le\
 1-\underline d_E(\mu)/3 \quad
 \text{(iid almost surely)}.
\]
This would be the exact sharp universal leading-log entropy budget, with equality for every admissible entropy dimension by (2). It connects the zero-dimensional maximal laws, the rigorous full-information-dimension vanishing of 90, and the conditional near-volume-dimensional hard forward constructions from 86/87. It is stronger than both currently proved general budgets and is not merely a restatement of an isolated finite precision gap. A counterexample would exhibit a genuine geometric mechanism concentrating leading net hardness more efficiently than its ambient occupied-volume entropy deficit. The weaker order-linear conjecture with a universal constant (instead of exact coefficient one) is also open.
