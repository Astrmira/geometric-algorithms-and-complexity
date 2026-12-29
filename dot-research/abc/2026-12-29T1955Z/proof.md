# C2: first residual moment on arbitrary affine retained fibers, via relative interval distance

The previous parallel-fiber first-moment theorem can in fact be extended to **nonparallel** fibers, including arbitrary real slopes and intercepts. This requires a different comparison from the shared nearest-key center used in the parallel proof. The two-fiber intersection provides a common constant term after shifting the key, and robust margins give a relative-depth condition in the resulting eligibility intervals. That relative-depth condition allows a linear interval-pair count even for arbitrarily disparate interval lengths.

The resulting theorem is valid for the several-offset mean model of the preceding supplement, including its exact physical spherical chart interpretation. It is a genuine restricted first-moment endpoint for nonparallel piece descriptions; it does not assert that arbitrary ten moving equations or seven moving equations force finitely many such pieces.

## 1. Statement

Let \(N\) labels have features \((T,T^2,Y,W_1,\ldots,W_k)\), with arbitrary real coordinates. The exact allowed affine scores are
\[
       a+bT+cT^2+dY+\sum_{\ell=1}^k e_\ell W_\ell,
                     \quad |e_\ell|\le B_0,              \tag{1}
\]
separated by margin \(\gamma>0\) (negative hits and positive misses). The coefficients \(a,b,c,d\) need not be bounded. Here \(k\) and \(B_0\) are fixed. Assume the true first-order budget
\[
                     N^{-1}\sum_i \sum_\ell |W_{i,\ell}|
                                                    \le C\gamma. \tag{2}
\]
Suppose the retained planar key pairs \((T_i,Y_i)\) lie on at most \(g\) **arbitrary affine lines**, not assumed parallel. Vertical fibers are allowed. Then
\[
                     \boxed{\tau_r=O_{k,B_0,C}
                                      ((N/r)[1+\ln(2+g)])}.       \tag{3}
\]
For fixed \(g\) this gives linear cost at the bare first residual moment. No coordinate spread or precision assumptions are imposed on the retained key positions, the fiber intersections, or the genuine height outliers.

The proof below establishes the missing hereditary pair bound with a polynomial scale dependency, and then invokes the independently proved global weighted sampling and repair from the parallel version. It is not an approximation of nonparallel slopes by a bounded parallel net.

## 2. Quantized classes and two intersecting fibers

Consider one residual layer \(E=2^j\) with total per-label absolute offset at most \(E\gamma\) as in the previous vector mean proof, and any restriction of that layer to \(n\) labels. Quantize each offset coordinate into bins of width \(\gamma/(4k\max(1,B_0))\), and form classes by fiber and all these bin indices. Replace offsets by their bin representative constants within each class. The total score error is at most \(\gamma/4\), so all original true separated signs are preserved with margin at least \(\gamma'=\gamma/2\). This is done just for the pair eligibility analysis; the whole original geometric trace and separation remain the range targets. There are \(O_{k,B_0}(g E^k)\) nonempty classes.

Fix two classes \(A,B\). When their fibers are parallel, the previous same-slope common quadratic argument gives \(O_{L_0}(n_A+n_B)\) possible pairs occurring in a trace of size at most a fixed \(L_0\) on this restriction. A pair of equal fibers is included in that case. When one fiber is vertical (\(T\) constant), after replacing offsets by bin values its score is affine in \(Y\); selected labels in that class lie among its first or last \(L_0\) \(Y\)-ranks (or a small class wholly selected when linear coefficient zero). Hence all cross pairs involving a vertical class are bounded by the same order, using just its \(O(L_0)\) eligible labels.

It remains to bound cross pairs on two nonparallel nonvertical affine lines. Let their unique intersection be \((T_*,Y_*)\), and shift the key to \(X=T-T_*\). The base part on each fiber takes the form
\[
                     c X^2+b_s X+A,\qquad s=A,B,         \tag{4}
\]
where \(A=a+bT_*+cT_*^2+dY_*\) is the **same** on the two fibers; the linear coefficients \(b_s\) may differ arbitrarily. If \(w_s\) is the offset-bin representative vector of that class, write \(A_s=A+\sum_\ell e_\ell w_{s,\ell}\). The total representative constant difference satisfies
\[
                             |A_A-A_B|\le C_{k,B_0} E\gamma,
                                                        \tag{5}
\]
since each original offset vector lies in the same scale bound and the bin diameter is fixed relative to \(\gamma\).

Within these two classes split each by root sign \(X>0,X<0,X=0\) at the same fixed intersection coordinate. Any selected zero-key subgroup is wholly selected after bin replacement: scores there are all just the class-specific constant \(A_s\). Thus if such a subgroup has any label in a trace of size at most \(L_0\), it has at most \(L_0\) total labels, and all possible pairs involving it cost at most \(O_{L_0}(n_A+n_B)\). For a strictly positive or strictly negative subgroup put \(x=|X|>0\); the sign changes only the linear coefficient in (4). Dividing the bin-replaced score by positive \(x\) gives an exact sign comparison
\[
                     c x + A_s/x + b'_s.
                                                        \tag{6}
\]
The separated margin becomes size at least \(\gamma'/x\) on that label.

If \(c=0\), the expression \(A_s/x\) is monotone in \(x\), with one of two orientations, or constant. The chosen labels must belong to the first or last \(L_0\) keys under the two orders (with fixed common tie-breaking), or to an entire class of at most \(L_0\) labels. Thus these scores also contribute only \(O_{L_0}(n_A+n_B)\) cross pairs. The difficult case is \(c\ne0\), treated next.

## 3. Eligibility intervals and the robust relative-depth margin

For a fixed positive-key subgroup define the order parameter \(q=A_s/c\). If \(c>0\), its hit labels must be among the first \(L_0\) scores of
\[
                                  x+q/x;                \tag{7}
\]
if \(c<0\) they must be among the last \(L_0\) of (7). This is independent of the fiber-specific linear coefficient \(b_s'\), which is a mere common offset in (6). We use a fixed identifier tie order when values coincide.

For distinct positive keys \(x,y\), their expressions in (7) exchange order only at \(q=xy\), and their difference is
\[
          (x+q/x)-(y+q/y)=(x-y)(1-q/(xy)).
\]
Thus for a fixed key \(x\), all comparison transition values belonging to smaller keys lie below \(x^2\), and those belonging to larger keys lie above \(x^2\). For the increasing ranking, the rank can only improve as \(q\) increases to \(x^2\), and only worsen thereafter. Its first-\(L_0\) eligibility set is therefore an interval, possibly a ray, the whole line or empty. For the decreasing ranking, the rank can only worsen up to \(x^2\) and improve afterwards, so its eligibility set is a union of at most two rays/interval components. Identical keys have constant relative tie order and do not affect this conclusion. For either ranking, at every given \(q\) there are **at most \(L_0\)** eligible labels in a subgroup. We use the actual interval components with their endpoint flags; closing the components does not change their lengths or their overlap multiplicity on interiors, and any isolated endpoint has at most \(2L_0\) positive-length intervals meeting it, by considering its two adjacent sides. There are at most two components per label.

Consider an actual separated trace of size at most \(L_0\), with selected label \(x\) in the subgroup. Any missed label \(y\) in the same subgroup satisfies, from the genuine margins after division in (6),
\[
          c\,(y-x)(1-q/(xy))
                           \ge\gamma'(1/x+1/y).
\]
If \(x=y\), this is impossible, so all such identical keys in the same bin/subgroup are simultaneously hit or miss. For distinct keys the inequality implies
\[
             |q-xy|\ge \frac{\gamma'}{|c|}
                              \frac{x+y}{|x-y|}
                       \ge \frac{\gamma'}{|c|}.
                                                        \tag{8}
\]
Let \(\delta=\gamma'/|c|>0\). All comparisons of the selected label against misses therefore keep their order on the entire open interval \((q-\delta,q+\delta)\). Comparisons against the other selected labels may change, but there are at most \(L_0-1\) of those. Consequently \(x\) is eligible throughout \((q-\delta,q+\delta)\). One component of its above eligibility set contains that whole interval. Its length is at least \(2\delta\) (or unbounded).

For an actual pair of hits, one in each of the two considered classes/side subgroups, their common quadratic coefficient \(c\) gives the **same** \(\delta\). Their order parameters differ by
\[
                      |q_A-q_B|=|A_A-A_B|/|c|
                                        \le C_{k,B_0} E\delta
                                                        \tag{9}
\]
using (5) and \(\gamma'=\gamma/2\). Hence their actual eligibility interval components \(I,J\), respectively containing \(q_A,q_B\), must satisfy
\[
              \operatorname{dist}(I,J)
                       \le C'_{k,B_0} E\,
                                 \min\{|I|,|J|\}.        \tag{10}
\]
When both intervals are unbounded the right side is taken as infinite. All finite intervals involved here have positive length, by (8). The *minimum* of the two lengths in (10) is crucial; a bound with their maximum would permit quadratically many pairs of intervals at exponentially different widths and would not suffice.

### Interval counting at relative distance

For two interval lists with at most \(L_0\) interior overlaps within either list, and a fixed \(C_2\ge1\), the number of pairs of positive-length intervals satisfying
\[
                     \operatorname{dist}(I,J)
                             \le C_2\min\{|I|,|J|\}
\]
is \(O_{L_0}(C_2(n_I+n_J))\). There may be unbounded intervals. To prove the finite-length part, charge each pair to its shorter interval \(I\), length \(\ell\). Its other interval \(J\) has length at least \(\ell\), and meets the expansion of \(I\) by \(C_2\ell\) at each end. The expanded interval has length \((1+2C_2)\ell\). Intervals \(J\) wholly within it each use at least \(\ell\) length under total overlap multiplicity \(L_0\), so there are at most \(L_0(1+2C_2)\) of those. The rest must cross or touch one of its two endpoints; at each endpoint the bounded interior overlap on either side gives \(O(L_0)\). This includes an unbounded longer interval \(J\). There are at most \(2L_0\) unbounded intervals in each list, since rays extending to the same infinite end eventually overlap, so the both-unbounded pairs contribute only \(O(L_0^2)\). Isolated zero-length eligibility components never satisfy the robust requirement (8) and can be omitted. This proves the count without a bound on ratios of interval lengths or separation distances.

Apply this lemma to the two eligibility lists with \(C_2=\max(1,C' E)\). Each actual shallow pair of hits in the two nonparallel fibers must obey (10) in the corresponding sign-side and \(c\)-sign lists. There are only constantly many side combinations and the two signs of \(c\). Hence these cross-class edges have bound
\[
                            O_{k,B_0,L_0}(E(n_A+n_B)).
                                                        \tag{11}
\]
This holds jointly over arbitrary coefficients \(a,b,c,d,e_\ell\) and all actual query witness choices. The intersection coordinate \(T_*\) varies with the **fixed fiber pair**, not with a query, and may be arbitrarily large or close to a key. The proof genuinely handles nonparallel and nearly parallel lines by using their actual algebraic intersection and dividing separately on either side; it never bounds the slopes' difference numerically. Equal-key or at-intersection labels were handled separately.

## 4. Global hereditary pair count and bare mean

Let \(q=O_{k,B_0}(g E^k)\) be the number of nonempty offset-bin/fiber classes on the current arbitrary restriction. Sum the same/parallel-fiber and nonparallel-fiber bounds across the class pairs; summing \(n_A+n_B\) over all pairs costs \(O(qn)\). The resulting hereditary shallow pair count is
\[
                           O_{k,B_0,L_0}(g E^{k+1} n).   \tag{12}
\]
For vertical classes and zero-side groups the earlier constant-sized extreme/zero list argument gives no larger term. This is polynomial in the layer parameter \(E\) and linear in the population of **every restriction**.

Main's paired shallow-count packing consequence therefore yields for a layer \(j\) and an absolute trace band \([u,2u)\) a maximal representative list of size \(O((n_j/u)(gE_j)^a)\), with a fixed exponent \(a\) depending only on \(k,B_0\) and the main fixed VC/shallow constants. This is exactly the hypothesis used by the global weighted sampling and constant-size local repair in `c2_height_parallel_fibers_first_moment` and `c2_parallel_fibers_vector_mean`. The extra factor \(E\) in (12) only changes \(a\); its entire polynomial effect is absorbed by the exponential repair probability.

For clarity the budget (2) still gives total sampling weight \(O_C(N)\). For \(E_j=2^j\) choose shares \(u_j=c_0 r/\sqrt{E_j}\) with fixed \(c_0\) so their sum is less than \(r\). A query of depth at least \(r\) has one layer with at least this share. Draw \(O(R[1+\ln(2+g)])\) weighted labels globally. The expected count in any representative of a qualifying layer/dyadic band is at least a constant times \(\sqrt{E_j}[1+\ln(2+g)]\). The fixed-relative-threshold VC net failure within that representative is exponentially small in this count, so summing the polynomial representative bounds and constant repairs across all bands/layers costs only \(O(R)\). No fixed-fraction single-layer selection is assumed. This proves (3) for arbitrary slopes, including arbitrarily many actual coefficient-ratio scales.

An immediate extension replaces the affine fibers by \(Y=\lambda T^2+m_jT+\beta_j\) with one common quadratic coefficient \(\lambda\) (which may be arbitrary). Subtracting that common quadratic from \(Y\) simply changes the unrestricted \(T^2\) coefficient in (1). The proof does not cover unrelated quadratic coefficients, nor arbitrary curved fibers.

## 5. Exact physical consequence

In a bounded stereographic chart \(p=(t,y,z)\) of \(S^3\), actual normalized separated affine tests have numerator \(a+bt+c(t^2+y^2+z^2)+dy+ez\), with the offset coefficients uniformly bounded. Let each site be assigned to one of \(g\) arbitrary fixed **nonvertical** lines \(y=m_jt+\beta_j\), and put \(u_i=y_i-m_{j(i)}t_i-\beta_{j(i)}\). Assume the genuine mean residual condition
\[
            \mathbb E\big[|u_i|+|z_i|+y_i^2+z_i^2\big]
                                               =O(\gamma).
\]
The exact numerator is
\[
       a+bt+c t^2+d(m_{j(i)}t+\beta_{j(i)})
                          +d u_i+e z_i+c(y_i^2+z_i^2).
\]
Treat \((u_i,z_i,y_i^2+z_i^2)\) as the three vector offsets. The result above proves the same linear-for-fixed-fibers strong-net bound for these **actual** physical spherical separated traces. There is no uniform smallness assumption on the omitted quadratic term because it is not omitted at all. This strengthens the preceding average-parallel-band physical corollary to arbitrary line slopes. Likewise the exact common-quadratic variant \(m_j t+\beta_j+\lambda t^2\) is allowed when the common leading term is subtracted in the residual definition. A vertical geometric fiber needs its corresponding retained-coordinate residual formulation; the abstract theorem already handles exact vertical fibers, while we have only asserted the displayed physical residual formula for nonvertical graphs.

This is a substantial restricted answer, not a universal ten-equation first-order theorem: it has not been shown that every ten-equation mean-residual sample has a bounded collection of such actual fiber descriptions. The unrestricted seven-equation endpoint also remains open.

## 6. Exact nonparallel and interval-distance controls

The companion `replay.js` independently enumerates feasible literal separated affine score masks via exact active inequalities on four 13-label stocks whose retained fibers have different slopes \((-2,1)\) or \((1,-3,0)\); some share an actual intersection key and the tests allow signed keys on both sides. It includes forty stock restrictions. Each restriction selects its actual independent score-column basis, including rank-deficient cases, and uses the exact active-vertex criterion with \(e=\pm1\). This suffices to generate all feasible masks for these finite scalar-height stocks; if \(e=0\) or \(|e|<1\), scaling the appropriately strict witness increases or preserves its allowed margin as in the previous scalar control.

For each actual shallow nonparallel pair, the script computes the rational fiber intersection, the exact bin-replaced constant, \(q=(A+e w_{\rm bin})/c\), and \(\delta=\gamma/(2|c|)\), treats the selected sign side and tests its common \(x+q/x\) eligibility components. It checks directly the strict missed-label crossing gaps (8), the whole interior neighborhood of radius \(\delta\) inside the selected component, the common parameter difference bound, and the final distance/minimum-length condition (10). Zero-key, zero-curvature, parallel and both positive/negative-curvature branches are exercised. There are 222,416 exact active-score candidate vertices, 889,616 active constraints, 7,926 robust trace masks, 2,195 shallow masks and 1,198 distinct shallow-pair edges over these restrictions. There are 2,664 actual nonparallel shallow-pair appearances, including 458 zero-key cases, four zero-curvature cases, 1,422 positive-curvature and 780 negative-curvature cases. The new mechanism is checked by 4,404 whole eligibility-neighborhood containments, 1,364 literal crossing-margin comparisons, 2,202 bin-parameter difference bounds and 2,202 interval-distance conditions.

Three independent 180-label positive-key banks (ordinary spacing, exponential spacing, and extremely narrow exponential perturbations of a common coordinate) give explicit interval-component candidates and check the shorter-interval count. They generate 5,093, 1,412 and 1,736 relative-distance candidates respectively, not a quadratic explosion from long intervals overlapping a common range across all scales. These are interval-geometry stress controls, not estimates of the asymptotic theorem.

Finally 383 independently recovered actual affine-score witnesses are substituted in the literal rational spherical chart \(t=s^2T,y=s^4Y,z=s^5W\), \(s=2^{-32}\), which preserves the distinct affine slopes after rescaling. There are 3,955 exact actual sphere-numerator signs and separated margins, with all bounded-normal checks passed. This is an independent physical control of the nonparallel geometry, rather than a solely abstract range graph test. The analytic interval count and weighted net proof establish the general finite-fiber result.
