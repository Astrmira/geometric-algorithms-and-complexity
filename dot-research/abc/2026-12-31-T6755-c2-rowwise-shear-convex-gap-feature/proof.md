# C2: arbitrary rowwise quadratic shear, convex effective-curvature gaps, and a scoped common-feature counting reduction

## 1. Model and useful theorem
Use actual physical ball rows in one normalized cube |x|,|y|,|z|<=1:
\[
 f_i(p)=z-\alpha_i x-\beta_i y-\kappa_i Q(p)-\tau_i>0,\qquad Q(p)=||p||^2,
\]
with |\alpha_i|,|\beta_i|<=2 and 0<\kappa_i<=1/6. Every actual row has <=K stock hits. Every pair of distinct stock labels occurs together in at most lambda actual rows. Let row i have a marked subset of real hit labels and a nonempty closed shear interval I_i contained in [-1/32,1/32] (it may be a singleton). Suppose for every marked p of row i, every competitor j also marking p, j≠i, and every t in I_i, there is a convex combination of actual i-hits excluding p and **actually missing** row j with:
* exact barycenter of (x,y-t Q) equal to that of p;
* true Euclidean squared variance about p at least rho², for fixed rho>0.

This is exactly the competitor-exclusive premise furnished rowwise (if not globally) by c2_rowwise_common_quadratic_shear_brackets under its shallow near-line dispersion/deletion conditions. Here no shear is shared across different rows.

Define for each real label p and real |t|<=1/32 the lower envelope of its marked incident rows:
\[
 l_p(t)=\min_{j:p\text{ marked in }j}(\kappa_j+\beta_j t),\qquad
 g_{i,p}(t)=\kappa_i+\beta_i t-l_p(t)\quad(p\text{ marked in }i),
 \qquad G_{i,p}=\max_{t\in I_i}g_{i,p}(t).
\]
The gap g is a genuine nonnegative convex piecewise-affine function (maximum of differences of affine lines). It is defined on the original marked bank before further stock grouping.

For any fixed shear palette T (finite, including arbitrary real choices, and each |t0|<=1/32) and D0>=1 fixed, call a row **palette-good** if for at least one t0 in T it has at least L_{\epsilon,rho,D0} marked labels satisfying
\[
                    g_{i,p}(t_0)\le D_0 G_{i,p}.                 \tag{1}
\]
Then the total number of palette-good rows is
\[
                O_{\epsilon,rho,D_0}(|T|\lambda N^{1+\epsilon}(1+K)^2).
                                                                \tag{2}
\]
Crucially it does **not** require any actual bracket at t0, nor t0 in I_i. The exact geometric brackets may all need other, individually chosen shears. The fixed palette is only a palette of common **feature maps** tested through the scalar effective-curvature gap. In particular it suffices if t0=0 has its gap no more than constant times the actual maximum effective-curvature gap over I_i; the true row-specific shear can repair raw (x,y) barycenters even though the final feature map has zero shear. This is a substantial extension of the previous common-shear counting theorem, but remains conditional on (1).

For palette-bad rows and a palette containing the two outer endpoints ±1/32, there is a precise remaining convex-envelope obstruction. If a row has at least L marked labels but is not good, its I_i avoids the palette entirely. Thus it lies in one open consecutive palette gap (a,b). All but at most 2L of its marked labels satisfy simultaneously
\[
                   g_{i,p}(a)>D_0 G_{i,p},\qquad
                   g_{i,p}(b)>D_0 G_{i,p}.                     \tag{3}
\]
For each such label p there are two genuine shared-hit competitor rows j_-,j_+ with
\[
          \beta_{j_-}>\beta_i>\beta_{j_+},
\]
whose effective-curvature lines cross in [a,b], and whose gap differences against row i decrease/increase from the endpoints into I_i. This is a two-sided **actual competitor switch** in the parameter plane. It is not an assertion of an approximate intersection of fitted geometric slopes. The precise inequalities are proved below.

Local shared-label visibility intervals can be arbitrarily numerous even for actual ordinary balls and point-pair codegree lambda=1 (Section 5 gives a fully physical construction). Thus the remaining switches cannot be charged by bounding the count per individual label by an absolute constant. Global coupling across the many marks of each row remains necessary. This packet does not claim the full precision-free low-codegree near-linear result.

## 2. Real margin from rowwise shears
For fixed i,p,t in I_i take the actual minimum-effective-curvature competitor j attaining l_p(t). If it is the own row, gap zero and strict own score suffices. Otherwise use its true exclusive bracket. The comparison of c2_quadratic_projection_shear_curvature_anchor, Section 1, is pointwise and does not require t to have been fixed across the bank: one uses exactly the same t for the **two scores in this one comparison**, even if j's own feasible interval is completely unrelated.

In detail let k_i(t)=\kappa_i+\beta_i t. Matching the sheared barycenter gives Delta x=0, Delta y=t R where R=mean(Q)-Q(p). Write h=mean(z)-z_p, V=true centered variance, D=1-2p_y t. The exact quadratic identity is D R=V+2p_z h. Thus for each compared row l the averaged score is
\[
 \overline f_l=f_l(p)+(D-2p_z k_l(t))h/D-k_l(t)V/D .
\]
The positive coefficients D-2p_z k_l lie in [1/4,2] under the stated normalizations. The i-averaged score is positive and j-averaged score nonpositive because the exclusive bracket uses actual misses. Both p scores are positive. Rearranging and subtracting as in the earlier exact comparison yields
\[
           f_i(p)>\frac{\rho^2}{2}\big(k_i(t)-k_j(t)\big)
                  =\rho^2 g_{i,p}(t)/2 .
\]
This holds for every t in the closed feasible I_i, with the same original physical f_i(p), and g is continuous. Its maximum is attained; evaluating at one maximizing t gives the strict real margin
\[
                           f_i(p)>\rho^2 G_{i,p}/2 .            \tag{4}
\]
No approximation or interpolation of actual signs was used.

## 3. Common feature counting despite different actual bracket shears
Fix one t0 in the palette and the rows assigned to it by (1). Put k_i^0=\kappa_i+\beta_i t0 and l^0(p)=l_p(t0). These are fixed real scalar anchors per label. Every such retained mark belongs to the exact prefix l^0(p)<=k_i^0. The high-arity rank canonical stock library of c2_exclusive_barycenter_curvature_anchor_affine_witness, or the same scalar grouping of c2_quadratic_projection_shear_curvature_anchor, decomposes each prefix into O_\epsilon(1) canonical stocks of total library mass O_\epsilon(N^{1+\epsilon}). Select a canonical group U retaining a constant fraction of the row's palette-good labels. Let \bar k=max_{p in U}l^0(p), a fixed scalar for the group. For every retained marked p write \Delta=k_i^0-\bar k>=0; then
\[
  \Delta\le k_i^0-l^0(p)=g_{i,p}(t0)\le D_0 G_{i,p},\qquad
  f_i(p)>\rho^2\Delta/(2D_0).
\tag{5}
\]
Notice that the true competitors in (4) may be completely different for different actual t and labels, and need not occur in U. No actual bracket at t0 was invoked.

Now apply the **same common feature map** of the earlier fixed-shear theorem with T=(0,t0,\bar k), namely \Phi(u)=u-T Q(u), and its exact affine recentering on subboxes. It is legitimate because |t0|<=1/32 and |\bar k|<=1/4, so the map recentering matrix M=I-2T u0^T has determinant D_c=1-2u0·T>=1/4. Choose a fixed small cube subpartition with squared local radius r²<=rho²/(64D_0), retaining another fixed fraction. In the centered three-dimensional features W one has exactly f_i=affine(W)-(\Delta/D_c)||u-u0||². The strict halfspace witness
\[
 H_i=f_i+\frac{\Delta}{D_c}(||u-u0||²-r²)
\]
is affine in W, is <=f_i at every actual stock label of the subbox, and by (5) retains every selected mark strictly (if gap zero it is the original strict score; otherwise loss <=4\Delta r²<rho²\Delta/(2D_0)). Thus it has no false positive original ball hits and at most K actual stock hits. Choosing L sufficiently large retains at least two distinct labels after the constant number of group/subbox pigeonholes.

The three-dimensional shallow halfspace trace count O(s(1+K)^2) on s labels and point-pair codegree lambda bound the assigned row count per fixed group/subbox. Sum over that total canonical library stock mass and the disjoint constant subpartition, then over the fixed palette, proving (2). The constants do not depend on numerical precision or the actual individual intervals I_i, but do depend on the fixed gap factor D_0 and palette cardinality as displayed.

If one starts instead only with the robust deletion brackets of the rowwise theorem on original hit inventories of size m=Theta(k), permit a competitor deletion budget ≥ζ k. The directed conflict i→j when j's actual hit inventory contains >ζ k of i's original marks has outdegree O_ζ(lambda) by counting label pairs. Its underlying graph has degeneracy O_ζ(lambda), since every induced subgraph also has bounded directed outdegree. Color O_ζ(lambda) ways to obtain the all-competitor premise in each color, recomputing l_p and g within that color. This costs at most another O_ζ(lambda) in (2) if needed. The user’s target lambda is fixed; these color-separated envelopes are not the ones for the uncolored bank, and no assumption that pair-codegree alone bounds every pair of row intersections is made.

## 4. Genuine two-sided competitor switch in residual palette gaps
If row i has ≥L marks and any t0 of palette lies in I_i, then all marks obey (1) (since G is the maximum), so it is good. Otherwise I_i is contained in an open palette gap (a,b), and if not good, fewer than L marks can be good for a and fewer than L for b. This yields (3) for all remaining marks. Select actual j_- attaining l_p(a), j_+ attaining l_p(b). The difference lines
\[
 d_-(t)=k_i(t)-k_{j_-}(t),\qquad d_+(t)=k_i(t)-k_{j_+}(t)
\]
satisfy d_-(a)>D_0G, d_+(b)>D_0G, while both are <=G on I_i. For D0>=1, the strict endpoint inequalities imply d_- has negative slope and d_+ positive slope. Hence beta_j_->beta_i>beta_j_+. For D0>1, any t in I_i also gives the quantitative bounds
\[
 \beta_{j_-}-\beta_i>(D_0-1)G/(t-a),\qquad
 \beta_i-\beta_{j_+}>(D_0-1)G/(b-t).
\]
When G=0 these slope differences are still strictly positive by the endpoint argument, though the displayed numerical lower bounds reduce to zero. Both competitors actually mark p and are different from i. Since j_- minimizes at a and j_+ at b, their distinct-slope lines have a unique crossing in [a,b] (possibly an endpoint if there is an exact tie). Thus (3) forces an actual lower-envelope switch, not merely two arbitrarily different row shear choices.

If G=0 for a mark, the whole I_i lies in the visibility interval where row i attains the minimum. A single label may have many disjoint visible line segments. The next construction shows there is no uniform per-label count bound even with all the actual exclusive brackets and lambda=1. Consequently charging (3) requires global structure of many marks per row, not a per-label constant based solely on true local variance.

## 5. Exact real adverse switch bank (all ordinary balls)
For any M>=2 choose distinct evenly spaced rational scalars t_i in [-1/128,1/128], with separation d>0. Put
\[
 \kappa_i=1/64+t_i^2,\qquad \beta_i=-2t_i,\qquad\alpha_i=0,\qquad
 k_i(t)=1/64+t_i^2-2t_i t .
\]
These affine lines are tangents of the concave quadratic 1/64-t²; at own t_i every other line is higher by (t_j-t_i)². More generally on the disjoint I_i=[t_i-d/8,t_i+d/8],
\[
        k_j(t)-k_i(t)=(t_j-t_i)^2-2(t_j-t_i)(t-t_i)\ge3d^2/4
                 \quad(j\ne i).
\]
They all obey the small-curvature and slope bounds of Section 1.

Use a single common stock label p=(0,0,0), and for each i four private endpoint labels as follows. At either endpoint t of I_i set s_i(t)=k_i(t)+d²/4, Q_t=1/(16+t²+s_i(t)²), and take
\[
                  q^\pm_{i,t}=(\pm4Q_t,\ t Q_t,\ s_i(t)Q_t).
\]
These are true rational points, with exact Euclidean squared norm Q_t (by substitution), |x|<1 and small y,z. Choose a common positive rational δ<min_t Q_t d²/4 and all tau_i=-δ. The actual normalized powers satisfy:
* f_i(p)=δ>0 for every i;
* f_i(q^\pm_{i,t})=Q_t d²/4+δ>0;
* f_j(q^\pm_{i,t})=Q_t(s_i(t)-k_j(t))+δ<=-Q_t d²/2+δ<0 for j≠i.
They are all ordinary real balls, since \kappa_i>0 and the completed-square radius squared is ||c_i||²+δ/\kappa_i>0.

At shear t the symmetric q^\pm pair matches p in (x,y-tQ) exactly, with true variance Q_t>1/17. Mixing the two endpoint pairs gives every shear in I_i with exact barycenter: the ratio of weighted y mean to weighted Q is a continuous weighted mean of the two shear endpoints, and variance remains bounded below. Every bracket for this p uses only actual i-exclusive endpoints missing all other rows. Mark p in every row. Since every other label is private to one row, every pair of distinct stock labels has codegree exactly at most 1. All marked p gaps G_i,p vanish, and every row's effective-curvature line is the unique lower-envelope line on the interior of its own I_i. A fixed finite palette can miss arbitrarily many such disjoint real visibility intervals by taking many closely spaced t_i; away from a row's visibility interval its gap is positive. This gives a genuine adverse local competitor-switch control under unbounded precision.

This bank has N=4M+1 labels and just one universally shared marked label per row, so it has linear M and does **not** witness superlinear low-codegree incidence with many marked hits per row. It deliberately isolates the local failure: no per-point constant bound on the number of distinct factorized envelope minima can follow solely from local true exclusive shear brackets. Any positive full-bank charging must use the many distinct true marks/dispersion in a row rather than this false local shortcut.

## 6. Exact replay
The companion check.js checks these exact ordinary-ball banks for many M, all actual powers including off-row misses, Euclidean variances, effective-line differences, full endpoint and mixed shear barycenters, lambda=1, and actual palette-gap/sandwich switches. It also independently checks (4)--(5) and the target common-feature flattening on earlier fixed-shear-like real positive-gap cases where the comparison's actual shear differs from t0. The finite replay is not the proof of (2) or of a general all-bank endpoint.
