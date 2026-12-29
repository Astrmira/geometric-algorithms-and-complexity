# A4 angular-margin directed frontier — exact triangle-exclusion threshold for a common-parent residual pair graph

The fully directed shared-site angular-margin LP-integrality transition is still open in general. This local structural theorem identifies the exact threshold at which a natural residual pair-cover graph becomes triangle-free, including heterogeneous target and candidate radii. It strengthens the earlier equal-within-group seven-label template bound into a genuinely more general local obstruction. Odd cycles of length five or more and their global covering implications are not settled by this result.

## 1. Model and exact local theorem

Use the shared unit-cost single-source inventory with inverted directions and radii \(x_i=r_i v_i\), \(\|v_i\|=1,r_i>0\), original stations \(p_i=v_i/r_i\), and normalized angular service margin
\[
 v_i^\top v_j\ge r_j/(2r_i)+\gamma
 \quad\hbox{or}\quad
 v_i^\top v_j\le r_j/(2r_i)-\gamma,
\tag{1}
\]
corresponding to service or nonservice. Self service is positive for \(\gamma\le1/2\). All actual stations are candidate and target roles simultaneously.

Apply the exact angular dominance reduction from the earlier directed upper theorem: if \(r_i\ge r_j\) and \(\|v_i-v_j\|<2\gamma\), delete \(j\), because its candidate column is dominated by \(i\)'s and its target row is implied by \(i\)'s. For \(\gamma\ge\gamma_0\) below, no mutual-serving off-diagonal pair survives: a mutual dot is at least \(1/2+\gamma\) and the resulting squared separation \(1-2\gamma<4\gamma^2\).

Fix any parent station \(P\) of the reduced inventory and any set \(Q\) of stations not served by \(P\), with **neither direction of service between any two distinct labels of \(Q\)**. Construct the undirected residual pair graph on \(Q\) by joining \(S,T\) whenever some candidate \(B\) served by \(P\) serves both. Different pair edges may have different intermediate candidates, at arbitrary positive radii; no common intermediate or target radius is assumed.

**Theorem.** For
\[
       \boxed{\gamma\ge\gamma_0=(\sqrt{19}-2)/6
                         \simeq.3931498239234457},
       \qquad \gamma\le1/2,
\tag{2}
\]
every candidate served by \(P\) serves at most two labels of \(Q\), and the residual pair graph is triangle-free. This includes the endpoint \(\gamma=\gamma_0\).

Conversely for every \(0<\gamma<\gamma_0\) a true four-dimensional dominance-reduced inventory has a common-parent residual pair graph that is a triangle. Thus (2) is the exact universal **local triangle-exclusion margin** (allowing dimensions at least four), and not just an arbitrary sufficient simplification. It does not claim the absence of longer odd cycles or exact global LP integrality at this same threshold.

## 2. Exact two-residual cap and radial-sum restrictions

For brevity throughout the favorable upper proof use the rational reference \(g_r=.393<\gamma_0\). All asserted numerical inequalities below are uniform for \(\gamma\ge g_r\) in the given range.

A one-way service can only point from larger to smaller radius, and its ratio \(q\) must satisfy \(q-1/q\ge4\gamma\), by intersection of the two directional bounds in (1). Thus \(q\ge R_1:=2\gamma+\sqrt{1+4\gamma^2}>2\) for \(\gamma\ge g_r\), since \(2-1/2=1.5<4g_r=1.572\).

Suppose \(P\to B\) with \(B\ne P\), so \(a=r_B/r_P<1/2\). Suppose \(B\to S\) and \(P\not\to S\) for \(S\in Q\), and write \(b_S=r_S/r_B>0\). Then
\[
   (v_B-v_P)^\top v_S\ge2\gamma+b_S(1-a)/2>2\gamma,\qquad
   \|v_B-v_P\|^2\le2-2\gamma-a.
\tag{3}
\]
The directions of \(P,B\) differ by the reduction. For the fixed cap axis \(w=(v_B-v_P)/\|v_B-v_P\|\), every such residual target satisfies
\[
        w^\top v_S>\gamma\sqrt{\frac{2}{1-\gamma}}.
\tag{4}
\]
If the right side is at least one, no residual target exists. Otherwise the cap diameter inequality gives for any two residual targets served by this \(B\),
\[
    v_S^\top v_T> D(\gamma):=\frac{4\gamma^2}{1-\gamma}-1 .
\tag{5}
\]
The strict inequality follows from the strict cap membership in (4).

**At most two independent residual targets.** If three labels of \(Q\) were served by this same \(B\), their sum would have squared norm at most \(3+6l\), where \(l=1/2-\gamma\) is the largest possible dot between labels that do not serve each other. Yet its squared projection on \(w\), by (4), would be strictly larger than \(9(2\gamma^2/(1-\gamma))\). At \(\gamma=g_r\) the latter is already larger than \(3+6l\), and the former comparison only strengthens when \(\gamma\) increases. Contradiction.

**Radius similarity of such a pair.** Since \(S,T\) do not serve in either direction, their dot is at most \(1/(2q)-\gamma\), where \(q=\max(r_S/r_T,r_T/r_S)\). Thus (5) gives
\[
                  q<\frac{1}{2(\gamma+D(\gamma))}<1.22.
\tag{6}
\]
For the exact constants, \(D(g_r)=2699/151750>.0177\), and \(2(g_r+.0177)(1.22)>1\). The increasing \(D(\gamma)\) makes this uniform.

**Their small radii relative to the serving intermediary.** Suppose \(B\) serves such a pair \(S,T\). Because they are neither, \(\|v_S+v_T\|^2\le2+2l=3-2\gamma\). Summing the two inequalities (3) and applying Cauchy--Schwarz gives
\[
 4\gamma+\frac{1-a}{2}(b_S+b_T)
       \le\sqrt{(2-2\gamma-a)(3-2\gamma)} .
\tag{7}
\]
The square root is real by the actual feasible \(P,B,S,T\). On the allowed interval \(0\le a<1/2\) the upper bound on \(b_S+b_T\) obtained by rearranging (7),
\[
 F_\gamma(a)=
       \frac{2(\sqrt{(2-2\gamma-a)(3-2\gamma)}-4\gamma)}{1-a},
\]
is strictly decreasing wherever the numerator is nonnegative. To verify this explicitly, put \(W=2-2\gamma\), \(V=3-2\gamma\). The derivative of \(F_\gamma(a)/2\) has numerator
\[
 \sqrt{V(W-a)}-4\gamma
       -\frac{V(1-a)}{2\sqrt{V(W-a)}}.
\]
The first two terms together are at most \(\sqrt{(2-2g_r)(3-2g_r)}-4g_r<.0675\). The last subtracted term is greater than \(1/(2\cdot1.64)>.30\), since \(V\ge2,\ 1-a>1/2,\ \sqrt{V(W-a)}<1.64\). Hence the derivative is negative. On the endpoints where the square root degenerates, (7) cannot be feasible because \(4\gamma>0\).

It follows that
\[
             b_S+b_T\le F_\gamma(a)\le F_\gamma(0)
                  \le F_{g_r}(0)<.135.
\tag{8}
\]
All decimal bounds here are rational: the last strict inequality is certified by
\((2-2g_r)(3-2g_r)<1.6395^2\) and \(2(1.6395-4g_r)=.135\). The same test gives the looser square-root bound used in the derivative. The derivative condition does not impose a fictitious lower radial ratio.

## 3. If a residual triangle existed, its three intermediate candidates would be neither

Suppose the residual pair graph contains a triangle on \(S_1,S_2,S_3\). Every candidate serves at most two labels of \(Q\), so choose three distinct intermediate labels \(B_i\) served by \(P\), each serving the two \(S_j\) with \(j\ne i\) but not \(S_i\).

Consider two distinct intermediate labels \(B_1,B_2\) in this notation. Put \(X=S_2,Y=S_1\), the targets they distinguish oppositely. (Every pair of intermediate labels has the same argument with permuted indices.) By (1),
\[
 \begin{aligned}
 (v_{B_1}-v_{B_2})^\top(v_X-v_Y)
   &\ge 4\gamma+
       (r_X-r_Y)\left(\frac{1}{2r_{B_1}}-\frac{1}{2r_{B_2}}\right).
 \end{aligned}
\tag{9}
\]
The contrast includes the actual different radii, not an assumption of equal targets. The absolute radial term is at most \(|r_X-r_Y|/(2\min(r_{B_1},r_{B_2}))\). Whichever intermediate has smaller radius serves one of the distinguished targets \(X,Y\); that target's radius divided by the smaller intermediary radius is less than .135 by (8). The two targets have radius ratio less than 1.22 by (6), applied to their common third intermediary \(B_3\). Hence
\[
 \left|(r_X-r_Y)\left(\frac{1}{2r_{B_1}}-\frac{1}{2r_{B_2}}\right)\right|
                 < .135(.22)/2=.01485 .
\tag{10}
\]
This covers either ordering, since the absolute radius difference is less than .22 times either target radius.

Again \(X,Y\) are served by \(B_3\), so (5) bounds their squared chord distance **above** by \(2-2D(\gamma)\). Apply Cauchy--Schwarz to (9)-(10):
\[
 v_{B_1}^\top v_{B_2}
   <1-\frac{(4\gamma-.01485)^2}{4(1-D(\gamma))}
   \le 1-\frac{(4g_r-.01485)^2}{4(1-.0177)}
   =\frac{601793551}{1571680000}<.383<\gamma.
\tag{11}
\]
If \(D(\gamma)\ge1\) the assumed residual pair cannot already exist; otherwise the denominators in (11) are positive. Monotonicity of \(D\) on the feasible interval justifies the displayed bound. A service direction of either kind would require dot at least \(\gamma\) plus a strictly positive radial threshold. Therefore the two intermediate candidates are neither. This is stronger than merely forbidding mutual service in the reduced bank: it rules out their one-way service as well, even at unequal radii. The same reasoning applies to all three pairs of intermediates.

## 4. Mean/Cauchy inequality with unequal intermediates and targets forbids the triangle at the critical margin

Let \(w=v_P\), \(\bar B=(v_{B_1}+v_{B_2}+v_{B_3})/3\), \(\bar S=(v_{S_1}+v_{S_2}+v_{S_3})/3\). By (11) and the initial definition of \(Q\), each of the two groups is pairwise neither; hence
\[
             \|\bar B\|^2,\|\bar S\|^2
                           \le R=(2-2\gamma)/3 .
\]
Put
\[
  p_0=\gamma+\frac{\sum_i r_{B_i}}{6r_P},\qquad
  q_0=\gamma-\frac{\sum_i r_{S_i}}{6r_P}.
\tag{12}
\]
The actual averaged top service/nonservice constraints are \(w^\top\bar B\ge p_0\), \(w^\top\bar S\le-q_0\). Every designated service \(B_i\to S_j\) is downward one-way with \(r_{B_i}\ge R_1 r_{S_j}\). Summing the six required positive edges yields \(\sum r_B\ge R_1\sum r_S\), so \(p_0+q_0>2\gamma\). Moreover each residual S is two one-way steps below \(P\), giving \(r_S/r_P\le R_1^{-2}<1/4\), so \(q_0>\gamma-1/8>0\) and \(p_0>0\). This is why no equal-group-radius assumption is needed in (12).

The six actual positive cross dots have average
\[
 C=\frac16\sum_{i\ne j} v_{B_i}^\top v_{S_j}>\gamma
\]
by (1). Center the two triples; the sum over the six off-diagonal cross terms is \(6\bar B^\top\bar S-\sum_i(v_{B_i}-\bar B)^\top(v_{S_i}-\bar S)\). Cauchy on the centered arrays gives
\[
 C\le\bar B^\top\bar S+
       \tfrac12\sqrt{(1-\|\bar B\|^2)(1-\|\bar S\|^2)}.
\]
Orthogonal decomposition about \(w\) and (12) bounds the mean dot by
\(-p_0q_0+\sqrt{(\|\bar B\|^2-p_0^2)(\|\bar S\|^2-q_0^2)}\).
Combine the two square-root terms by scalar Cauchy, then apply arithmetic--geometric mean:
\[
 \begin{aligned}
 C&\le-p_0q_0+
     \sqrt{(\tfrac12+\tfrac12\|\bar B\|^2-p_0^2)
            (\tfrac12+\tfrac12\|\bar S\|^2-q_0^2)}\\
 &\le\tfrac12+\tfrac14(\|\bar B\|^2+\|\bar S\|^2)
                       -\tfrac12(p_0+q_0)^2\\
 &<5/6-\gamma/3-2\gamma^2 .
 \end{aligned}
\]
All quantities under square roots are nonnegative because of their originating actual vectors and axial bounds. Since \(C>\gamma\), this requires \(12\gamma^2+8\gamma-5<0\), whose positive root is precisely (2). Contradiction at or above that root. Thus the general residual pair graph on \(Q\) is triangle-free, not merely a regular template.

## 5. Sharp lower side of this local result

The prior four-dimensional seven-station construction with common parent and three intermediate candidates serving the three pairs of residual targets realizes this triangle for every \(0<\gamma<\gamma_0\). For completeness, take orthogonal axes \(e_0,e_1\) and regular triangle unit directions \(u_i\) in their orthogonal two-plane. Let \(v_P=e_0\), with intermediate and target directions
\[
  v_{B_i}=p e_0+\sqrt{1-p^2}
             (\lambda e_1-\sqrt{1-\lambda^2}\,u_i),\quad
  v_{S_i}=-p e_0+\sqrt{1-p^2}
             (\lambda e_1+\sqrt{1-\lambda^2}\,u_i).
\]
For \(1/3<\gamma<\gamma_0\), start with \(p=\gamma\),
\(\lambda^2=(1-\gamma-3\gamma^2/2)/(3(1-\gamma^2)/2)\); the within-group dot equals \(1/2-\gamma\), the two positive cross dots equal \(5/6-\gamma/3-2\gamma^2>\gamma\), and their missing cross dot is strictly less than \(-\gamma\). Perturb \(p\) slightly upward and \(\lambda\) slightly downward so all required signs have strict slack, and choose finite inverted scales \(r_P\gg r_B\gg r_S>0\) to meet every angular threshold. For smaller \(\gamma\le1/3\) use a bank at a larger margin still below \(\gamma_0\). At the provisional exact parameter values \(p=\gamma\) and the stated \(\lambda^2\), every off-diagonal dot product is bounded above by
\[
       \max\{\gamma,\tfrac12-\gamma,5/6-\gamma/3-2\gamma^2\}
                <1-2\gamma^2 \qquad(1/3<\gamma<\gamma_0).
\]
Indeed \(\gamma<1-2\gamma^2\) for \(\gamma<1/2\), \(1/2-\gamma<1-2\gamma^2\) on this interval, and the third comparison reduces to \(5/6-\gamma/3<1\). The remaining off-diagonal dots are negative. The strict separation survives sufficiently small \(p,\lambda\) perturbations simultaneously with the strict service-margin slack. Thus **every** realization in this analytic lower range can be chosen with distinct direction distances strictly greater than \(2\gamma\), so the dominance reduction deletes none. For any smaller requested margin at most \(1/3\), use a realization at some larger margin in \((1/3,\gamma_0)\); its separation is still strictly larger than twice the requested margin. The close-to-\(\gamma_0\) rational controls are independent checks of the same property, not the sole justification for the full real family.

The companion replay includes ten actual **unequal individual radii** perturbations of the rational margin-.393 four-dimensional seven-label stock, each preserving the triangle, all the strict angular inequalities, and separation from the angular dominance threshold. Its integer price is 3 and fractional price \(5/2\). This sharpens the earlier fixed equal-within-group template conclusion to arbitrary radii for the local triangle exclusion property.

## 6. Independent exact controls

The standalone BigInt replay checks all rational constants behind the upper argument: the small-radial-sum and radius-ratio bounds, the strict cap packing limit of two, and the candidate-dot fraction in (11). It additionally constructs 312 actual three-dimensional high-margin residual pair banks with common parent, two intermediate-served independent residual targets, varied unequal radii and margins above \(\gamma_0\), and checks (7)-(8), (5)-(6) literally for every pair. It replays the ten strict lower four-dimensional triangles with unequal group member radii, checking the candidate contrast and mean inequalities and physical original geometry. There are 5,482 ordered angular and corresponding original-source squared-distance comparisons, 312 literal high-margin pair controls, and 100 contrast/mean controls on the lower fixtures.

This completes the exact common-parent residual-triangle threshold. Pair graphs can still contain odd cycles of length at least five, and different parent stations and unresolved target rows can interact. Hence no claim of a general LP-integrality threshold at \(\gamma_0\) is made here.