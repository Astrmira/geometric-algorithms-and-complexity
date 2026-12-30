# The congruent-circle pair graph has a logarithmic singularity at major radius one

## Main theorem

Let e_max(n;kappa,a) be the largest number of exact unordered two-label traces over all n distinct points on a unit circle for translates and rotations of a single ellipse shape with major semiaxis a>0 and minor semiaxis a/kappa, kappa>=1. All traces require strict inclusion of both chosen points and strict exclusion of all the remaining stock points.

For every fixed kappa>1:

* If a≠1, e_max(n;kappa,a)=Theta_(kappa,a)(n) as n grows. This includes all fixed scales arbitrarily close to a=1 and to kappa^-1.
* If a=1, e_max(n;kappa,1)=Theta(n²), with absolute lower constant.
* Quantitatively define normalized signed scale offset h=(a²-1)/(1-kappa^-2). For 0<|h|<=10^-4,

      c n min(n,1+log(1/|h|)) <= e_max(n;kappa,a)
       <= C n min(n,kappa log(2+kappa²/sqrt(|h|))).                 (T)

  Here c,C are absolute constants and n>=4. Thus for each fixed kappa, the blowup toward this singular scale is precisely logarithmic, with uniform truncation at n. At h=0 the lower and upper both have order n². The lower constant is even uniform over all kappa>1. The upper's explicit kappa-dependence is only an upper bound. For kappa=1 (disks) every exact pair is adjacent on the circular list unless n<=3; there is no quadratic phase at a=1.

This theorem concerns exact pair graph edge counts, not weak/strong epsilon-nets, complete clique threshold, or arbitrary planar point sets. It sharpens the previous separate a=1 dense bipartite versus free-stock clique obstruction.

## 1. True scale and circle gaps

Use the physical four-root law: an exact nonadjacent pair has two singleton inside arcs, centered at angular positions u,v with half-widths alpha,beta>0. In cyclic order put d=(v-u)/2 and t=min(d,pi-d). Then alpha+beta<2t. Let A=cos(alpha),B=cos(beta), L=cos²(t)+kappa²sin²(t), and

      Z=(a²-kappa^-2)/(1-kappa^-2)=1+h
       = sin²(t)+E,
      E=L[1-(A+B)²/4]+L*kappa²(A-B)²/4 >=0.                        (1)

This is the exact physical semimajor law (not a curve approximation). To recall: in the midpoint minor-axis frame the score is a positive multiple of 2(cos(theta+d)-A)(cos(theta-d)-B); its unique center/quadratic matrix of prescribed kappa gives these factors. See companion scale theorem for full construction and converse.

Write M=max(alpha,beta). If M<=1/kappa, direct cosine bounds give

      E <= L(M²+kappa² M^4/16) <= (17/16) kappa² M².              (2)

For stock angles t_i, cyclically ordered, define the closed circular neighbor interval I_i=[t_(i-1),t_(i+1)] passing through its label, length w_i. Each midpoint associated to singleton i is in I_i, and its distance to either endpoint measured inside this interval is strictly greater than its root half-width, because both roots belong to the two adjacent open gaps. Also its circular distance from t_i is less than its width (the label lies strictly between the roots). Each I_i is a proper arc for n>=4; the circle is covered by exactly two such intervals in open stock gaps and by three at their shared endpoint labels. Thus their maximum overlap depth is 3.

We use two elementary counting facts, including closed endpoints:

(1) Between the I_i family and any one fixed shifted copy, the number of overlapping pairs is at most 12 n. Indeed any two overlapping proper circular arcs have at least one endpoint of one contained in the other (if no endpoint of either is contained, the arcs are disjoint). Each of the 2n endpoints of either family is in at most three of the other. Counting endpoints in both directions overcounts but gives the bound.

(2) Fix a scale s>0 and target point on the circle. Among labels at distance <=C0 kappa s from that target with w_i in [s,2s), there are O(kappa) labels, with constant depending only on the absolute C0. Reason: at least one of each label's adjacent stock gaps has length >=s/2. Gaps are disjoint in their interiors. In the target arc (possibly the entire circle, whose length then is still <=2C0 kappa s), at most O(kappa) such gaps fit entirely, and only O(1) can cross its boundary; each is adjacent to at most two labels. The assertion holds even for severely nonuniform stocks and no genericity.

## 2. Subcritical a<1

When a²<=kappa^-2, (1) excludes every nonadjacent pair because its t>0; hence at most n edges. Otherwise 0<z=Z<1, and set t0=arcsin(sqrt(z)), sigma=2t0, q=sqrt(z(1-z)). Necessarily t<=t0, E=sin²(t0)-sin²(t). We have the two bounds

      sin²(t0)-sin²(t) >= sin²(t0-t) >= 4(t0-t)²/pi²,
      sin²(t0)-sin²(t) = sin(t0+t)sin(t0-t)
                       >= (2/pi)q(t0-t).

The second uses sin(t0+t)>=q, since t0+t belongs to [t0,2t0] in [0,pi], whose minimum sine is at an endpoint and each endpoint sine is >=sin(t0)cos(t0). The first follows sin(t0+t)>=sin(t0-t) on this interval.

Choose eta=q/(8 kappa²). It is <1/kappa. For an edge with M<=eta, by (2) the discrepancy between actual directed midpoint separation and one of ±sigma modulo 2pi is

      2(t0-t) <= pi E/q <= (17 pi/16) kappa² M²/q < M.

Shift the midpoint having the larger width M by precisely this discrepancy with the suitable sign, leaving the other midpoint fixed. Because its distance to each endpoint of its own I_i exceeds M, the adjusted point remains strictly within I_i. Now the two I_i intervals overlap under the shift ±sigma. Counting fact (1) bounds this whole small-width contribution by O(n), without any assumption of equally spaced points.

For any edge with M>eta, choose its endpoint i with larger arc width. Its neighbor interval length w_i>2 M>2 eta. From the first sine inequality and (2), if M<=1/kappa the midpoint discrepancy is <=C kappa M; adding each label's midpoint error (<=M) gives

      circular_distance(t_i,t_j±sigma) <= C kappa M <= C kappa w_i.

If M>1/kappa the same bound holds trivially with larger absolute C since circular distance <=pi. Fix the other endpoint j. Group w_i into dyadic sizes in [2 eta,2pi]. At each scale, counting fact (2) supplies O(kappa) such i for either sign. There are O(log(2+1/eta)) scales, so the total nonadjacent edges, including the small-width part, are

      O(n kappa log(2+kappa²/sqrt(z(1-z)))).

This bound is linear in n at every fixed a² in (kappa^-2,1). If -10^-4<=h<0, z=1+h so sqrt(z(1-z))>=c sqrt(|h|), yielding the upper in (T).

## 3. Supercritical a>1

Now h>0. Equation (1) implies E>=h>0 and also E>=cos²(t). If M<=1/kappa, (2) holds. Consequently every edge has

      M >= eta = min(1/kappa,sqrt(h)/(2 kappa)),

since otherwise (2) would give E<h. Set reference sigma=pi. For M<=1/kappa the midpoint separation differs from pi by at most pi sqrt(E)<=C kappa M, using cos(t)=sin(pi/2-t)>=2(pi/2-t)/pi. Larger M again gives the same site-shift inequality trivially. The larger-width endpoint therefore has w_i>=2eta and lies within C kappa w_i of its opposite label's antipodal direction. Exactly the same dyadic charging yields

      O(n kappa log(2+kappa/sqrt(min(1,h)))).

This is linear in n for every fixed h>0 and implies the upper in (T) close to 0. Adjacent pairs add only n, and the trivial n choose 2 bound supplies the truncation by n.

For any fixed positive axes, n equally spaced circle points with n large enough to have sin(pi/n)<a permit all adjacent pairs with that exact same shape: orient tangential major axis and center radially at c=cos(pi/n)+b sqrt(1-sin²(pi/n)/a²), b=a/kappa; the pair score is zero and every other node's score positive since the restricted score in radial coordinate x is (x-c)²/b²+(1-x²)/a²-1, strictly decreasing for x<=cos(pi/n). A tiny inward shift gives strict pair inclusion. Thus the linear upper everywhere off criticality has a linear lower. This argument also handles circular disks.

## 4. Sharp logarithmic lower near the singular scale

All angles here are radians. Let 0<|h|<=10^-4. Take a high cluster of m labels at offsets x_i=(1/20)10^(-(i-1)), choosing

      m=min(floor(n/2), 1+floor(log_10((1/20)/(5 sqrt(|h|))))).

This is >=1 and has order min(n,1+log(1/|h|)) with absolute constants for n>=4; importantly the smallest x_m>=5 sqrt(|h|). Take the remaining n-m labels at angles pi+y_j with distinct 0<y_j<x_m/10. Their spacing may be arbitrarily small. For every such far-cluster label, choose its own positive allowance beta_j so small that a root arc centered at pi+y_j of half-width at most beta_j contains only that label and beta_j<1/10. This is possible for each finite stock. Note both x_i and y_j can freely be very tiny; no lower bound on the gaps in the low cluster is required.

A desired cross pair uses root midpoints x_i and pi+y_j and half-widths alpha=(4/5)lambda x_i, beta=lambda beta_j for lambda in (0,1]. The high cluster's geometric spacing ensures the whole possible open root arc meets only x_i, and the low cluster's allowance ensures the same for y_j. They stay disjoint and satisfy the positive-width four-root conditions.

Their normalized scale excess above major radius squared 1 is

      H(lambda) = (a²(lambda)-1)/(1-kappa^-2)
                = -cos²(d)+L[1-(A+B)²/4]+L*kappa²(A-B)²/4,
      d=(pi+y_j-x_i)/2.

At lambda=0, H(0)=-sin²((x_i-y_j)/2). Since x_i-y_j>0.9 x_i, sine>=2 times its argument/pi for these small angles gives

      H(0) < -(0.9)^2 x_i²/pi² <= -2.025 |h| < -|h|,

using pi²<10 and x_i²>=25|h|. At lambda=1, alpha,beta<=1/10; as in the dense bipartite theorem, 1-(A+B)²/4 >= (12/25)(alpha²+beta²). Also L>=1 and cos²d <=x_i²/4. The positive middle term alone forces

      H(1) >= [(12/25)*(16/25)-1/4] x_i²
            = (143/2500)x_i² >= 1.43 |h| > |h|.

Thus by continuity there is a lambda strictly between 0 and 1 at which H(lambda)=h of either sign, giving a true ellipse with one and the same a²=1+(1-kappa^-2)h, b²=a²/kappa². All its pair traces are strict by the root construction. We obtain m(n-m)=Omega(n min(n,1+log(1/|h|))) edges. This argument's constants are entirely independent of kappa>1, as their effect was absorbed in the normalized scale and L>=1.

For h=0 use m=floor(n/2) with the same high geometric cluster and small low cluster. No bound x_m>=5 sqrt(|h|) is then needed; the strict negative/positive endpoint signs still hold and give every one of the balanced cross pairs. The actual circle stocks can be made rational Cartesian by perturbation along the true circle, because the finitely many true ellipses have strict signs and keep their fixed axes. There is no duplicated-label argument.

## 5. Exact controls

The companion script performs true rational-circle incidence controls for positive and negative normalized h, including kappa=1+10^-12 with the actual a² differing from one at much finer scale. It constructs the physical ellipse root scale by rigorous rational cosine interval arithmetic (52-decimal outward rounding and Machin pi) and a strict bracket for the signed normalized target, then checks every actual rational-circle score sign by the positive product form. The low side of each bipartite construction has more labels than the high side, including 17 labels in a very small angular neighborhood; all are distinct exact unit-circle rational points. A separate exhaustive closed-arc overlap check on regular, skew and rational random stocks verifies maximum depth and the endpoint counting upper with multiple shifts. Numerical tests are independent physical/control checks; the analytic upper and lower do not rely on untested phase or interval heuristics.
