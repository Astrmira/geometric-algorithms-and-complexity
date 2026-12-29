# A4/A5 — High angular-margin symmetric shared-site navigation has integral covering LP

This is a joint A4/A5 structural result for an actual geometric single-source model. It uses the normalized angular margin on shared inverted stations, not the multiplicative Euclidean distance margin of the separate A5 result. It improves substantially on the trivial high-margin clique argument: at the proved margin, paths and a real nine-cycle are still possible, but all components have integral domination covers. The proof works in any Euclidean dimension, so in particular on the genuinely three-dimensional A4 instances.

## 1. Exact claim and connection to the original navigation geometry

Take one source at the origin and nonzero original stations \(p_1,\ldots,p_n\). Invert through the unit sphere, writing \(x_i=p_i/\|p_i\|^2=r_i v_i\), where \(r_i>0,\|v_i\|=1\). A candidate \(i\) serves target \(j\) iff moving to \(p_i\) is strictly closer to \(p_j\) than staying at the origin, i.e.
\[
 \|p_i-p_j\|^2<\|p_j\|^2
 \quad\Longleftrightarrow\quad
 x_i^\top x_j>\|x_j\|^2/2
 \quad\Longleftrightarrow\quad
 v_i^\top v_j>r_j/(2r_i).
\]
The angular margin condition used below is that every ordered comparison satisfies
\[
  v_i^\top v_j\ge r_j/(2r_i)+\gamma
  \quad\text{or}\quad
  v_i^\top v_j\le r_j/(2r_i)-\gamma.
\tag{1}
\]
The sign corresponds to service or nonservice. Include self-service, valid for \(\gamma\le1/2\). We consider the shared inventory of all non-source stations simultaneously as candidate set and target set, with unit candidate costs.

**Theorem.** Suppose \(\gamma\ge277/1000\), \(\gamma\le1/2\), and the service relation is symmetric (all off-diagonal pairs either serve each other or neither serves the other). Then the integral single-source covering price equals its fractional LP price. More precisely, after collapsing each class of identical closed graph neighborhoods, the true quotient service graph has components that are paths (including a singleton) or nine-cycles. Each component has an integral cover and a matching feasible integral LP dual of the same cost.

Symmetry is automatic at equal inverted radii. More generally it is automatic under the radius-spread promise
\[
             R-1/R<4\gamma,\qquad \max_i r_i/\min_i r_i\le R,
\tag{2}
\]
since a one-way relationship on a pair with ratio \(q\ge1\) would require \(q-1/q\ge4\gamma\) from the intersection of the two direction thresholds. Equality in (2) is **not** included.

This is an exact integrality result for a restricted true-geometry support model, not a bound on the general A4 gap with unrestricted radii, directed relations or independent candidate/target supports. Section 6 gives a literal symmetric equal-radius three-dimensional counterexample at margin \(2734/10000\), with gap \(9/8\); thus the margin threshold for this universal integrality phenomenon lies in the explicit bracket \((0.2734,0.277]\).

## 2. Quotient graph has only path or cycle components

In the symmetric relation, all service edges have unit-direction dot product at least
\[
                    u=1/2+\gamma,
\]
since both directions require the larger radius ratio. All nonedges have dot product at most
\[
                    l=1/2-\gamma
\]
since neither requires the smaller ratio. Let \(a=\arccos u\), \(b=\arccos l\), the allowed upper edge angle and lower nonedge angle.

Two vertices are true twins if their closed neighborhoods are identical. Such vertices are adjacent, and incidence between any two classes is uniform. Choose one representative of each class. Distinct adjacent quotient vertices have a distinguishing vertex adjacent to one but not the other, because otherwise their closed class-neighborhoods, and hence their original closed neighborhoods, would agree. By the spherical angular triangle inequality, their distance is at least \(b-a\). Thus every edge between distinct quotient representatives satisfies
\[
           u\le v_i^\top v_j\le t:=\cos(b-a)
               =lu+\sqrt{(1-l^2)(1-u^2)}.
\tag{3}
\]
The distinguishing vertex is not one of the two endpoints: both closed neighborhoods contain both endpoints. Representatives of all classes retain their actual original unit directions.

Consider an induced path \(x-v-y\) of length two in this quotient graph. In this and the next calculation \(x,v,y\) denote the representative unit vectors. The dot products of \(x,v\) and \(y,v\) are at least \(u\), and \(x^\top y\le l\). Consequently
\[
 e=x+y-2uv,\qquad
 \|e\|^2\le 2+2l-4u^2=2-6\gamma-4\gamma^2.
\tag{4}
\]
Let
\[
  \gamma_*=(\sqrt{17}-3)/4 .
\]
Above \(\gamma_*\), the right side of (4) is negative, so there is no induced path of length two and every connected component is a clique (hence a single quotient vertex). This is the elementary clique threshold, approximately \(0.2807764\). We now treat the strictly wider interval \(277/1000\le\gamma\le\gamma_*\).

Throughout this interval,
\[
 .777\le u<.781,\qquad .219<l\le.223,\qquad
 t<.789,\qquad \|e\|<.177.
\tag{5}
\]
All are rationally certifiable: \(\gamma_*<.281\); for \(t\) use
\[
 .781\cdot.223+\sqrt{(1-.219^2)(1-.777^2)}<.789,
\]
checked by squaring the positive remaining term; for the last estimate the decreasing expression in (4), at \(\gamma=.277\), is \(7771/250000<.177^2\).

Suppose \(z\) is a third neighbor of the middle vertex \(v\), distinct from \(x,y\). There are only three cases:

- If \(z\) is adjacent to both \(x,y\), then \(x^\top z+y^\top z\ge2u\); but by (4) it is at most \(2ut+.177<2u\). The strict inequality follows from \(2(.777)(1-.789)>.177\).
- If \(z\) is adjacent just to \(x\), then \(x^\top z\le t\) by (3), so (4) implies
  \[
            y^\top z\ge2u^2-t-.177>l.
  \]
  This contradicts its nonedge. The strict bound follows from \(2(.777)^2-.789-.177>.223\). Interchange \(x,y\) for the other one-edge possibility.
- If \(z\) is adjacent to neither, then \(x^\top z+y^\top z\le2l\), whereas (4) gives at least \(2u^2-.177>2l\), again by (5).

Thus every vertex which is the middle of an induced path of length two has degree at most two. If a quotient vertex \(v\) has degree at least three, its entire neighborhood must therefore be a clique. If the component extended outside its closed neighborhood, there would be an edge from some \(z\in N(v)\) to a vertex \(y\notin N[v]\). Then \(z\) would have at least three neighbors (all other vertices of \(N[v]\), plus \(y\)) and would be the middle of the induced path \(v-z-y\), impossible. Hence that component equals the clique \(N[v]\); a clique component of the true-twin quotient is a singleton by definition, contradiction.

It follows that every nonsingleton quotient component has maximum degree at most two, so it is a path or a cycle of length at least four. A triangle component is a clique and would have collapsed.

## 3. Spectral restriction of induced cycles

Suppose such a cycle has length \(m\ge4\), with cyclically indexed unit directions \(v_0,\ldots,v_{m-1}\). This argument does not assume their span has dimension two or three, an evenly spaced cycle, or a circulant original Gram matrix.

On the direct sum of \(m\) copies of the ambient Euclidean space, let \(S\) be the orthogonal cyclic shift and \(P=(S+S^{-1})/2\). It is self-adjoint and has eigenvalues \(\cos(2\pi k/m)\), \(k=0,\ldots,m-1\). For the vector \(V=(v_0,\ldots,v_{m-1})/\sqrt m\), the spectral measure of \(P\) on \(V\) is a probability measure of a scalar random variable \(T\) on this finite set of eigenvalues. For Chebyshev polynomials \(T_j^{\rm Ch}\), direct recurrence gives \(T_j^{\rm Ch}(P)=(S^j+S^{-j})/2\). Hence
\[
 \mathbb E\,T_j^{\rm Ch}(T)=\frac1m\sum_{i=0}^{m-1}v_i^\top v_{i+j}.
\tag{6}
\]
In particular
\[
 \mathbb E T\ge u,\qquad
 \mathbb E T^2\le(1+l)/2=3/4-\gamma/2,
\tag{7}
\]
because offset two is a nonedge; all nonadjacent offsets have \(\mathbb E T_j^{\rm Ch}(T)\le l\). The offset statements also hold for the four-cycle, which has opposite offset two.

### 3.1 Lengths four through eight are impossible

Let \(c=\cos(2\pi/m)\), the second-largest spectral value after 1. Because every spectral \(T\) lies in \([-1,c]\) or is 1, \((T-c)(T-1)\ge0\), so \(T^2\ge(1+c)T-c\). Combining with (7) yields
\[
             \gamma\le\frac{c+1/2}{3+2c}.
\tag{8}
\]
The right side increases with \(c\). For \(m\le8\), \(c\le\sqrt2/2<.708\); the right side of (8) is therefore less than \((.708+.5)/(3+1.416)<.277\), contradiction.

### 3.2 Length ten is impossible

For \(m=10\), the two consecutive spectral values
\[
    c_1=\cos(\pi/5)=(\sqrt5+1)/4,\qquad
    c_2=\cos(2\pi/5)=(\sqrt5-1)/4
\]
have no spectrum strictly between them. Thus \((T-c_1)(T-c_2)\ge0\), yielding
\[
       \mathbb E\,T_2^{\rm Ch}(T)\ge
       2(c_1+c_2)\mathbb ET-2c_1c_2-1
       =\sqrt5\,\mathbb ET-3/2.
\]
Since \(\sqrt5>2.236\), (7) shows the right side is at least \(2.236(.777)-1.5>.223\ge l\). This is a contradiction to offset two being a nonedge.

### 3.3 Every length at least eleven is impossible

Offset nine is a nonedge for \(m\ge11\); it is neither zero nor \(\pm1\) modulo \(m\). We use the following strict polynomial minorant on the entire spectral interval:
\[
 T_9^{\rm Ch}(s)\ge .86-3(s-.777)-78(s-.777)^2
 \qquad(-1\le s\le1).
\tag{9}
\]
All constants are rational. For independent verification, the difference polynomial is
\[
 P_9(s)=256s^9-576s^7+432s^5-120s^3+78s^2
                   -\frac{27303}{250}s+\frac{21949931}{500000}.
\]
The following exact Bernstein subdivision certificate proves \(P_9>0\) on \([-1,1]\). On each interval the listed number is the minimum of its ten degree-nine Bernstein coefficients.

| interval | exact minimum coefficient |
|---|---:|
| \([-1,0]\) | \(21949931/500000\) |
| \([0,1/2]\) | \(1646931/500000\) |
| \([1/2,5/8]\) | \(2298557629/8192000000\) |
| \([5/8,11/16]\) | \(40824649923/4194304000000\) |
| \([11/16,3/4]\) | \(7826943387/1048576000000\) |
| \([3/4,7/8]\) | \(161412879/8192000000\) |
| \([7/8,1]\) | \(19430813/1024000000\) |

The intervals cover exactly \([-1,1]\), all entries are positive, and the Bernstein basis is nonnegative and sums to 1. For reproducibility, if the power coefficient of \(s^j\) is \(p_j\) and the interval is \([a,b]\), first substitute \(s=a+(b-a)y\), obtaining power coefficients \(q_j\), then the \(i\)-th degree-nine Bernstein coefficient is \(\sum_{j\le i} q_j\binom ij/\binom9j\). The independent replay computes these numbers literally by that formula, not by floating polynomial sampling.

Set \(u_0=.777\). From (7), \(\mathbb E T^2\le.6115\) and \(\mathbb ET\ge u_0\). Therefore
\[
 \begin{aligned}
 \mathbb E(T-u_0)&\le\sqrt{.6115}-.777<.005,\\
 \mathbb E(T-u_0)^2&\le .6115-u_0^2=7771/10^6.
 \end{aligned}
\]
Equation (9) gives
\[
 \mathbb E T_9^{\rm Ch}(T)
 \ge .86-3(.005)-78(7771/10^6)
 =119431/500000=.238862>.223\ge l.
\]
This contradicts the nonedge at offset nine. Thus no cycle of length at least eleven exists.

Together the cycle exclusions leave only length nine. The proof does not claim a nine-cycle cannot occur; section 6 supplies a literal rational three-dimensional one.

## 4. Exact LP price from the resulting quotient

The unit-cost covering LP on the full symmetric inventory is fractional closed-neighborhood domination. True-twin collapse preserves both optimum prices: the target rows for twins are identical, candidate columns for twins are identical, and fractional weights can be aggregated within each class, while a selected integral class can be realized by any one of its labels. There is no additional cost for the collapse because all costs are one.

For a quotient path with \(m\) vertices numbered \(1,\ldots,m\), choose one candidate in each successive block of three vertices, the second vertex if present and the sole vertex for a last singleton block. Its closed neighborhoods cover the path with \(\lceil m/3\rceil\) candidates. Independently put dual weight 1 on the vertices \(1,4,7,\ldots\), zero elsewhere. Every candidate's closed neighborhood contains at most one such dual vertex, so this is a feasible LP dual of value \(\lceil m/3\rceil\).

For a nine-cycle choose vertices \(1,4,7\); they cover all nine and their three closed neighborhoods are disjoint. The same three unit dual entries are feasible with value 3. For a singleton choose its unique vertex and unit dual. Components are disjoint, so summing these certificates gives an integral primal and dual of equal cost on the quotient. Lift selected classes and nonzero dual entries to one original representative of each, preserving feasibility by uniform class incidence.

Hence the original geometric integral and fractional prices are equal. This proof is not an appeal to a fractional graph relaxation becoming integral merely because the graph is sparse; it supplies direct primal and dual equal-value certificates.

## 5. Why this is wider than the trivial clique margin

At \(\gamma>\gamma_*\), the angular triangle argument or (4) indeed forces cliques. The theorem instead permits \(\gamma=.277\), strictly smaller than \(\gamma_*\). In that interval it is not possible to conclude transitivity of service. Paths with induced nonedges across consecutive service edges are genuine physical examples; the actual nine-cycle below has cyclic rather than transitive service, yet equal LP and integral price.

The mechanism is the conjunction of strict geometric margin, true-twin separation, exact three-point near-linear identity (4), and the spectral impossibilities for long induced cycles. It is unrelated to an assumption that the input is a fixed convex-boundary layer or a small union of flat supports.

## 6. Literal rational 3D controls and lower bracket

All examples below specify unit directions by rational stereographic circle parameters. Define
\[
   (c(t),s(t))=((1-t^2)/(1+t^2),\,2t/(1+t^2)).
\]
For latitude parameter \(q\) and azimuth parameter \(t\), the direction
\[
       (s(q)c(t),\, s(q)s(t),\,c(q))
\]
is rational and has unit norm. All inverted radii may be taken equal to one, so the original points coincide with their inverses.

- A literal path on eight vertices is obtained by starting at \((1,0,0)\), successively rotating in the horizontal plane by the rational unit rotation \((c(7/20),s(7/20))\). Its true comparison graph is exactly the path at margin .277. In particular it contains an induced path of length two.
- A literal nine-cycle is obtained at latitude \(q=784137/10^6\) with azimuth parameters
  \[
     (0,363970,839100,1732051,5671282,-5671282,-1732051,-839100,-363970)/10^6.
  \]
  All 9 unit directions are rational, and its true comparison graph is exactly the nine-cycle even at margin .2793, strictly inside the theorem's interval. Its price is 3.
- The lower bracket is an exact rational eight-cycle at latitude \(q=149/250\). Use azimuth directions \((1,0)\) and \((c(t),s(t))\), where \(t=207107/500000\), and all their rotations by integer multiples of \(\pi/2\), in cyclic order. Every consecutive pair is a true service pair and every nonconsecutive pair a true nonservice pair with margin **at least .2734**. The integral domination number of this cyclic graph is 3, since each candidate covers just three vertices and two cannot cover eight. Three suffice. The uniform fractional value \(1/3\) at each vertex is feasible, and the uniform LP dual \(1/3\) at each target proves optimal cost \(8/3\). Its true geometric LP gap is \(9/8\). This is why one cannot extrapolate the theorem blindly to smaller margins.

All three descriptions are exact rational point stocks; no ideal regular-polygon trigonometric rounding is required to trust their incidence because the attached replay checks every literal rational dot product.

The independent BigInt replay verifies the polynomial certificate with 13 dyadic nodes and seven leaves (maximum subdivision depth five), the rational geometric and spectral constants, and 18,514 literal ordered angular/squared-distance comparisons. It checks all 766 nonempty induced stocks of the eight-vertex path and nine-cycle, each with exact quotient primal/dual certificate and independent exhaustive subset domination. It additionally checks 18 distinct-rational clone and unequal-radius banks, with true-twin collapse and all literal directed margin bounds verified, and the hard rational eight-cycle. There are 784 integral-price primal/dual checks and 785 brute-force integral comparisons.

## 7. Remaining scope

The exact smallest margin forcing integral cover in this symmetric shared-site model remains undetermined within \((.2734,.277]\). Directed one-way pairs, independent target or candidate sets, the physical relative-length margin of the other A5 result, and arbitrary positive margins approaching zero are separate problems. No statement about unrestricted A4 worst gap follows merely from the high-margin theorem.
