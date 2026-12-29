# A4/A5 — Exact LP-integrality threshold for the fully directed shared true relative Euclidean-margin model

This resolves the universal unit-cost LP-integrality threshold in the **fully directed** shared single-source model with a true relative Euclidean distance margin. The previous symmetric-only threshold is in fact the exact threshold even when radii may vary arbitrarily and one-way relationships are permitted. The new ingredient is a geometric bridge between downward nontransitive chains, near-equal-radius mutual components, and complete directed relations between those components.

All steps below are proofs for actual Euclidean stations, including dimension, radius, and strict-margin quantifiers. The directed result is not obtained by presuming the directed graph is symmetric.

## 1. The theorem and precise model

Let the original source be the origin, with a finite nonempty inventory of distinct nonzero stations \(p_i\), all simultaneously available candidates and targets at unit cost. A directed service comparison at true relative Euclidean margin \(\varepsilon\in(0,1)\) means
\[
          \|p_i-p_j\|\le(1-\varepsilon)\|p_j\|.
\]
Its negative alternative is
\[
          \|p_i-p_j\|\ge(1+\varepsilon)\|p_j\|.
\tag{1}
\]
Every ordered comparison must obey one of these two alternatives. In particular every label serves itself. Service may be symmetric or one-way. No prescribed bound on the radius spread, dimension, or support is assumed.

In the unit-sphere inversion \(x_i=p_i/\|p_i\|^2=r_i v_i\), \(r_i>0,\|v_i\|=1\), the exact inversion distance identity gives
\[
             \frac{\|p_i-p_j\|}{\|p_j\|}
                        =\frac{\|x_i-x_j\|}{r_i}.
\]
Thus the true relative Euclidean margin (1) is equivalently
\[
 d_{ij}:=\|x_i-x_j\|\le(1-\varepsilon)r_i
       \quad\hbox{or}\quad d_{ij}\ge(1+\varepsilon)r_i.
\tag{2}
\]
No conversion to the distinct normalized angular-margin promise is made.

Set
\[
     \boxed{\varepsilon_8=2\sqrt2-1-2\sqrt{\,2-\sqrt2\,}}
                \simeq .297693395285831.
\tag{3}
\]

**Theorem.** The following universal statement holds exactly when \(\varepsilon>\varepsilon_8\): every finite directed shared single-source Euclidean inventory satisfying (1), in any dimension at unit costs, has equal integral and fractional covering prices.

It is false for every \(0<\varepsilon\le\varepsilon_8\), including equality, already on a symmetric equal-radius three-dimensional eight-cycle with gap \(9/8\).

For the favorable side the proof constructs an original-label integral cover and a feasible LP dual of the same integral value, not merely a condition on an unspecified relaxation solution. The threshold is thus exact for the genuine LP-integrality property, not just for a numerical example, the earlier radial-greedy strategy, or the symmetric special case. The unrestricted A4 problem has no such fixed relative margin assumption and is not claimed solved by this theorem.

## 2. Radial facts and the crucial downward-chain lemma

Write throughout
\[
      a=1-\varepsilon,\qquad b=1+\varepsilon,\qquad
      \alpha=1-a^2=2\varepsilon-\varepsilon^2,\qquad
      M=1+a=2-\varepsilon,\qquad R_1=b/a.
\tag{4}
\]

The following elementary facts hold in every valid inventory:

1. Any positive service \(i\to j\) implies \(r_j\le M r_i\), by \(r_j\le r_i+d_{ij}\le(1+a)r_i\).
2. Service from a smaller to a larger radius implies mutual service, since \(d_{ij}\le a r_i\le a r_j\). Therefore every one-way service is from strictly larger to smaller radius. If \(i\to j\) is one-way, combining \(d_{ij}\le a r_i\) with the reverse negative threshold \(d_{ij}\ge b r_j\) gives
   \[
                    r_i/r_j\ge R_1.
   \tag{5}
   \]
   In particular, a pair of radius ratio strictly below \(R_1\) is either mutual or neither.
3. A mutual-serving pair has radius ratio at most \(M\), by applying fact 1 from its smaller endpoint.
4. The whole valid inventory has radius ratio at most \(1/\varepsilon\). Indeed if \(r_j<\varepsilon r_i\), the triangle inequalities give \(a r_i<r_i-r_j\le d_{ij}\le r_i+r_j<b r_i\); this lies strictly between the two required alternatives of (2), impossible.

### 2.1 Exact chain-distance bound without assuming the middle station is smaller

Suppose \(i\to j\to k\), and normalize \(r_i=1\). Let \(r_j=t>0\) and \(r_k=s>0\). We will only require \(s\le1\); importantly \(t\) is **not** assumed \(\le1\). Squaring the two positive relative-distance constraints gives angular bounds between the unit directions
\[
 \theta(t),\qquad\theta(s/t),\qquad
 \theta(q)=\arccos\frac{q+\alpha/q}{2}.
\]
Their arguments belong to the admissible cosine interval by actual service. Both angles are less than \(\pi/2\). The function of log-radius
\[
   z\longmapsto\theta(e^z)=
     \arccos\!\left(\sqrt\alpha \cosh(z-\tfrac12\ln\alpha)\right)
\]
is strictly concave on its admissible interval, because the inner function is strictly convex and positive, while arccos is decreasing and concave on \((0,1]\). The interval where that inner value is at most 1 is convex. By Jensen and the angular triangle inequality, the endpoint angle is at most \(2\theta(\sqrt s)\). The cosine double-angle identity then gives
\[
 \boxed{\quad d_{ik}^2\le
       1-\alpha^2+2s(1-\alpha).\quad}
\tag{6}
\]
The radial factors appearing in this formula are original inverted radii normalized by \(r_i\). In particular the equality of the two ratios is a proved concavity consequence, not an imposed relation on the intermediate point.

If \(i\not\to k\) and \(s\le1\), (2) and (6) imply
\[
       b^2\le1-\alpha^2+2s(1-\alpha)
       \quad\Longrightarrow\quad
       s\ge s_{\min}(\varepsilon):=
           \frac{b^2-1+\alpha^2}{2(1-\alpha)} .
\tag{7}
\]

Call such a chain \(i\to j\to k,\ i\not\to k,\ r_i\ge r_k\) a **downward nontransitive chain**. The word downward refers only to its endpoints, not an assumption on each edge.

### 2.2 It suffices to prove the transition on a narrow interval

Let \(\varepsilon_*\) be the unique root in \((0,1)\) of
\[
                  a^2(4-a^2)=b^2,
       \qquad .3043792304<\varepsilon_*<.3043792305.
\tag{8}
\]
For \(\varepsilon>\varepsilon_*\), taking \(s\le1\) in (6) gives \(d_{ik}^2\le a^2(4-a^2)<b^2\), so there are no downward nontransitive chains. A direct proof of integral price in this region is given in section 8.

For the main argument it suffices to treat
\[
                     \varepsilon_8<\varepsilon\le\varepsilon_*.
\tag{9}
\]
Use the exact rational reference values \(e_0=.29769\), \(e_1=.30438\), so \(e_0<\varepsilon_8\) and \(\varepsilon_*<e_1\). The root brackets and defining identities are independently checked. In this parameter interval the following uniform exact inequalities hold:
\[
 \begin{gathered}
 s_{\min}>.953,\qquad R_1>1.847,\qquad M<1.703,\qquad M/R_1<.922,\\
 q_0=1.07,\qquad q_0^9<1.847<R_1,\qquad
       \frac{q_0+\alpha/q_0}{2}>.771.
 \tag{10}
 \end{gathered}
\]
For reproducibility, \(s_{\min}\) increases in \(\varepsilon\) since its positive numerator increases and positive denominator decreases. \(R_1\) increases, \(M\) and \(M/R_1\) decrease, and \(\alpha\) increases. At the rational \(e_0\) the exact values for \(R_1,M,s_{\min}\) are
\[
 \frac{129769}{70231},\quad
 \frac{170231}{100000},\quad
 \frac{94080570657636876321}{98647867220000000000}.
\]
The exact power \(q_0^9=1838459212420154507/10^{18}\). Substitution proves every strict inequality in (10). A separate useful consequence, with proof by substitution and monotonicity, is \(R_1^2>1/\varepsilon\) already at \(e_0\) and thereafter. Thus by fact 4 no valid bank in this interval can have two consecutive one-way edges; the more general propagation proof below does not need this extra simplification.

### 2.3 Every downward nontransitive chain uses two mutual edges of near-equal radii

Consider a downward nontransitive chain \(i\to j\to k,\ i\not\to k\). If its first edge is one-way, facts 1-2 imply
\[
          r_k/r_i=(r_k/r_j)(r_j/r_i)\le M/R_1<.922.
\]
If instead its second edge is one-way, the same bound follows from \(r_j/r_i\le M\) and \(r_k/r_j\le1/R_1\). This argument also applies when the intermediate radius is greater than the first radius. Either case contradicts (7), (10). Therefore **both edges are mutual**. As the endpoint direction from larger to smaller radius is absent, service in the reverse direction is also absent by fact 2: the endpoints are neither.

For the following angle estimate define
\[
 u=\tfrac12+\varepsilon-\tfrac12\varepsilon^2,\qquad
 l=\tfrac12-\varepsilon-\tfrac12\varepsilon^2.
\tag{11}
\]
Every mutual edge has direction dot at least \(u\), since for ratio \(q\ge1\) it requires at least \(U(q)=(q+\alpha/q)/2\), increasing on this range. Every neither pair has direction dot at most \(l\), since the smaller allowable negative threshold is \([1/q-(2\varepsilon+\varepsilon^2)q]/2\), decreasing on \(q\ge1\).

Let \(A=\arccos u\), \(B=\arccos l\). For the mutual path with neither endpoints, each of the two edge angles is at most \(A\), and their sum is at least \(B\). Thus each edge angle is at least \(B-A\), so each edge dot is at most
\[
            t_{\rm cap}=\cos(B-A)
                =lu+\sqrt{(1-l^2)(1-u^2)}<.771 .
\tag{12}
\]
The last bound in (12) follows from the uniform rational angle constants verified in section 4. Since \(U(q_0)>.771\) by (10) and \(U\) increases on \(q\ge1\), **both mutual edge ratios are strictly less than \(q_0=1.07\)**.

We will repeatedly use this proved property:

> **(D)** Every downward nontransitive chain consists of two mutual service edges of ratios less than \(q_0\), with neither service between its endpoints.

## 3. Exact dominance reduction: wide mutual edges and mutual true twins

Let \(H\) be the undirected graph of **mutual** service (include each label in its own closed mutual neighborhood). It is not assumed to be the whole directed service graph. We prove two dominance rules, always keeping the larger-radius label (either if tied).

Suppose \(i,j\) serve each other and \(r_i\ge r_j\). Call them a *wide mutual pair* if \(r_i/r_j\ge q_0\). Alternatively call them mutual true twins if their closed neighborhoods in \(H\) are identical. Either property is sufficient to delete \(j\) as a candidate and a target without changing either price.

### 3.1 Candidate column dominance in both cases

We must show that every target \(k\) served by \(j\) is also served by \(i\). Suppose instead \(j\to k,\ i\not\to k\).

- If \(r_i\ge r_k\), the chain \(i\to j\to k\) is downward nontransitive. Property (D) says its \(i,j\) ratio is less than \(q_0\), impossible for a wide pair. It also says \(j,k\) are mutual and \(i,k\) are neither, impossible if \(i,j\) are true twins in \(H\).
- If \(r_k>r_i\ge r_j\), service \(j\to k\) from smaller to larger is mutual, so \(k\to j\). Its ratio satisfies \(r_k/r_j\le M\). Because \(r_k/r_i\le M<R_1\), the pair \(i,k\) cannot be one-way; therefore \(i\not\to k\) implies neither between \(i,k\). Now \(k\to j\to i\) is downward nontransitive. Property (D) again contradicts a wide \(i,j\) pair, and the distinction between \(j,k\) mutual and \(i,k\) neither contradicts mutual true twins.

This proves \(i\)'s candidate column contains \(j\)'s.

### 3.2 Target-row implication in both cases

We must also show that every candidate \(k\) serving target \(i\) serves target \(j\). Suppose \(k\to i,\ k\not\to j\).

- If \(r_k\ge r_j\), \(k\to i\to j\) is downward nontransitive. Property (D) contradicts a wide \(i,j\) ratio, or distinguishes the mutual neighbors \(k,i\) from the neither pair \(k,j\), contradicting mutual true twins.
- If \(r_k<r_j\le r_i\), service \(k\to i\) from smaller to larger is mutual. In particular \(r_i/r_k\le M\) and thus \(r_j/r_k\le M<R_1\). Consequently \(k\not\to j\) means neither between \(k,j\). The reversed chain \(j\to i\to k,\ j\not\to k\) is downward nontransitive and property (D) again contradicts the wide pair or the twin distinction.

This proves row \(j\) is implied by row \(i\). All possible radius orders, including ties, are covered. A contradiction with \(k=i\) or \(k=j\) would already be excluded by mutual service and self service, so the chain uses distinct labels whenever nontransitive.

### 3.3 Reduction and lifting

Move any selected \(j\) or fractional weight of \(j\) to its column dominator \(i\), merging duplicates or capping weights at 1 if needed; this does not increase cost. Target \(j\) is redundant because covering \(i\) covers \(j\). Conversely any feasible cover of the reduced bank covers \(i\), hence also \(j\) using the surviving candidates. Thus the deletion preserves both optimum prices.

Iterate either rule, recalculating \(H\) after each deletion, until no wide mutual pair and no mutual true twins remain. The geometric margin promise is inherited by every subbank. The dominance implications need only hold on the current subbank; no assumption about deleted target rows or candidate columns is needed. To lift a final primal/dual certificate, restore labels in reverse deletion order. At each restoration assign zero primal weight to the deleted candidate and zero dual weight to the deleted target; its target row is implied by its dominator's row and its candidate dual load is no larger than the current dominating column's dual load. Thus both certificates remain feasible at each restoration, unchanged in objective. This explicitly handles dominance chains whose dominators were themselves later removed.

In the reduced bank, \(H\) has no true twins and every mutual edge has radius ratio strictly less than \(q_0\).

## 4. The reduced mutual-service components are paths or nine-cycles

Although the full directed relation need not yet be symmetric, the local neighborhood of every mutual two-edge path is now symmetric wherever this proof needs it. Indeed any pair linked by at most two mutual edges has radius ratio less than \(q_0^2<R_1\), so if it is not mutual it is neither, by fact 2.

For distinct adjacent vertices in \(H\), absence of mutual true twins supplies a distinguishing mutual neighbor: a label mutual with one endpoint but not the other. That third label and the opposite endpoint are linked by a two-hop path, so their nonmutual relation is neither. The angular triangle inequality as in section 2 then bounds the dot on **every** reduced mutual edge above by \(t_{\rm cap}\) in (12). This does not presume directed true twins.

For an induced length-two path \(x-v-y\) in \(H\), the endpoints are neither by the same two-hop observation. Define \(E=x+y-2uv\) and use (11). In all of (9) the following rational bounds hold:
\[
 \begin{gathered}
 .7533<u<.7581,\qquad .1492<l<.1581,\qquad
 t_{\rm cap}<.771,\qquad \|E\|<.216,\qquad
 \sqrt{1-u^2}<.659.
 \tag{13}
 \end{gathered}
\]
Indeed \(u\) increases, \(l\) decreases, and substitution at \(e_0,e_1\) gives their displayed bounds. Verify (12)-(13) by
\[
 .7581(.1581)+\sqrt{(1-.1492^2)(1-.7533^2)}<.771,
 \quad
 \|E\|^2\le2+2l-4u^2<.216^2,
 \quad 1-.7533^2<.659^2.
\]
All are exact rational comparisons after squaring positive sides. Furthermore \(v^\top E=v^\top x+v^\top y-2u\ge0\). For any neighbor \(z\) of \(v\), \(v^\top z\ge u>0\). Orthogonally decomposing about \(v\) gives
\[
                    E^\top z\ge-\|E\|\sqrt{1-u^2}>-.143
\tag{14}
\]
since \(.216(.659)<.143\). This tangent error estimate, rather than a crude absolute error, is essential near the critical margin.

Suppose \(z\ne x,y\) is a third mutual neighbor of \(v\). Every \(z\)--\(x\) and \(z\)--\(y\) relationship is again either mutual or neither because of the two-hop path through \(v\).

- If both mutual, \(x^\top z+y^\top z\ge2u\), but the identity for \(E\) makes their sum at most \(2u t_{\rm cap}+\|E\|<2u\). The strict inequality follows from \(2(.7533)(1-.771)>.216\).
- If just \(x,z\) are mutual, their dot is at most \(t_{\rm cap}\). Hence \(y^\top z=2u v^\top z-x^\top z+E^\top z>2u^2-t_{\rm cap}-.143>l\), contrary to neither. The rational comparison is \(2(.7533)^2-.771-.143>.1581\). Interchange \(x,y\) for the other one-edge case.
- If both neither, the sum is at most \(2l\), while the identity gives greater than \(2u^2-.143>2l\).

Thus every vertex of \(H\) in the middle of an induced path of length two has degree at most two. If a vertex has degree at least three its neighborhood must be a clique. An extension outside its closed neighborhood would force the connecting neighbor to have degree at least three and be the middle of an induced length-two path, contradiction. That component would then be a clique, whose labels are all mutual true twins, eliminated in section 3. Therefore all remaining components of \(H\) are paths (including a singleton) or cycles of length at least four.

### 4.1 Cycle restriction in the mutual graph, including potentially asymmetric distant pairs

Let such a mutual cycle have length \(m\ge4\) and actual cyclic unit directions \(v_j\). As in the symmetric result, on the direct sum of \(m\) copies of the ambient space use orthogonal cyclic shift \(S\) and self-adjoint \(P=(S+S^{-1})/2\). The spectral law of \(P\) on \((v_0,\ldots,v_{m-1})/\sqrt m\) is a probability law of \(T\in\{\cos(2\pi j/m)\}\), and
\[
       \mathbb E\,T_k^{\rm Ch}(T)
          =m^{-1}\sum_j v_j^\top v_{j+k}
\tag{15}
\]
by the Chebyshev recurrence. In particular \(\mathbb ET\ge u\). We do **not** assume that every nonadjacent pair of a long cycle is a neither pair. We only use offsets 2, 8 and 9 when they are nonadjacent. Such pairs have a mutual path of length at most nine, so their radius ratios are strictly less than \(q_0^9<R_1\) by (10). Since nonadjacent in \(H\), they therefore are neither in the actual directed relation. Their corresponding correlations in (15) are at most \(l\). This is the finite-hops radial bridge allowing the full spectral certificate in the asymmetric model.

For \(4\le m\le8\), let \(c=\cos(2\pi/m)\le c_8=\sqrt2/2\). Every spectral value is either 1 or at most \(c\), so \(T^2\ge(1+c)T-c\). Using the genuine neither correlation at offset two gives
\[
        l\ge2(1+c)u-2c-1
             \ge2(1+c_8)u-2c_8-1.
\]
Equivalently \(u\le c_8+(1-c_8)l\), i.e. \(4\varepsilon/(1+\varepsilon)^2\le c_8\). The last function increases on \((0,1)\) and its crossing is exactly (3), so this is impossible on (9).

For \(m=10\), the two consecutive spectrum values \(c_1=(\sqrt5+1)/4,\ c_2=(\sqrt5-1)/4\) have no spectrum between them, yielding \(T^2\ge(c_1+c_2)T-c_1c_2\). Offset two would then be at least \(\sqrt5 u-3/2>2.236(.7533)-1.5>.1581>l\), contradiction.

For \(m\ge11\), offsets 2, 8 and 9 are all nonadjacent and therefore all genuine neither correlations by the nine-hop observation. Use the exact polynomial
\[
       P_9(t)=.69465-t+.35757T_2^{\rm Ch}(t)
                   +.01365T_8^{\rm Ch}(t)+.00016T_9^{\rm Ch}(t)>0
       \quad(-1\le t\le1).
\tag{16}
\]
Here is a full rational Bernstein certificate (minimum of the ten degree-nine coefficients on each interval):
 
| interval | minimum coefficient |
|---|---:|
| \([-1,0]\) | \(35073/100000\) |
| \([0,1/2]\) | \(111/12500\) |
| \([1/2,5/8]\) | \(2527333/117964800000\) |
| \([5/8,3/4]\) | \(961161/13107200000\) |
| \([3/4,13/16]\) | \(1355457231/3355443200000\) |
| \([13/16,27/32]\) | \(80565159299/1546188226560000\) |
| \([27/32,7/8]\) | \(3570008391/53687091200000\) |
| \([7/8,1]\) | \(14572017/13107200000\) |

All are positive and the intervals cover exactly the spectral interval. To check the table directly, substitute \(t=a+(b-a)y\) on each interval and expand using \(T_2=2t^2-1\), \(T_8=128t^8-256t^6+160t^4-32t^2+1\), \(T_9=256t^9-576t^7+432t^5-120t^3+9t\). With resulting power coefficients \(q_j\), the \(i\)-th Bernstein coefficient is \(\sum_{j\le i}q_j\binom ij/\binom9j\). This is evaluated in the independent replay. Nonnegative Bernstein basis functions summing to one prove (16).

Taking expectation in (16) and using the established three genuine neither offsets yields
\[
     0<\mathbb EP_9(T)\le .69465-u+.37138 l .
\]
At the rational lower reference \(\varepsilon=e_0=.29769\), direct rational substitution in (11) gives
\[
                  u-[.69465+.37138l]=52168670409/10^{15}>0.
\]
It only increases with \(\varepsilon\). This is a contradiction, proving that no such long mutual cycle exists.

Consequently every reduced mutual component is a path or nine-cycle. We have not yet claimed all pairs inside a long mutual path are symmetric; the next section establishes that separately by propagation rather than an assumed diameter bound.

## 5. One-way edges are impossible within a mutual component

Assume for contradiction that \(i\to j\) is one-way while \(i,j\) belong to the same connected component of \(H\). By (5), \(r_i/r_j\ge R_1\). Choose a shortest mutual-edge path in \(H\) from \(j\) to \(i\), say
\[
          j=z_0,z_1,\ldots,z_L=i .
\]
It has \(L\ge3\); otherwise the ratio bound of at most \(q_0^2\) would already contradict \(R_1\).

Suppose \(i\to z_k\) has propagated as one-way, and \(z_{k+1}\) is the next label along this path. The radius inequality is strict:
\[
        r_{z_{k+1}}/r_{z_k}<q_0<R_1\le r_i/r_{z_k},
        \qquad r_{z_{k+1}}<r_i .
\]
Thus the chain \(i\to z_k\to z_{k+1}\) has downward endpoints. It cannot be nontransitive because its first edge is one-way, while property (D) would require both edges mutual. Therefore \(i\to z_{k+1}\).

If \(k+1\le L-2\), \(i,z_{k+1}\) are not adjacent in the mutual graph: such adjacency would give a shorter path from \(j\) to \(i\), contrary to its shortest choice. Hence the propagated service is still one-way. Induct up to \(z_{L-2}\), a station at mutual path distance two from \(i\). Its ratio to \(i\) is now strictly less than \(q_0^2<R_1\), impossible for the propagated one-way service. This proves the entire service table within any mutual component is symmetric; the argument works for a path of arbitrary length rather than imposing a geometric diameter bound on it.

## 6. Intercomponent service is complete, downward and transitive

Let \(C,D\) be two different mutual components with some service \(i\to j\), \(i\in C,j\in D\). It must be one-way, hence \(r_i/r_j\ge R_1\).

First propagate along any mutual edge \(k--i\) in \(C\). Since \(r_k/r_i>1/q_0\) and \(R_1>q_0\), it follows that \(r_k>r_j\). The chain \(k\to i\to j\) has downward endpoints and a one-way edge, so property (D) makes nontransitivity impossible. Hence \(k\to j\); it cannot be mutual because \(C,D\) are distinct. Induction along mutual paths shows every label of \(C\) serves \(j\) one-way.

Next for any source label \(i'\in C\) now serving \(j\), propagate along any mutual edge \(j--k\) in \(D\). We have \(r_k<q_0 r_j<R_1 r_j\le r_{i'}\), so \(i'\to j\to k\) is downward and has a one-way edge. Again property (D) forces \(i'\to k\), still one-way between different components. Induction proves:

> Any service from one mutual component to another is in fact complete service from every label of the first to every label of the second, and every such radial ratio is at least \(R_1>1\).

Consequently component service defines a finite acyclic directed relation: along every component edge all source radii are strictly greater than all destination radii, prohibiting a cycle. It is transitive as well. If there are edges \(C\to D\to F\), choose one label in each component; the giving two service edges have strictly decreasing radii and are one-way, so the downward-chain lemma forces \(C\to F\), and completeness follows as above. The three components cannot coincide by strict radius descent. In the specific interval (9), the optional bound \(R_1^2>1/\varepsilon\) from section 2 in fact prohibits such a two-edge one-way path (and thus prohibits any nontrivial three-component directed chain). We recorded the transitivity argument independently so the following pricing does not rely on a graph of accidental depth one.

These propagation conclusions are about original actual labels in the reduced bank, not merely an abstract component adjacency.

## 7. From components to exact primal and dual prices

A source component of this directed acyclic component relation has no incoming edge. Its target rows are therefore served only by candidate labels of that same component. By sections 4-5, its internal service is the symmetric closed-neighborhood relation of a path or a nine-cycle; a singleton is a path of one vertex.

For a path with \(m\) vertices, choose the middle vertex in each successive block of three (or the sole vertex in a last singleton block), a cover of size \(\lceil m/3\rceil\). Unit dual weights on vertices \(1,4,7,\ldots\) are feasible since each candidate serves at most one of those targets. In a nine-cycle choose vertices \(1,4,7\) for primal and dual, their three closed neighborhoods being disjoint and covering the cycle. Thus every source component has an integral cover and equally valued feasible integral internal LP dual.

Select such an internal cover in **each source component**, and no candidate in any other component. Every non-source component is reachable from some source in a finite acyclic graph. By transitivity it has a direct complete service edge from that source, so any selected source candidate in that component covers every label of the non-source component. This produces a global feasible integral primal cover, of cost the sum of the source component domination prices.

Put the internal unit dual entries on source component targets, zero on all other targets. Every candidate in a non-source component has zero load from this dual: if it served any source target, that source would have an incoming component edge. A candidate within one source component cannot serve a target in a different source component for the same reason; its dual load is exactly its own internal feasible load and at most 1. Thus the global dual is feasible at the same objective as the actual integral cover. There are no omitted residual rows or candidate possibilities: all non-source rows are covered by the explicit complete relations, and all their candidate columns have been checked against the source-only dual.

By weak duality these are the optimum integer and LP price on the reduced bank. Restore removed labels by the reverse-order dominance lifting in section 3, with zero entries for removed primal candidates and dual targets, preserving feasibility and objective on the original bank. This completes the favorable proof in (9).

## 8. Higher margin interval and complete favorable direction

For \(\varepsilon>\varepsilon_*\), if \(P\) is a largest-radius station in a current shared inventory, every candidate \(B\) that serves \(P\) is also served by \(P\) because \(r_B\le r_P\). By (6), a chain \(P\to B\to S\) cannot be nontransitive: \(r_S\le r_P\), and the far distance is bounded strictly below the negative threshold by (8). Thus \(P\)'s column contains every currently served candidate \(B\)'s column on this inventory.

Select such a largest remaining \(P\), remove all labels served by it, and repeat. This produces an integral cover. The unit dual on all selected labels is feasible: if a candidate \(B\) is first removed by \(P\), it cannot serve an earlier selected \(Q\), because \(r_Q\ge r_B\) and then \(Q\) would serve it back and already have removed it. It cannot serve a later selected target, because all its current targets are also served by \(P\). It serves at most the single chosen target of its own deletion round. All dual column loads are at most 1, certifying the same price as the primal. Therefore all \(\varepsilon>\varepsilon_*\) are included. Together sections 2-7 prove equality for every \(\varepsilon>\varepsilon_8\), including exactly \(\varepsilon_*\).

## 9. Exact lower obstruction, including the critical boundary

Let \(\varepsilon=\varepsilon_8\). Take eight equal-radius unit directions of an ordinary three-dimensional sphere, with common latitude \(z\) satisfying \(z^2=l(\varepsilon_8)>0\) and regular \(45\)-degree separated azimuths. These are true original stations too if the common radius is one.

The root (3) is precisely the solution of
\[
                    u(\varepsilon_8)
                       = c_8+(1-c_8)l(\varepsilon_8),\quad
                 c_8=\sqrt2/2.
\]
Hence consecutive direction dots are \(u\), second-neighbor dots are \(l\), and all farther nonneighbor dots are at most \(l\). Their actual relative distances satisfy (2) at exactly the required margin, and their symmetric service graph is the eight-cycle. This algebraic real geometry is valid including every equality in (2).

The eight-cycle needs 3 integral covering candidates, since every one covers three labels and two cannot cover eight; three suffice. Uniform \(1/3\) primal weights and uniform \(1/3\) dual weights give optimum \(8/3\) by equal objectives. Its gap is \(9/8\), so universal integrality fails at \(\varepsilon_8\). The same actual bank is valid at every lower positive margin, proving the entire unfavorable side. In particular no rational representation assumption is involved in the exact equality lower bound. A strict rational lower approximation at margin .29769 is included in the independent replay.

Thus **the exact universal LP-integrality threshold for the fully directed shared model is the same as for the symmetric model**: strictly greater than \(\varepsilon_8\) is necessary and sufficient.

## 10. Independent exact replay and true multi-radius examples

The standalone companion BigInt replay recomputes the rational brackets, radial constants (10), angle inequalities (13)-(14), long-cycle polynomial certificate and expectation inequality, and the exact lower symmetric geometry control. It independently tests the structural directed proof, not merely the equal-radius special case.

There are 904 actual rational directed shared inventories of true relative margin .2977, containing:
- a literal three-point collinear inventory of inverted radii \((1,3/5,9/25)\) with initial mutual path and a **one-way service between its two endpoints**, so the initial mutual component is not internally symmetric; the exact wide-pair dominance reduction removes its middle label, and the final two mutual components have complete downward one-way service. This is a genuine reason for the reduction, not a purely formal case;
- two opposite radial families with radii \(1,3/5,6001/10000,9/25\), actual distinct rational direction perturbations, and all induced stocks. They contain wide mutual pairs, near-radius mutual true twins, and one-way service;
- a true physical path with independently varying maximal-near radii and close distinct cloned unit directions, all induced stocks, and a literal four-dimensional physical nine-cycle with unequal radii and all its induced stocks.

The directed replay checks 18,219 actual ordered relative-margin comparisons and their original target-relative squared-distance identities; 133 actual one-way radius checks; 681 literal downward nontransitive chains including both mutual-edge ratio tests; 6,532 literal current-bank row/column dominance checks; 360 wide deletions and 420 mutual-twin deletions; 133 intercomponent arc pair checks; and original lifted primal/dual certificates and exhaustive integer subset-cover optima in all 904 banks. It explicitly checks every component's internal symmetry, its path/nine-cycle type, complete service of every intercomponent pair, and the absence of cycles through the strict radius edges. The observed absence of two-step intercomponent arcs is consistent with the separately proved \(R_1^2>1/\varepsilon\) and global radius cap; the propagation and transitivity proofs above do not infer them merely from finite replay.

The companion also independently replays the symmetric leaf-polynomial and primal/dual controls on 650 further actual banks, as well as the near-boundary rational eight-cycle lower obstruction. The finite controls corroborate the geometric/structural lemmas and actual price certificates; the preceding proof establishes universal validity for arbitrary real geometry and dimension.

This completes the exact normalized original **relative Euclidean** margin threshold in the shared unit-cost single-source model. The distinct normalized angular margin directed threshold previously bracketed between \(1/3\) and approximately .40407148 is not resolved by this result. Independent candidate/target inventories, arbitrary costs, absolute additive length clearances, and the unrestricted general A4 gap are not claimed here.
