# Uniform exact scale-sensitive clique and chromatic order for congruent ellipse pair graphs on a circle

## Theorem

For any kappa>1 and a>0 let G(P;kappa,a) be the graph on finite distinct unit-circle stock P whose edges are exact strict pair traces of translates and rotations of the one fixed ellipse with axes a and a/kappa. Put Z=(a²-kappa^-2)/(1-kappa^-2). For Z>0 define

      X(kappa,Z)=1+kappa^(2/3) min(Z^(1/3),Z^(-1/6)).

There are absolute constants c,C>0 such that for every n>=1,

      c min(n,X) <= max_(|P|=n) omega(G(P;kappa,a))
                  <= max_(|P|=n) chi(G(P;kappa,a))
                  <= C min(n,X).

Equivalently both worst-stock chromatic number and worst-stock clique number have this matching scale law, with no dependence of the implicit constants on a or kappa. If Z<=0 both are bounded by an absolute constant (at most 3), since the graph is a subgraph of the circular adjacency cycle. The same cycle upper holds for disks kappa=1. This states a worst-stock comparison only: it does **not** assert chi(G)<=C omega(G) for each individual G.

The case a=1 has Z=1 and worst chromatic/clique order 1+kappa^(2/3), even though graphs at this critical scale can have quadratic many edges for any fixed kappa>1. The statement goes beyond the earlier universal all-pair aspect threshold and critical-scale edge-count theorem and is not a degeneracy/edge-sparsity claim.

## 1. Exact necessary geometric restriction

For any nonadjacent exact pair, the four transition roots lie on its two neighboring circular gaps on each side. The two positive half-widths are alpha,beta, the directed center separation is 2d, and t=min(d,pi-d) satisfies alpha+beta<2t. With A=cos(alpha), B=cos(beta), L=cos²(t)+kappa²sin²(t), the exact physical scale formula gives

      Z = sin²(t)+ L[1-(A+B)²/4]+ L*kappa²(A-B)²/4.               (1)

This follows from the unique prescribed-aspect ellipse having circle score a positive multiple of 2(cos(theta+d)-A)(cos(theta-d)-B); its quadratic center/matrix have been computed in the companion four-root scale theorem. In particular Z>0 for such pair. If t,alpha,beta<=delta, elementary cosine bounds as earlier give

      Z <= 2 delta² + (17/16)kappa² delta^4
                         +(1/16)kappa^4 delta^6.                  (2)

Indeed L<=1+kappa²delta², 1-(A+B)²/4<=delta², |A-B|<=delta²/2. For Z in (0,1), (1) also gives t<=t0=arcsin sqrt(Z). Each actual label is within its half-width of its root midpoint, so the actual pair's circular distance is <=2t+alpha+beta<4t0. This latter restriction applies only to nonadjacent pairs; adjacent pairs will be colored separately.

## 2. Constructive chromatic upper

Fix delta0=(1/4) min(1,sqrt(Z),Z^(1/4)/sqrt(kappa),Z^(1/6)/kappa^(2/3)). Partition the circle into N=ceil(2pi/delta0) equally spaced angular bins with some deterministic phase avoiding stock labels on boundaries. Their common length ell=2pi/N is between delta0/2 and delta0. In each nonempty bin, mark its first and last label (only one when singleton). Every unmarked label has its preceding and succeeding stock label within this same bin, even when bins elsewhere are empty. Hence if two unmarked labels in this bin were a nonadjacent exact pair, all four roots would be inside the bin, with t,alpha,beta<=ell<=delta0. The right side of (2) at delta0 is strictly below Z:

      2delta0² <= Z/8,
      (17/16)kappa² delta0^4 <= 17Z/(16*4^4),
      (1/16)kappa^4 delta0^6 <= Z/(16*4^6).

Thus the unmarked labels are independent in the graph of nonadjacent exact pairs. Each bin uses at most three local colors for that graph (its first label, last label, and all unmarked labels), assigning no repeated role to a two-boundary bin.

For Z>=1, give every bin its own three-color palette. Here delta0=(1/4)min(1,Z^(1/6)/kappa^(2/3)) since the second and third entries in the original minimum cannot be smaller. Thus the number of colors is O(1+kappa^(2/3)Z^-1/6).

For 0<Z<1, potential nonadjacent edges across bins require circular distance <4t0 by section 1. Form an auxiliary graph on bins whose edges represent any two bins having points within this distance. Each bin's possible neighbors are O(1+t0/ell) bins: the circular 4t0-neighborhood of the entire bin has length at most ell+8t0 (or the entire circle, with no larger estimate), and at most two partially intersecting boundary bins are added. Color this auxiliary graph greedily using O(1+t0/ell) colors and use a separate three-color local palette within each such bin color. Different bins which could share a nonadjacent graph edge have distinct palettes; bins with the same palette cannot have such an edge. Since t0<=pi sqrt(Z)/2,

      1+t0/ell
        <= C max(1,kappa^(1/2) Z^(1/4),kappa^(2/3) Z^(1/3))
        <= C(1+kappa^(2/3) Z^(1/3)).

Finally color the stock's circular adjacency graph by at most three additional colors and take the product coloring with the preceding nonadjacent graph coloring. This handles even adjacent pairs whose angular gaps are huge and were not subject to the 4t0 condition. The resulting genuine pair graph has O(X) colors uniformly. It also has at most n colors trivially. For Z<=0 only the adjacency graph remains. The proof uses actual roots and circular order, not assumed generic metric relations, and allows arbitrary point spacings.

## 3. Matching real clique lower at every scale, and arbitrary additional stock

Let B=min(sqrt(Z),1) and put q equally spaced labels along angular interval [0,B], so Delta=B/(q-1). Use q>=5 and choose a sufficiently small absolute c0 so that

      q <= c0 kappa^(2/3) B Z^(-1/6).

We prove every pair has a strict actual ellipse of the fixed prescribed shape a,b=a/kappa, with a²=kappa^-2+(1-kappa^-2)Z. (The formula here specifies the same a used in the theorem, not a different optimum size.)

For nonadjacent pair i,j, choose the two root midpoints exactly at these labels, then d=t=(theta_j-theta_i)/2 in [Delta,B/2]. Take equal positive widths tending to zero: the score construction's normalized scale tends to sin²d<=B²/4<=Z/4, strictly below the target. On the other hand choose alpha=Delta/2, beta=Delta/8, strictly inside their neighboring root gaps including the cyclic exterior gap at the stock endpoints. The simple cosine difference identity gives |A-B|>=c Delta² for Delta<=1/4. Also L>=kappa² sin²d>=c kappa² Delta². Hence the last positive term in (1) alone is >=c kappa^4 Delta^6. With the stated q bound, this exceeds Z for c0 small enough:

      kappa^4 Delta^6 >= kappa^4 B^6/q^6 >= Z/c0^6.

The width domain connecting the small equal widths and these large unequal widths remains strictly within each adjacent gap. Continuity reaches the target Z, and the exact four-root constructor gives the physical fixed shape with precisely the desired pair inside. This proof treats all Z>0 uniformly, including Z=1, with no need for antipodal pairs.

Every adjacent pair has the same-shape solution as well. Around its midpoint frame, x0=cos(Delta/2), y0=sin(Delta/2); the ellipse's major axis tangent to the circle has a²>=B² (for Z<=1, a²=Z+(1-Z)/kappa²>=Z; for Z>=1, a²>=1). Thus a²>y0². Place center c=x0+b sqrt(1-y0²/a²)>x0 radially. On the unit circle its score is (x-c)²/b²+(1-x²)/a²-1, strictly decreasing for x<=x0; both endpoints attain zero, all other stock points positive. Choose a sufficiently tiny inward shift of c to make endpoints strictly negative, retain c>x0, and retain a strictly positive score at x=cos(Delta). The entire shifted circle trace is then within folded angular distance Delta of that pair midpoint, since the score for every x<=cos(Delta) stays positive. The outer radial center shift changes no axes.

In this construction every nonadjacent witness has exactly its two inside arcs centered at the two labels, each width <=Delta/2; every adjacent witness's circle trace lies within its described midpoint cap. Therefore **every one** of the chosen pair ellipses is strictly outside the unit-circle arc complementary to [-Delta,B+Delta] except potential boundary points, which can be avoided. Since B<=1 and Delta<=1/4, a positive-length opposite arc is disjoint from all these traces. Put as many extra distinct stock labels as desired in that opposite arc (indeed all are strictly excluded by every chosen witness). Thus the constructed clique is preserved when extending to any count n>=q. This resolves the lower bound for fixed n, not only a supremum over stocks of variable size.

Take q=min(n,floor(c0 kappa^(2/3) B Z^-1/6)) whenever this integer is >=5. The resulting clique has order min(n,X) whenever X is sufficiently large. If q<5, use the trivial nonempty-stock lower omega>=1; since either n<5 or c0*(X-1)<6, this is still at least c min(n,X) for sufficiently small absolute c. For Z<=0 the cycle gives the constant upper and the trivial lower is enough. Since all witness score signs are strict and the circle's rational Cartesian points are dense, the entire finite stock (clique plus any added opposite labels) may be perturbed to rational circle coordinates without changing any chosen ellipse. This proves the full theorem.

## 4. Exact physical and independent coloring controls

The companion script covers six normalized scales from Z=10^-6 through Z=4096. It uses 52-decimal rational interval arithmetic with explicit outward rounding and rigorous Machin/cosine enclosures to bracket the true root-scale equality, then checks every strict actual rational Cartesian circle score, including seven extra opposite-arc labels in every actual stock. Adjacent witnesses are separately checked with the translated positive quadratic and the outer cap point, ensuring extra-label exclusion is not just a combinatorial assumption. All stock points are verified exactly on the circle. A second independent exact simulation checks the bin-coloring mechanism against every possible edge satisfying the stated angular range and same-bin-interior exclusion, plus the full adjacency cycle; it deliberately does not rely on an ellipse sampling heuristic. The analytic bounds and constants' uniformity follow from sections 1–3; these are actual finite controls, not a finite proof of the asymptotic statement.
