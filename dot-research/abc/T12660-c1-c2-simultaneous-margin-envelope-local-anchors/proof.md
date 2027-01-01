# C1/C2: simultaneous cancellation envelopes and local-anchor partitions

This is an operational corollary of packet 231's adaptive robust polynomial/signomial theorem. Crucially, the subrange boxes there use fixed charts independent of the margin parameter gamma. Therefore one does not have to construct a different net at every cancellation scale. A single strong net can control the entire tail of relative margins simultaneously, even when each query chooses its useful gamma after seeing the net. The same principle permits an arbitrary fixed partition of the point stock with a different origin on each block, without paying the number of blocks in the label budget.

## 1. The cancellation envelope

Use a fixed d=2 or 3 and fixed polynomial/signomial exponent dictionary as in 231. For a query and a true positive label define its relative margin

rho_q(p) = f_q(p) / sum_(alpha) |c_alpha(q) p^alpha|  in (0,1].

On boundary labels admitted by a closed physical convention set rho=0; these never count as robust and cause no problem. Let

N_q(gamma) = #{actual labels in q with rho_q(p)>=gamma},
Lambda_q = sup_(0<gamma<=1) gamma^r N_q(gamma),   r=d-1.

The supremum, if positive, is a maximum at one of the finitely many positive label margin values: between them the count is constant and gamma^r increases, while the robust convention includes equality at the endpoint. For the empty positive set put Lambda_q=0.

**Theorem.** For any h>0 there is one common strong net of physical labels of size

O_A( min{N, (N/h)[1+ln ln(4N/h)]} )

for 1<=h<=N (use the whole stock if h<1, and the empty net if h>N), which hits every query with Lambda_q>=h. It works simultaneously for all gamma, not only a fixed finite palette of gamma thresholds. No numerical margin lower bound on all stock/query pairs is required. The constant depends only on the fixed exponent dictionary.

To see it, recall 231: for every query q and chosen gamma>0, all its gamma-robust labels are covered by at most C_A gamma^(-r) true-positive box pieces in the finitely many fixed log-coordinate charts of fixed sign groups. Neither the chart directions nor chart count depend on gamma, adaptive depth, or query parameters. Hence if gamma^r N_q(gamma)>=h, some one of those boxes contains at least ceil(h/C_A) original labels. Build a strong axis-box epsilon-net at this single threshold in each of those fixed charts (Aronov-Ezra-Sharir 3D box theorem, DOI 10.1137/090762968; lower dimensions padded). Summing over constant many charts and disjoint sign groups gives the asserted bound, capped by the whole stock. This one net already hits the selected qualifying box for every q and every useful gamma. It does not require a union over infinitely many robust-code decompositions or a choice of gamma in advance.

The statement uses the full boundary-dimension bound r=d-1 of 231. Its conditional smaller uniform boundary dimension version gives the same result with r replaced by that positive dimension. For dimension zero, an analogous envelope uses the reciprocal of the corresponding O(1+ln(1/gamma)) code factor.

## 2. Quantitative necessary cancellation tails and moments in a full-log-hard residual

Specialize to physical ordinary 3D balls with one fixed origin as in 229–231. The power is

g(p)=r_ball²-|c|²+2 c dot p-|p|²

and the relative margin on an inside label is g(p)/(|r_ball²-|c|²|+2 sum_j |c_j p_j|+|p|²). This is the same actual sphere-power cancellation measure as before; denote it rho. Here the envelope exponent r=2 (distinct notation from the ball radius).

Let an actual family of k-heavy ball traces have minimum hitting size at least c R ln R as R=N/k tends to infinity, with c>0 fixed. As the stock itself is a net of size N=Rk, this entails k>=c ln R for sufficiently large R. Choose any function lambda(R)->infinity sufficiently slowly that

t_R = lambda(R) ln ln(4R) / ln(2R) ->0,

and put h=t_R k. Then h eventually exceeds one, h/k=t_R, and the theorem of §1 supplies a common net of size

O( (R/t_R)[1+ln ln(4R/t_R)] ) = O(R ln R / lambda(R))
                                                 = o(R ln R).

Here ln ln(R/t_R)=Theta(ln ln R) follows directly from the selected t_R, which is at least a fixed inverse logarithm for large R. Remove every ball trace hit by this net. The remaining actual subfamily still requires at least c R ln R-o(R ln R) labels: any net for it together with the removed-family net hits the original family.

For every remaining missed ball q, simultaneously at **every** 0<gamma<=1,

N_q(gamma) < h gamma^(-2).                                     (1)

This is stronger than the earlier necessary statement at one chosen shrinking gamma. The factor h is a common threshold independent of q,gamma. There are no new origin choices or cancellations of possibly negative powers in deriving it; it is simply the contrapositive of the common envelope net.

Let L=|q|>=k be the actual number of hit labels (including any physical closed-boundary labels with margin zero). For any real beta>0 its empirical margin moment satisfies

(1/L) sum_(p in q) rho(p)^beta
 = beta integral_0^1 gamma^(beta-1) N_q(gamma)/L dgamma.

By (1) the tail is at most min{1, (h/L) gamma^(-2)}. Set t=h/L<=t_R. Splitting the elementary integral at gamma=sqrt(t) yields

- beta>2: at most C_beta t;
- beta=2: at most t[1+ln(1/t)];
- 0<beta<2: at most C_beta t^(beta/2).

All these right sides increase with t on the relevant interval (0,1]; hence one may replace it by t_R. In particular for every fixed beta>0 the corresponding average relative margin moment tends to zero on **every** remaining heavy ball of a still full-log-hard family. This is a simultaneous quantitative cancellation necessary condition independent of any particular margin quantile. It concerns the fixed-origin absolute power term sum, not Euclidean boundary clearance or physical sphere radii.

## 3. Disjoint stock partitions with independent local origins

One can use arbitrary local origins without multiplying the label budget by the number of stock blocks, provided the blocks themselves are fixed and disjoint. Let the physical stock P be partitioned into P_1,...,P_m (m arbitrary), and fix one origin o_j for each block. For an actual ball q and a label p in block j compute rho_(q,j)(p) from its translated sphere power at o_j. Define

Lambda_(q,j) = sup_gamma gamma² *
   #{p in q intersect P_j : rho_(q,j)(p)>=gamma}.

Apply the single-threshold fixed-chart box net construction of §1 independently to each block in its chosen local translated coordinates, at the same envelope threshold h. Since block label sets are disjoint, summing their strong box-net costs over blocks yields

O( min{N, (N/h)[1+ln ln(4N/h)]} ),

with the same absolute constants for physical balls. Blocks containing fewer than ceil(h/C) labels can simply be omitted. The reason the constants do not depend on the origin is that translated powers have the same fixed exponent dictionary and the chart list in log coordinates depends only on that dictionary and fixed sign groups. For each block its charts and coordinate mapping are fixed once the origin and stock are chosen.

The union net hits every ball for which any single block has Lambda_(q,j)>=h, and simultaneously controls all local margin scales of every block for every missed query. Unlike the union-of-origin-palette approach (where each origin was applied to the entire N-point stock), this uses additive label sizes and costs no factor m. It can be combined with a fixed spatial tree level, partition of a carrier, or any externally defined cluster assignment; it does not claim that every hard ball has enough robust hits in a common block. If robust labels spread thinly over many independent blocks, the max-envelope criterion may fail, which is exactly a remaining geometric issue rather than a gap in the theorem.

## 4. Scope

This is an analytic/counting corollary of the robust signomial box cover. It gives full simultaneous margin-tail control and a concrete local-anchor extension without introducing other geometry assumptions. It does not improve the free strong-net lower/upper order by itself. Severe cancellation may persist in all useful local frames, and multiple blocks may split relevant hits. No free all-threshold C1 or unrestricted short-bit C2 closure is asserted.

The native control verifies the finite maximum definition of Lambda, the tail bound criterion and the exact integral moment identity for rational dyadic margin distributions. The net guarantee uses 231's proven subtrace cover, not an empirical approximation.
