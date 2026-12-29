# A4/A5 — Exact LP-integrality threshold in the symmetric true relative Euclidean-margin model

This closes the symmetric version of the physical relative-margin problem exactly. The largest-radius argument for *arbitrary directed* relative-margin inventories gave integral LP price at and above \(\varepsilon_*\simeq.30437923\). Symmetry permits a substantially sharper geometric classification, and the remaining lower-bound gap can be closed all the way to the exact regular-eight-cycle obstruction.

## 1. Exact theorem

Use the shared original single-source navigation inventory \(p_i\ne0\), with all stations both candidates and targets, unit costs, and source at the origin. Every ordered comparison obeys the true relative Euclidean margin
\[
 \|p_i-p_j\|\le(1-\varepsilon)\|p_j\|
 \quad\hbox{or}\quad
 \|p_i-p_j\|\ge(1+\varepsilon)\|p_j\|,\qquad 0<\varepsilon<1,
\tag{1}
\]
corresponding to service or nonservice. Assume service is symmetric: for each pair of distinct labels, either both directions serve or neither serves. The assumption is automatic at equal inverted radii; unequal radii are also allowed if the actual service relation is symmetric.

Define
\[
    \boxed{\varepsilon_8=2\sqrt2-1-2\sqrt{\,2-\sqrt2\,}}
       \simeq .297693395285831.
\tag{2}
\]
Then the universal claim that every such symmetric shared-site instance has equal fractional and integral unit-cost covering prices is true **if and only if \(\varepsilon>\varepsilon_8\)**. It is false at equality and at every smaller positive margin, already for a true equal-radius three-dimensional eight-cycle of LP gap \(9/8\).

The favorable direction holds in arbitrary Euclidean dimension, not just for a spatial shell or a planar configuration. In fact on the favorable side the quotient by identical closed service neighborhoods has only path components and nine-cycles (a clique component collapses to a singleton). The proof gives explicit integral primal and equally valued integral LP dual solutions.

This exact threshold concerns the symmetric physical relative-margin model only. It does not identify the threshold of the general **directed** physical relative-margin model, which remains bracketed by the same lower obstruction and the separate upper \(\varepsilon_*\simeq.30437923\).

## 2. Inversion and the symmetric direction constraints

Write \(x_i=p_i/\|p_i\|^2=r_i v_i\), \(r_i>0,\|v_i\|=1\). The inversion identity is
\[
       \frac{\|p_i-p_j\|}{\|p_j\|}=\frac{\|x_i-x_j\|}{r_i}.
\]
Thus the exact physical condition (1) uses relative lengths in the inverted space, \(d(x_i,x_j)\le(1-\varepsilon)r_i\) or \(d(x_i,x_j)\ge(1+\varepsilon)r_i\). Put
\[
     u=\tfrac12+\varepsilon-\tfrac12\varepsilon^2,\qquad
     l=\tfrac12-\varepsilon-\tfrac12\varepsilon^2 .
\tag{3}
\]
For pair radius ratio \(q\ge1\), both service directions require dot at least
\[
 \frac{q+(2\varepsilon-\varepsilon^2)/q}{2}\ge u,
\]
because the expression increases on \(q\ge1\). Both nonservice directions require dot at most
\[
 \frac{1/q-(2\varepsilon+\varepsilon^2)q}{2}\le l,
\]
because the expression decreases in \(q\). Therefore the undirected service graph of the actual labels has all edge dots at least \(u\) and all nonedge dots at most \(l\). No equality of all radii is needed for these consequences.

At high \(\varepsilon\), specifically when \(l<2u^2-1\), no induced path \(x-v-y\) of length two can exist: the elementary unit-vector inequality
\[
           \|x+y-2uv\|^2\le2+2l-4u^2
\tag{4}
\]
would give a negative bound. The unique equality threshold is the root \(\varepsilon_*\) of \((1-\varepsilon)^2(4-(1-\varepsilon)^2)=(1+\varepsilon)^2\), satisfying \(.3043792304<\varepsilon_*<.3043792305\). Above it every connected component is a clique and the LP price is trivially integral. We will treat the remaining interval
\[
                     \varepsilon_8<\varepsilon\le\varepsilon_*.
\tag{5}
\]

## 3. True-twin quotient and path/cycle structure

Collapse labels whose closed service neighborhoods are identical, and take an actual unit direction representing each class. Incidence between classes is uniform. The unit-cost covering integer and LP prices are unchanged by this operation: duplicate target rows and duplicate candidate columns can be aggregated without changing the sum cost, and a selected class is realized by any one of its original labels.

Adjacent distinct quotient labels have a distinguishing class adjacent to one and not the other. Consequently their angular distance is at least \(\arccos l-\arccos u\), by the angular triangle inequality, and their direction dot is at most
\[
                      t= lu+\sqrt{(1-l^2)(1-u^2)}.
\tag{6}
\]
Indeed if no distinguishing class existed, the two original closed neighborhoods would coincide, contrary to the collapse.

Let \(x-v-y\) be an induced path of length two on the quotient. In addition to (4), set \(E=x+y-2uv\). Its axial component is nonnegative:
\[
            v^\top E=v^\top x+v^\top y-2u\ge0.
\]
For any neighbor \(z\) of \(v\), write \(z\) as its axial and perpendicular parts relative to \(v\). Since \(z^\top v\ge u>0\), Cauchy--Schwarz yields the **improved tangent error bound**
\[
       E^\top z\ge -\|E\|\sqrt{1-u^2}.
\tag{7}
\]
This is strictly stronger than bounding the error below just by \(-\|E\|\); it is useful at the close critical margins here.

Throughout (5) the following uniform rational inequalities hold:
\[
 \begin{gathered}
 .7533<u<.7581,\qquad .1492<l<.1581,\qquad t<.771,\\
 \|E\|<.216,\qquad \sqrt{1-u^2}<.659,\qquad
       E^\top z>-.143.
 \tag{8}
 \end{gathered}
\]
For reproducibility, \(.29769<\varepsilon_8<.2977\) (verified algebraically in section 6), and \(\varepsilon_*<.30438\). The increasing \(u\) and decreasing \(l\) from (3) then give the first bounds. For \(t\) verify the positive squared inequality associated to \(.7581(.1581)+\sqrt{(1-.1492^2)(1-.7533^2)}<.771\). For the error, \(2+2(.1581)-4(.7533)^2<.216^2\) and \(1-.7533^2<.659^2\), together with \(.216(.659)<.143\), prove the remaining bounds.

If \(z\ne x,y\) were another neighbor of the middle vertex \(v\), there would be three possibilities:
- Adjacent to both \(x,y\): then \(2u\le x^\top z+y^\top z=2u\,v^\top z+E^\top z\le2ut+\|E\|<2u\), contradiction because \(2(.7533)(1-.771)>.216\).
- Adjacent just to \(x\): by (6)-(8), \(y^\top z=2u\,v^\top z-x^\top z+E^\top z>2u^2-t-.143>l\), contrary to its nonedge. The rational bound is \(2(.7533)^2-.771-.143>.1581\). Interchange \(x,y\) for the other one-edge possibility.
- Adjacent to neither: \(x^\top z+y^\top z>2u^2-.143>2l\), contradiction by the same rational constants.

Thus every quotient vertex that is the middle of an induced length-two path has degree at most two. If a vertex has degree at least three its neighborhood is a clique; if a vertex outside that closed neighborhood touches it, the touching vertex inside has degree at least three and is the middle of an induced path with the original vertex and the outside vertex, contradiction. So that component equals the clique and would already be a singleton of the quotient. It follows that all nonsingleton components are paths or cycles of length at least four.

## 4. Spectral exclusions: only nine-cycles can survive

For an induced cycle of length \(m\ge4\), write its unit directions cyclically as \(v_j\). On the direct sum of \(m\) copies of the ambient Euclidean space let \(S\) be the orthogonal cyclic shift and \(P=(S+S^{-1})/2\). Let \(V=(v_0,\ldots,v_{m-1})/\sqrt m\). The spectral measure of \(P\) on \(V\) is a probability law of a scalar \(T\) taking values in \(\{\cos(2\pi j/m)\}\). The recurrence of Chebyshev polynomials \(T_k^{\rm Ch}\) gives \(T_k^{\rm Ch}(P)=(S^k+S^{-k})/2\), hence
\[
      \mathbb E\, T_k^{\rm Ch}(T)=\frac1m\sum_{j=0}^{m-1}v_j^\top v_{j+k}.
\tag{9}
\]
In particular \(\mathbb E T\ge u\), while every nonadjacent cyclic offset has \(\mathbb E T_k^{\rm Ch}(T)\le l\). This argument does not assume the original cycle Gram is circulant or low-dimensional.

### 4.1 Cycles of length four through eight

Let \(c=\cos(2\pi/m)\). Every spectral value is either 1 or at most \(c\), so \((T-c)(T-1)\ge0\) and thus \(T^2\ge(1+c)T-c\). Since offset two is a nonedge,
\[
               l\ge 2(1+c)u-2c-1.
\tag{10}
\]
For \(m\le8\) we have \(c\le c_8=\sqrt2/2\), and the right side of (10), for \(u<1\), decreases as \(c\) increases. Thus the necessary condition is
\[
 l\ge 2(1+c_8)u-2c_8-1
 \quad\Longleftrightarrow\quad
                       u\le c_8+(1-c_8)l .
\tag{11}
\]
The equivalence uses \(2(1+c_8)=1/(1-c_8)\).

By (3), (11) is precisely
\[
                   \frac{4\varepsilon}{(1+\varepsilon)^2}\le c_8.
\tag{12}
\]
The left side strictly increases on \(0<\varepsilon<1\). Its unique crossing of \(c_8\) is the smaller root of
\(\varepsilon^2+(2-4\sqrt2)\varepsilon+1=0\), namely \(\varepsilon_8\) in (2). Since (5) is strict above \(\varepsilon_8\), (12) is impossible.

### 4.2 Length ten

For \(m=10\), the consecutive spectral values
\[
        c_1=(\sqrt5+1)/4,\qquad c_2=(\sqrt5-1)/4
\]
have no spectrum between them. Thus \((T-c_1)(T-c_2)\ge0\), and the offset-two correlation is at least
\[
           2(c_1+c_2)\mathbb ET-2c_1c_2-1
                 \ge\sqrt5\,u-3/2.
\]
Since \(\sqrt5>2.236\), this is greater than \(2.236(.7533)-1.5>.1581>l\) by (8). Contradiction.

### 4.3 Every length at least eleven: exact three-Chebyshev certificate

Use the following **global polynomial minorant certificate** on \([-1,1]\):
\[
 \boxed{
      P(t)=.69465-t+.35757 T_2^{\rm Ch}(t)
                   +.01365 T_8^{\rm Ch}(t)+.00016 T_9^{\rm Ch}(t)>0
       \quad(-1\le t\le1).}
\tag{13}
\]
All numbers are exact terminating rationals. This is an ordinary real polynomial inequality; it is proved by the following explicit degree-nine Bernstein subdivision certificate. For each listed interval the second column is the minimum of its ten literal Bernstein coefficients.

| Interval | Exact minimum coefficient |
|---|---:|
| \([-1,0]\) | \(35073/100000\) |
| \([0,1/2]\) | \(111/12500\) |
| \([1/2,5/8]\) | \(2527333/117964800000\) |
| \([5/8,3/4]\) | \(961161/13107200000\) |
| \([3/4,13/16]\) | \(1355457231/3355443200000\) |
| \([13/16,27/32]\) | \(80565159299/1546188226560000\) |
| \([27/32,7/8]\) | \(3570008391/53687091200000\) |
| \([7/8,1]\) | \(14572017/13107200000\) |

The cover is exact, and all coefficients are positive. For each interval \([a,b]\), substitute \(t=a+(b-a)y\) in (13), using
\[
 T_2=2t^2-1,\quad
 T_8=128t^8-256t^6+160t^4-32t^2+1,\quad
 T_9=256t^9-576t^7+432t^5-120t^3+9t.
\]
If the resulting power coefficients are \(q_j\), its \(i\)-th degree-nine Bernstein coefficient is \(\sum_{j\le i}q_j\binom ij/\binom9j\). The independent replay calculates the displayed exact values using precisely this identity. Since the Bernstein basis is nonnegative and sums to one, (13) follows for all real \(t\) in the interval.

For \(m\ge11\), all offsets 2, 8 and 9 are nonedges (neither zero nor \(\pm1\) modulo \(m\)). From (9) and positivity of the three coefficients in (13),
\[
      0<\mathbb EP(T)
       \le .69465-u + (.35757+.01365+.00016)l.
\tag{14}
\]
But already at the rational lower reference margin \(\varepsilon=.29769<\varepsilon_8\),
\[
 u-[.69465+.37138 l]
                  =52168670409/10^{15}>0,
\]
as verified by literal rational substitution in (3). The difference increases with \(\varepsilon\), since \(u\) increases and \(l\) decreases. Thus (14) is impossible on (5).

Together the exclusions leave only nine-cycles. We need not assert the existence of a nine-cycle in dimension three at these exact parameters; the integral-price argument works whether or not it occurs. The replay does provide an actual rational four-dimensional nine-cycle at a favorable relative margin, so the cycle allowance is not purely a formal artifact of a nonsharp combinatorial restriction.

## 5. Exact price in the resulting graph

A quotient path with \(m\) vertices has integral and fractional closed-neighborhood domination cost exactly \(\lceil m/3\rceil\): select the middle vertex of each successive three-vertex block (the lone vertex for a final singleton block), and use unit LP dual entries on vertices \(1,4,7,\ldots\). Every candidate covers at most one of those dual targets. A nine-cycle has price exactly 3: choose vertices \(1,4,7\) for primal and dual, their closed neighborhoods being disjoint and covering all nine. A singleton has price 1.

Components are disjoint, so combine these integral primal and feasible integral dual certificates; lift selected or positive-dual classes to one original representative each. Uniform incidence and unit costs preserve both feasibility and objective. This proves the favorable side of the theorem (including all dimensions and unequal radii with symmetric actual service).

## 6. Exact lower obstruction at the critical margin

Let \(\varepsilon=\varepsilon_8\), and take eight equal-radius unit directions on a sphere, at a common latitude \(z\) with
\[
                 z^2=l(\varepsilon_8)>0,\qquad
                 1-z^2=1-l(\varepsilon_8),
\]
and regular \(45^\circ\)-separated azimuths. Equation (12) at its root gives
\[
       u(\varepsilon_8)=c_8+(1-c_8)l(\varepsilon_8).
\]
Thus consecutive azimuths have dot \(z^2+(1-z^2)c_8=u\); second neighbors have dot \(z^2=l\), and more distant nonneighbors have smaller dot. The literal symmetric service graph is the eight-cycle at **exact** true relative Euclidean margin \(\varepsilon_8\): its adjacent chord is \(1-\varepsilon_8\) and each nonadjacent chord at least \(1+\varepsilon_8\). No strict inequalities in (1) forbid such boundary points; the service/nonservice signs themselves are strict relative to unbuffered service because \(\varepsilon_8>0\).

The cycle's integer domination number is 3: any two candidates cover at most six vertices, while three suffice. Uniform weights \(1/3\) on every candidate (primal) and on every target (dual) give equal feasible objectives \(8/3\), proving the LP optimum. Thus the gap is \(9/8\). The same bank is valid at every smaller positive margin, proving failure of universal integrality on the entire closed lower side.

For exact reference, the bounds \(.29769<\varepsilon_8<.2977\) follow by substituting the two rational endpoints into \(R(\varepsilon)=4\varepsilon/(1+\varepsilon)^2\) and checking that their positive squares lie on opposite sides of \(1/2\).

## 7. Literal rational controls and independent replay

The companion BigInt replay independently checks:
- the exact algebraic threshold bracket, the rational geometric constant bounds in (8), the ten-cycle contradiction, the full long-cycle polynomial Bernstein certificate (15 subdivision nodes, 8 leaves, minimum coefficient \(2527333/117964800000>0\)), and the positive rational expectation margin in (14);
- a literal path \(P_7\) of unit rational directions at relative margin .2977; and a literal rational four-dimensional nine-cycle at the same margin, built from two harmonic planes using rational circle parameters, with its exact equal price 3;
- all 638 nonempty induced banks of these two stocks (127 plus 511), and 12 distinct-clone/unequal-radius banks retaining actual symmetric service. In total 650 banks, 14,360 literal relative Euclidean comparison checks, and 650 original primal/dual certificates and independent exhaustive subset domination comparisons;
- a literal rational three-dimensional eight-cycle at margin \(.29769\), less than \(4\cdot10^{-6}\) below the exact radical threshold. It has gap \(9/8\) with 64 literal relative-margin comparisons, and is generated by latitude circle parameter \(6566146/10^7\) and azimuth parameter \(414213562/10^9\), together with the exact quarter-turn rotations. This independently corroborates the sharp algebraic lower bank without needing to round the equality configuration itself.

The exact algebraic proof, not these finite controls, is responsible for the full real-margin threshold. It concerns the symmetric shared relative Euclidean model only and makes no assertion on unrestricted A4 or one-way directed instances below their separate general upper threshold.
