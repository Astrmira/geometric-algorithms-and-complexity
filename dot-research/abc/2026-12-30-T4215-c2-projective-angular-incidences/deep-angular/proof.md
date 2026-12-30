# Precision-free deep-angular incidence count at a common actual or fixed radial anchor

A partial step on the lacunary-chain alternative of the dispersed-cube ownership theorem. Unlike the exact angular-window reduction for a direction-conditioned radial comb, this count needs **no directional general position, dependence constants, radial lacunarity, or precision assumption**. It covers only rows with enough interior radial hits of genuinely deep angular sign. The extremely shallow angular rows are not eliminated.

## 1. Fixed anchor and true ball powers

Fix any point o and a finite physical stock \(P\) of N distinct labels. Apart from a possible actual label at o, write every point as
\[
x_i=o+\rho_i d_i,\qquad \rho_i=\|x_i-o\|>0,\quad \|d_i\|=1,
\]
ordered by nondecreasing \(\rho_i\), breaking equal-radius ties once. Directions need not be distinct.

Consider an open ball avoiding o (including o on its boundary), with some hit labels. Its true outside-positive power has the form
\[
f_i = D+\rho_i B\cdot d_i+\rho_i^2,\qquad D=\|c-o\|^2-r^2\ge0,\quad B=2(o-c).
\]
Here \(B\ne0\) for a positive-radius ball avoiding o. Write \(g=B/\|B\|\). Every hit obeys both
\[
D/(\|B\|\rho_i)<1,\qquad \rho_i/\|B\|<1
\]
because the remaining terms are nonnegative and \(-g\cdot d_i\le1\).

Let \(\rho_-\), \(\rho_+\) be the smallest and largest actual hit radii. For every stock point in the central radial window
\[
\tag{1}
F\rho_-\le\rho_i\le\rho_+/F
\]
with \(F\ge2\), whether it was a hit or a miss, the two non-angular normalized terms obey
\[
\frac{D}{\rho_i\|B\|}<1/F,\qquad
\frac{\rho_i}{\|B\|}<1/F.
\tag{2}
\]
Hence any direction with \(g\cdot d_i<-2/F\) in this window has strict actual negative power.

Choose a fixed Euclidean \(1/F\)-net on the unit sphere of the normal g's with \(O(F^2)\) directions (greedy separated spherical-cap packing proves this, no arithmetic assumption). Round each query's g to one of these \(\hat g\) with \(\|g-\hat g\|\le1/F\). Define its **fixed filter**
\[
P_{\hat g}=\{i:\hat g\cdot d_i<-3/F\}
\]
in the common radius order. In the central window (1), every passing label has \(g\cdot d_i<-2/F\), hence is an actual hit. Conversely every central label with **deep angular sign** \(g\cdot d_i<-4/F\) passes the filter. This is an inclusion, not an exact reconstruction of all hits; missed shallow labels need not pass.

## 2. Incidence count by consecutive pairs in the fixed filters

Suppose the physical ball family has point-pair codegree at most fixed \(\lambda\) on the original labels. For a fixed \(K_*\ge2\), count rows having at least \(K_*\) deep angular hits within (1). The corresponding filtering and window give a genuine included subset of at least \(K_*\) labels. This subset is contiguous in the fixed filtered radius list \(P_{\hat g}\): a radius interval includes all intervening equal-rank labels, so arbitrary fixed order of ties causes no failure.

Every such included interval has at least \(K_*-1\) consecutive label pairs in the fixed filtered list. Each actual pair belongs to at most \(\lambda\) original balls. Summing over all the rows assigned to a given rounded direction \(\hat g\) therefore gives at most
\[
\lambda(|P_{\hat g}|-1)/(K_*-1)
\]
such rows, interpreted as zero if the filter has fewer than two labels. Summing over the \(O(F^2)\) available filter directions,
\[
\tag{3}
M_{\rm deep}=O\left(\frac{\lambda NF^2}{K_*-1}\right).
\]
Distinct filter intervals are not separately assumed; duplicate intervals are paid by the actual codegree. No shallow trace count or VC bound on the filter family is required.

For any fixed requested ε>0, taking F a sufficiently small positive power of n with \(N\le n\) makes this near-linear in n. In particular in a common-anchor family of many superlinearly numerous low-codegree rows, almost all rows must have fewer than \(K_*\) genuinely deep angular hits in their central window.

If o is an **actual common label**, rows containing o can be handled separately when they have at least k≥2 stock hits: each of the other labels belongs to at most \(\lambda\) such rows by codegree of its pair with o. Hence this subfamily has size at most \(\lambda(N-1)/(k-1)\). If o is only a fixed auxiliary geometric point, the latter argument does not follow and no such bound on anchor-containing rows is claimed.

## 3. Implications and limitations for radially lacunary rows

For an extracted radially lacunary chain about the same anchor with consecutive radius gaps at least F, all interior chain marks after the first and last are in (1), even if the actual ball has additional hits outside the chain. Thus (3) disposes of the deep-angular part of this model without the generic finite-direction condition of the earlier exact radial-window theorem. Any remaining such chain has most of its internal hit directions in the thin horizon band
\[
-4/F\le g\cdot d_i<0.
\]
This is a genuine structural reduction to an angular shallow regime, not a claim these shallow labels can be added to the fixed filter or that their radial order is an exact hemisphere window.

The earlier exact alternating true-ball countercontrol in T2405 is consistent: its directions shrink extremely close to a tangent great circle and are correlated with its radii, so choosing the scale ratio arbitrarily large does not force deep angular hits. We can even make its angle magnitudes much smaller than \(1/F\), and all its many alternating hits then fall into this remaining shallow class. The present method also presupposes a common anchor o for the group of rows; the row-by-row lacunary extraction theorem chooses possibly different anchors, whose conditional coding has not yet been bounded. It does not prove the full precision-free low-codegree conjecture in main note 103.

## 4. Exact controls

The replay checks real rational ordinary balls and real rational stocks at very large radial ratios and at tied/comparable radius levels. It verifies the normalized residual inequalities, every actual filter interval's genuine inclusion in the true ball, and the inclusion of deep angular hits into the filter. Another exact bank exhibits the alternating horizon-scale stock, whose true signs remain strict while all hit angles are too shallow to count. The six rational stocks total 864 actual labels, 12,960 true Euclidean power comparisons, 90 hit-extremum checks, 13,680 exact normalized residual checks, 2,268 included filter labels, 2,220 deep-hit inclusions, 75 true contiguous filter intervals, and 25 codegree pair budgets. The independent three alternating controls have 36 strict actual labels and 12 true central radial hits in the shallow band. The proof counts true consecutive pairs, not rounded signs.
