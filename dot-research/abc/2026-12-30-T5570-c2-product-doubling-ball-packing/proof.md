# C2/C1: actual low-overlap ball counts from common mini-stencilling and product-law inner boxes

## Conclusions and scope

We count **distinct actual open Euclidean ball traces** on a finite stock \(P\) of \(n\) distinct sites, each trace containing at least \(k\) labels. A low-overlap bank here means that any two different traces share at most \(\zeta k\) labels. Alternatively the assumed pair codegree is \(\lambda\): every pair of distinct stock labels lies together in at most \(\lambda\) different traces. Write \(R=n/k\).

1. A deterministic common-stencil sufficient condition stated in section 1 gives \(M=O_d(n/k)\) low-overlap rows, or \(M=O_d(\lambda n/k)\) under the pair-codegree condition. It requires a specified real local miniature-ball stock count near a reference point of every row. No coordinate precision is used.
2. For iid samples of a fixed compact atomless law with a measure-thick set \(G\) as in the preceding singular-doubling packet, almost surely eventually for every integer \(k\ge D\ln n\), all such banks whose **every row contains at least one actual \(G\)-label** satisfy the same \(M=O_{d,\mu,G}(R)\), for a sufficiently small fixed \(\zeta>0\) (or \(O_{d,\mu,G}(\lambda R)\)). The largeness condition on \(k\) supplies the empirical miniature-ball counts, and is not needed for the deterministic statement. It is not necessary for a positive fraction of a row to be good.
3. For iid observations of any fixed product of atomless doubling marginal laws each with full compact interval support, in every fixed dimension, almost surely eventually **all** genuine heavy balls satisfy the following low-overlap packing bound, uniformly for \(k\ge D_\mu\ln n\):
\[
       \boxed{M\le C_\mu R(1+\ln R)^{d-1}}
       \quad\text{or}\quad
       M\le C_\mu\lambda R(1+\ln R)^{d-1}.                     \tag{1}
\]
There is no good-only restriction in this product-law assertion; it includes balls arbitrarily close to the cube boundary, centers arbitrarily far outside it, and the genuinely singular low-dimensional triadic tensor laws of the previous packet. In \(d=3\) the same inner-box reduction and the standard strong axis-box net theorem also give the explicit empirical net upper bound
\[
                        \tau_k=O_\mu(R[1+\ln\ln(3+R)]) .       \tag{2}
\]
These are genuinely fixed-law special classes. The deterministic primitive requires only its displayed count conditions, whether a stock is random or not.

The general precision-free low-overlap conjecture in main [note 103](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/103_sparse_ball_incidence.md) remains open. In particular (1) does not assert any restriction on all finite stocks chosen adversarially, zero-support-hole empirical distributions without relative mass conditions, or rows lying entirely in the exceptional bad stock of part 2. The subtype is nevertheless precision-free, and in three dimensions its logarithmic packing loss is much smaller than any positive power.

## 1. Deterministic small-radius row-reference certificate

Fix a finite \(1/32\)-net \(W\subset B(0,3)\) of the closed Euclidean ball of radius \(9/4\) (a set of constant size depending only on \(d\)). Say a row \(A\), of actual radius \(r\), has a reference \(p\in A\) with its common-stencil certificate of count \(s\) if
\[
            |P\cap B(p+rw,r/16)|\ge s \qquad(w\in W).           \tag{3}
\]
The reference need not be a stock point for the deterministic claim. The same fixed \(W\) is used for every row.

Recalling the actual metric stencil lemma: if another ball \(B\) of radius \(R_B\ge r/2\) intersects \(A\), its center \(c\) satisfies \(\|c-p\|\le R_B+2r\). On the segment \(pc\), take the point \(u\) at distance \(\min(\|c-p\|,9r/4)\) from \(p\). The open ball \(B(u,r/4)\) is entirely inside \(B\). Choose a stencil location \(z=p+rw\) with \(\|z-u\|\le r/32\). Then
\[
                         B(z,r/16)\subset B(u,r/4)\subset B . \tag{4}
\]
This is **whole miniature-ball containment**, not just the existence of a single nearby hitting label.

If every bank member has (3), repeatedly select a remaining minimum-radius member (or one of at most twice the minimum) and remove all rows of that bank intersecting it, including itself. The selected open balls are pairwise disjoint in real space, each holds at least \(k\) distinct labels, and there are at most \(n/k\) such selected balls. For each selected ball \(A\), assign every row removed by it to one of the finitely many miniature balls in (4). All rows in one group contain the same \(s\) (or more) actual labels of its miniature ball. If \(s>\zeta k\), a low-overlap bank contains at most one row per group. If \(s\ge2\), choose any two of these fixed actual labels; the pair-codegree condition gives at most \(\lambda\) rows in the group. Summing over the selected representatives proves the first assertion. Multiple geometrical realizations of the same trace are not counted as extra rows.

## 2. Uniform actual-sample certificates near a measure-thick reference

Let \(\mu\) be compact atomless and \(G\subset E=\operatorname{supp}\mu\) be a measurable set with constants \(c,h>0\) such that
\[
 \mu(B(z,r/16))\ge c\,\mu(B(p,2r))
       \qquad(p\in G,\ 0<r\le h,\ z\in B(p,3r)).                \tag{5}
\]
This is the measure-thickness definition in the earlier singular-law theorem, and need not assume absolute continuity or upper/lower Euclidean density.

Two relative VC sample implications used here are, almost surely eventually, uniformly for all integer \(k\ge D_q\ln n\) and all actual open balls:
\[
 |P_n\cap B|\ge k\ \Longrightarrow\ \mu(B)> k/(16n),\qquad
 \mu(B)\ge q k/n\ \Longrightarrow\ |P_n\cap B|\ge qk/4,          \tag{6}
\]
for any fixed \(q>0\), increasing \(D_q\) enough. They follow by the double-sample proofs in the preceding two C1 packets: the first is the same as the \(\ge k/2\) empirical-upper implication there. The second follows from the relative lower implication
\(\mu(B)\ge 2s/n \Rightarrow |P_n\cap B|\ge s\) with \(s=\lfloor qk/2\rfloor\), since \(s\ge qk/4\) for sufficiently large \(qk\). Briefly, an offending ball has a countable rational inner approximation; a ghost sample gives a total trace count \(\Omega(k)\) and constant relative count gap; the uniform split hypergeometric tail is \(\exp(-\Omega_q(k))\). The pooled polynomial trace count is \(O_d(n^{d+2})\). Union over \(k\ge D_q\ln n\) gives a summable failure bound. No precision is used.

For a small heavy empirical ball \(A\) of radius \(r\le h\) having at least one good actual label \(p\in A\cap G\), \(A\subset B(p,2r)\), and (5)–(6) imply
\[
                    \mu(B(p+rw,r/16))\ge c k/(16n)\quad(w\in W).
\]
Taking a fixed smaller \(q\le c/16\) in (6), the miniature balls then each contain at least \(qk/4\) actual labels. For example \(\zeta<q/4\) suffices for low overlap, and eventual \(qk/4\ge2\) suffices for pair codegree. Thus the deterministic greedy argument handles the small-radius sub-bank.

For large balls having a good actual label, partition a bounding cube for the support \(E\) into cells of diameter at most \(h/2\). Choose a reference \(p\) from the good labels in each nonempty such cell. Every large ball containing a good label in the cell intersects the auxiliary ball \(A=B(p,h)\), so (4) applies at scale \(h\). Let
\[
                       m_h=\inf_{p\in E}\mu(B(p,2h))>0 .
\]
This is positive by compactness and support positivity, taking a finite cover by open \(h\)-balls centered in the support. By (5) the auxiliary miniature balls have mass at least \(c m_h\). Choose \(q\le \min(c/16,c m_h)\), so this is at least \(q k/n\) for every \(k\le n\). Implication (6) gives the required actual counts. Assign the large good-heavy rows to finitely many reference cells and miniature balls, as in section 1; there are \(O_{d,E,h}(1)\) groups. Each group again contains at most 1 or \(\lambda\) rows. This proves assertion 2, since \(R\ge1\).

The identical proof provides a mass analogue for an ideal law: any finite bank of balls of mass at least \(\epsilon\), overlap mass \(<c'\epsilon\), each containing a reference in a measure-thick \(G\), has \(O_{\mu,G}(1/\epsilon)\) rows. Use miniature-ball mass directly and disjoint original-ball mass for the charging; no sample is needed.

## 3. Every cap of a rectangle for a product doubling law contains a constant-mass axis box

This second argument handles all centers, all radii, and all rows for a particular class of laws. Let \(K=\prod_{j=1}^d [a_j,b_j]\) and let
\[
                      \mu=\mu_1\otimes\cdots\otimes\mu_d ,
\]
where every \(\mu_j\) is atomless, has full support \([a_j,b_j]\), and is globally doubling with common constant \(\Lambda\) (enlarge the maximum if they differ). This includes the explicitly singular digit-tensor laws of the earlier measure-thickness proof.

Take any real ball \(B(c,r)\) meeting the support with positive mass. Let \(p=\pi_K(c)\) be the coordinatewise projection of its center to the cube or rectangular box, and \(d_j=|c_j-p_j|\). Then \(\Delta=r^2-\|c-p\|^2>0\), and for every \(x\in K\)
\[
       \|x-c\|^2-\|c-p\|^2
          =\sum_j\big(|x_j-p_j|^2+2d_j|x_j-p_j|\big).           \tag{7}
\]
Indeed if \(c_j\) is inside its coordinate interval then \(p_j=c_j\) and \(d_j=0\); otherwise \(p_j\) is the nearer boundary, and \(x_j-p_j\) points away from \(c_j-p_j\).

For each coordinate let \(u_j=\sqrt{d_j^2+\Delta}-d_j>0\) be the unique positive root of \(u_j^2+2d_j u_j=\Delta\). The outer coordinate box
\[
 Q^+=\prod_j([p_j-u_j,p_j+u_j]\cap[a_j,b_j])
\]
contains \(B\cap K\), since for every hit the nonnegative summands in (7) are each less than \(\Delta\). Let \(\theta=1/(2d)\) and
\[
 Q^-=\prod_j([p_j-\theta u_j,p_j+\theta u_j]\cap[a_j,b_j]).
\]
This **entire closed box** is strictly contained in \(B\): for each of its points the \(j\)-th summand of (7) is at most
\[
                 \theta^2 u_j^2+2d_j\theta u_j\le\theta\Delta,
\]
and the sum is at most \(\Delta/2<\Delta\). This holds even if the cap is extremely thin, the center is extremely far outside \(K\), or several coordinates hit the boundary.

Each \(p_j\) is in the full support of its marginal, so ordinary one-dimensional doubling, iterated \(\ell=\lceil\log_2(1/\theta)\rceil\) times, compares the inner interval probability with the larger outer interval probability by a factor at least \(\Lambda^{-\ell}\). Intersecting the intervals with the fixed support is automatic; using closed versus open intervals changes no masses because the marginals are atomless. Independence of the coordinate marginals now gives the real inscribed rectangle bound
\[
            \mu(Q^-)\ge \Lambda^{-d\ell}\mu(Q^+)
                       \ge c_\mu\,\mu(B),\qquad
                       c_\mu=\Lambda^{-d\ell}>0.                \tag{8}
\]
It is important that in this argument we shrink the unconstrained radii \(u_j\) before clipping the child box to the cube. Arbitrarily shrinking previously clipped sides from an off-center point would not justify the same marginal doubling comparison near a boundary.

The standard ball cap geometry alone in (7) is elementary. The mass comparison in (8) uses the product full-interval doubling hypothesis, not merely that the whole law is supported inside a rectangular box. For example the singular-plus-background mixture of the earlier C1 theorem is not included.

## 4. Mass dyadic boxes and low-overlap packing in every dimension

The coordinate CDFs of the atomless full-interval marginal measures are continuous strictly increasing maps from their compact support intervals onto \([0,1]\), hence homeomorphisms. Their product map sends the whole measure to uniform measure on \([0,1]^d\), and sends coordinate boxes to coordinate boxes.

Every interval of positive length \(b\) in \([0,1]\) contains an aligned dyadic interval of length at least \(b/4\): choose a dyadic step between \(b/4\) and \(b/2\), and one aligned cell wholly inside. Thus every box of volume \(\ge c_\mu\epsilon\) in the image contains a dyadic box of volume \(\ge 4^{-d}c_\mu\epsilon\). Given
\[
               L=\left\lceil\log_2\frac{4^d}{c_\mu\epsilon}\right\rceil ,
\]
refine one or several coordinate intervals of such a contained dyadic box to get a dyadic box of exactly total level \(L\) and mass \(2^{-L}\). Every ball with \(\mu(B)\ge\epsilon\) therefore contains the real inverse image of one such canonical box,
\[
                    D_B\subset Q^-\subset B,\qquad
                    \mu(D_B)=2^{-L}\ge (c_\mu/(2\cdot4^d))\epsilon .
\]
The physical containment is strict because even the closed inner box was strictly inside the sphere. The CDF map is used only to choose a contained physical rectangle, not as a claim that the query ball has become a ball under a non-Euclidean warp.

There are exactly \(2^L\binom{L+d-1}{d-1}\) different dyadic boxes of total level \(L\): distribute \(L\) nonnegative level exponents across the \(d\) coordinates, then assign the positions of all the coordinate intervals. This count is \(O_\mu(\epsilon^{-1}(1+\ln(1/\epsilon))^{d-1})\). In particular a finite bank of balls each of \(\mu\)-mass at least \(\epsilon\) and all pairwise overlaps smaller than \((c_\mu/(2\cdot4^d))\epsilon\) cannot assign the same canonical box to two rows, proving the corresponding ideal measure packing bound.

For iid empirical heavy balls use the first implication of (6) with \(\epsilon=k/(16n)\), almost surely eventually for every \(k\ge D\ln n\). Now every such ball contains a canonical quantile dyadic box of actual mass at least \(q_\mu k/n\) for fixed \(q_\mu>0\). Simultaneously, every considered canonical box at total level \(L=L_k\) has at least \(q_\mu k/2\) observed labels almost surely eventually for \(k\ge D_\mu\ln n\). To prove this it is enough to use the binomial lower tail for each actual inverse-image dyadic box and the displayed polynomial count: at a fixed \(k\) the failure probability is bounded by \(O_\mu(n(1+\ln n)^{d-1}e^{-c_\mu' k})\). Union over thresholds \(k\ge D_\mu\ln n\) and Borel–Cantelli give the claim. All observed labels are distinct; dyadic boundary issues have probability zero and in any case their preimage boxes stay strictly inside the query balls used to assign them.

Two empirical traces associated to the same box now share at least \(q_\mu k/2\) actual labels. Choose \(\zeta<q_\mu/2\) for the low-overlap bank, so each canonical box is assigned at most once. For a pair-codegree bank choose any fixed pair of its real labels, available eventually since \(k\) grows at least logarithmically; each box can be used at most \(\lambda\) times. Count the boxes to prove (1).

A deterministic finite-stock version of this step needs only the comparable underlying mass for every heavy ball and the actual label count for every indicated canonical box. Independence is a sufficient means of verifying those two count hypotheses, not part of the combinatorial packing argument.

Finally in three dimensions a strong net for arbitrary axis-parallel box traces on the **actual** observed sites at absolute threshold \(q_\mu k/2\) hits every ball we have just handled. The classical Aronov–Ezra–Sharir strong box-net theorem in \(\mathbb R^3\) gives size \(O(1/\varepsilon\log\log(1/\varepsilon))\), with harmless bounded-parameter conventions (see [SIAM J. Computing 39(7), 2010, DOI 10.1137/090762968](https://epubs.siam.org/doi/10.1137/090762968), or [author manuscript](https://www.math.tau.ac.il/~michas/epsrect.pdf)). Apply at normalized threshold comparable to \(k/n\) to prove (2). This is a quantitative bound for the actual singular product-family samples, not merely the earlier qualitative ideal law bound. It uses no coordinate bit assumptions.

## 5. Exact independent controls

The replay has two geometric banks.

1. **Real box cap and product mass bank:** 600 sphere caps of a genuine cubic domain, 591 with centers outside the cube, including coordinate magnitudes up to 141 bits compared with the fixed cube. Integer bisection brackets the actual quadratic axis roots; the inner coordinate box is rounded further inwards. All 4,800 real inner-box corners are strictly inside the true spheres, so their whole boxes are inside by convexity. 96,000 independent true-sphere probes test the outer-box implication, with 4,422 actual hits within their boxes. For two genuinely singular triadic product laws, exact integer cylinder masses test 600 inner-to-outer box comparisons. 1,800 exact rational CDF intervals and contained dyadic intervals verify the quarter-length argument, 600 product ratio checks verify the dyadic mass decrease, and 129 total-level enumeration checks independently verify the binomial box count. These controls include anisotropically small caps from enormous exterior centers.

2. **Real common miniature-ball bank:** 1,715 true good lattice sites in five separated regions, with a fixed surrounding actual unit-lattice stock available for the stencils. The bank of 560 real heavy spheres uses five pairwise disjoint smallest-radius representatives. It verifies 560 actual *whole* miniature-ball containments in removed real spheres. Each assigned small ball contains seven fixed legal surrounding-lattice labels (3,920 actual strict label signs). Grouping the true spheres by the same miniature ball yields 370 groups and 285 pairwise overlap certificates, each sharing those same seven actual labels. This independently tests the physical conflicts that drive the low-overlap or pair-codegree bound. The geometrical bank itself was not forced to be low-overlap; shared groups explicitly demonstrate why a bank with the stipulated low overlap could not have retained all those rows.

The proof is structural for the stated classes. Neither finite replay creates a universal near-linear low-overlap theorem or claims complete solution of the free 3D C1/C2 frontiers.
