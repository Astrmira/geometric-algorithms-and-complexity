# Arbitrary coordinate span on separated circular-cylinder arms

This is a bit-free, all-ball bound for a concrete nonseparable support family behind C3's angular packing. Unlike an argument about intended queries only, it controls every open Euclidean ball with arbitrary center and radius; no assumption that the whole point cloud admits any short coordinates.

Use the unit cylinder $(x,\cos\varphi,\sin\varphi)$. Split the sample into arms $P_i$ in positive x intervals $[a_i,b_i]$, with $b_{i+1}\le\sigma a_i$, and angle arcs of radius ν about centers in the **same index order** around a single traversal of the circle. Distinct angular centers have mutual circular separation at least $0<\delta\le1$. Take $\epsilon=(\delta/100)^2$, $\nu\le\epsilon/4$ and $\sigma\le\epsilon/100$. No lower bound on δ, ν, adjacent ratios, or internal coordinate precision. Then:
- Every ball can partially hit at most **five** arms. Outside the five exceptional indices, all hit arms are complete, and they comprise at most **eleven** runs of consecutive indices.
- Writing $\tau_r$ for the strongest (all balls) net size on P, and $\tau_s(P_i)=0$ for $s>|P_i|$,
$$
 \tau_r(P)\le O(N/r)+\sum_i \tau_{\lceil r/10\rceil}(P_i),\qquad
 \sum_{r=1}^N\tau_r(P)\le O(N\ln(2N))+10\sum_i\sum_{s\ge1}\tau_s(P_i).
$$
- In particular, if each arm contains points on just **one circle of constant x**, or on just one generator of constant angle, then $\tau_r(P)=O(N/r)$ without any bit restriction; the integrated capacity is $O(N\ln(2N))$. Relative to the unrestricted free-ball $H(N,r)$, a menu of such samples needs $\Omega(\ln N)$ members to cover a fixed polynomial threshold band at a fixed positive factor. More generally, if each arm's own two chart-coordinate log spans satisfy the 128 polynomial bound in its own cardinality, the circular cylinder integrated missing-scale bound survives regardless of the global coordinate span, and regardless of arm count.

The last arm hypothesis is substantive. This does **not** prove a menu lower bound for unrestricted point sets on a circular cylinder; arms containing arbitrary high-complexity subproblems can still be hard. It does show that simply interleaving many well-separated angular/x arms does not give a more difficult bulk construction than their internal instances, even if the radii are completely free.

## Geometry: an angular term and an x term compete only twice

For a fixed ball, its squared distance minus squared radius on the cylinder takes the form
$$
 f(x)+g(\varphi),\quad
 f(x)=x^2-2ux,\quad
 g(\varphi)=K-U\cos(\varphi-\theta),\quad U\ge0.
$$
Put $W=|K|+U$. If $W=0$, the angular term is zero and no angular or intermediate magnitude exceptions are needed. Otherwise at most **two** angular centers have $|g(\varphi_i)|\le\epsilon W$. When $|K|\ge2U$ this is impossible since $|g|\ge W/3$. Otherwise $U\ge W/3$, and the centers in question map under cosine into an interval of length at most $6\epsilon$. On [0,π], $\cos a-\cos b=2\sin((a+b)/2)\sin((b-a)/2)\ge2((b-a)/\pi)^2$ for $a<b$; thus the preimage on the circle is at most two arcs each of length $<\delta$. Outside these two exception indices the angular term on the whole arm has constant sign and absolute value at least $\epsilon W/2$ (cosine is 1-Lipschitz and ν is sufficiently small). Its overall size is always ≤W.

There is at most one horizontal arm intersecting the transition $[|u|/2,4|u|]$ in the sense $b_i>|u|/2$ and $a_i<4|u|$ (if u=0 there is none). Indeed two such arms would violate the inter-arm ratio. All other arms lie in one of two ordered regimes:
- $x\le |u|/2$ (u≠0): sign of f is fixed and $(3/2)|u|x\le|f(x)|\le(5/2)|u|x$;
- $x\ge 4|u|$: f is positive and $x^2/2\le f(x)\le3x^2/2$.

Within each regime, consecutive arm magnitudes are separated: the later arm's maximum |f| is at most $(5/3)\sigma$ or $3\sigma^2$ times the earlier arm's minimum. Hence each regime has at most one arm whose |f|-interval meets $[\epsilon W/2,W]$. This gives the other two exceptions. Elsewhere $|f|<\epsilon W/2$ throughout (angular-dominated, constant angular sign) or $|f|>W$ throughout (horizontal-dominated, constant horizontal sign). These cases have strict signs, so equality and partially hit boundary points can occur only on exception arms.

## Ordered and internal net charges

Inside each horizontal regime $|f|$ increases with x. The two magnitude-dominance regimes therefore each occupy one consecutive arm block, after removing the central exceptional index/threshold arm if present. Horizontal-dominant hits occupy at most one complete run in each horizontal regime; angular-dominant hits occupy at most two runs there, since a sinusoid has at most two strict sign intervals along one circle traversal. Remove up to five exception indices: there are at most eleven complete runs outside the exception set. These bounds also hold for W=0 directly.

Order all N vertices in any order consecutively by arm. The complete runs correspond to true consecutive sample intervals. If they contribute at least r/2 hits, some run weighs at least r/22; an ordinary interval net of $O(N/r)$ points handles these cases, uniformly over all balls. Otherwise a single exceptional arm contributes at least r/10 hits, and its own all-ball net handles it. This proves the fixed-threshold inequality; the integrated one follows by summation, because each internal threshold ceil(r/10) is charged at most ten times. A constant-x arm is restricted to a circular interval and a constant-angle arm to a line interval, with $O(|P_i|/s)$ strong nets. For internally bounded chart spans use the known missing-scale bound separately on each arm after the chart conversion, and sum $\sum_i |P_i|=N$; global chart-coordinate gaps never enter.

**Exact replay:** python -B check.py | diff -u CHECK.txt -. The standard-library rational panel checks strict physical sphere signs in a staircase of eight arms of widely separated positive x coordinates. Ball centers include horizontal near-transition cases, millions of relative units of radial/axial scale spread, and arbitrary radii. This is a control for the algebraic classification, not the proof of the uniform constants.

