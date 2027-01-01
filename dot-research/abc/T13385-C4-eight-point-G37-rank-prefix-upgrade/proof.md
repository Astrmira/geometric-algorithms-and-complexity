# C4 exact additive G37 upgrade

## Theorem

For the original eight-site strict complete-pair two-coaxial-metric problem, the new global bound is

**37 < g8* < 39.80147061.**

The upper witness is the unchanged T2300 strict actual stock. The lower bound combines the original seven-orbit/1,057-order coverage corpus (the previously frozen G33 manifest, SHA-256 fa76e5a0999dd405f9532cfdb704b20eaa774898d1ff340fca09d20b88c1995d) with the present exact strengthening of the only coarse G37 hole, class 0/order 63. Every one of the other 1,056 charts already has a verified rational logarithmic lower bound strictly greater than log37. No new orbit classification is assumed. This is a statement about all actual stocks meeting the original hypotheses, not the optimum of one numerical realization.

This is an additive supplement to the complete G36 rank-prefix tree (manifest SHA-256 fe0a45e8359af0a7e28f0e77fccdc0a65101ce8e18e9d0d45948a8af7d44d78b). Its geometric and rank-order proof remains unchanged. The original 49 root max-gap choices and 74 exact complete branch nodes are reused with precisely their previous 278 leaves. Of those, 209 exact objectives already exceed log37; 69 leaves are replaced by newly verified positive rational dual certificates with the identical rank-prefix hypotheses. There are no new branches, exclusions, or missing cases.

## 1. Adaptive entropy, not a new necessary hypothesis

The previously frozen full flag system has 9,584 actual signed positive-minority sum identities for the remaining projection chart. If a positive relation exp(t)=sum_i exp(t_i) holds for real log magnitudes, the weighted arithmetic-geometric mean gives

sum_i p_i t_i - q t <= -[q log q - sum_i p_i log p_i],

where p_i are any nonnegative integers, q=sum_i p_i>0, and terms with p_i=0 are omitted. There is no requirement that the weights be the same at different leaves. The frozen G33/G36 supports used only a small subset of the full flag relation tangents. This upgrade generates additional exact rows from the same actual identities, selected separately in each rank region. All actual identities, signs, determinant and interval logs, scaling constraints and conservative rational log brackets are exactly as in the previously proven full flag and G36 models. The optimizer served only to propose useful positive integer weights and support sets; the final standard-library checker rebuilds each tangent with its exact rational entropy bound.

## 2. New product-of-interval ratio upper rows on rank cones

Let P be a fixed partial descending adjacent-gap prefix for one axis, and let H range over its allowed nonempty upper level sets as described in the prior G36 proof. Any rank-compatible positive vector g has nonnegative layer-cake coefficients d_H such that g_j=sum_{H containing j} d_H.

For an adjacent-gap interval I, g(I)=sum_H |I intersect H| d_H. For any two intervals I1,I2 (possibly equal), the product g(I1)g(I2) is a homogeneous quadratic polynomial with nonnegative integer coefficients in the d_H. For a diagonal monomial d_H² its coefficient is c1(H)c2(H); for distinct H,J the coefficient of d_H d_J is c1(H)c2(J)+c1(J)c2(H), where c_a(H)=|I_a intersect H|.

Let P(d),Q(d) be any two such products, with coefficients p_alpha,q_alpha. If some p_alpha>0 has q_alpha=0, this coefficientwise argument supplies no finite bound. Otherwise

P(d) <= C Q(d),  C = max_{alpha:q_alpha>0} p_alpha/q_alpha.

This is a direct coefficientwise inequality for d_H>=0; unlike the degree-one layer-cake ratio proof it need not be sharp, and no sharpness is claimed. Positivity of all actual gaps makes the physical Q(d)>0. Taking logs yields an exact necessary four-gap linear inequality

log g(I1)+log g(I2)-log g(J1)-log g(J2) <= log C.

The program enumerates the finite H for the designated prefix, recomputes every degree-two coefficient, requires all positive numerator coefficients to have positive denominator coefficients, and verifies the claimed positive rational C is precisely the maximum coefficient ratio. It derives the conservative integer-millionth log upper bound from the exact atanh series bracket. No sampled coordinate evaluation, nonlinear relaxation, or floating-point inequality is trusted. This argument works in either axis independently and includes repeated intervals and ties in the rank prefix.

Three such product rows occur in the active supports of the final 69 overrides (one in one leaf, two in another); the separate experimental local packet for another prefix is not needed for global coverage.

## 3. Exact certificate reuse and reconstruction

A branch certificate is a positive weighted combination of necessary log inequalities. It can be reused in another branch only if all its rank-dependent rows are valid there (in our checker: literally present among the exact reconstructed base rows for that new prefix). All adaptive positive-sum tangents remain universally necessary in this fixed projection chart. Thus transfer does not use a numerical approximation or geometric similarity between branches.

The data encode 23 overrides of type 2 (transferred exact supports), and 46 of type 3 (new adaptive positive-sum and optional interval-product supports). For every selected leaf the verifier reconstructs the full previous coarse/geometry/rank row bank plus precisely the selected adaptive flag and product rows. It checks all new rows are actually in the final support. It solves A^T w=-e_gamma by sparse exact rational elimination, checks every supplied free variable is precisely one free basis coordinate, every resulting weight is positive, all coefficient cancellations are exact, and the resulting objective is exactly the recorded rational number. The objective is compared to a rigorously rounded upper bound on log37. Dummy log slots and all wall cap constraints are handled identically to the G36 checker.

The complete replay uses the same 278 leaf regions, 72,566 positive rational weights overall, and 5,163 selected adaptive flag rows counted per leaf; 3 selected product rows. Exact native checks of all 11 new data parts and the previous 22 G36 parts have succeeded separately, as has the full 352-node traversal with the override substitution. The minimum exact log lower is recorded in the manifest; its exponent has numerical display 37.011244927926896. Therefore a uniform strict bound greater than 37 holds on this entire necessary order chart.

Combining with the already independently verified exact G37 coarse support cover of the other 1,056 orientation/order cases establishes the displayed strict lower bound on g8*.

## 4. Replay and scope

Stage the previous complete G36 rank-prefix packet and the present upgrade packet in separate directories. Run

    python3 -B check-tree-g37.py OLD-RANK/manifest.json NEW/manifest.json

for a full exact replay. Specify --overrides-only only when the old G36 weights have independently been replayed, or --coverage-only for the non-algebraic complete-tree check. Individual 0-based override part indices also support parallel exact replay. A full replay checks all old and replacement weights, the exact leaf objective comparisons and all data hashes.

The independent combined global entry point, using the original full 57-part G33 corpus for the other 1,056 orders, is

    python3 -B check-global-g37.py OLD-GLOBAL/manifest.json OLD-RANK/manifest.json NEW/manifest.json

(optional class indices after those arguments). Global proof uses complete seven-class coverage, not a single class check. Nothing here proves g8*>=38 or an exact minimum. Earlier G36, class0 actual <67, and original upper <39.80147061 retain their exact scopes. All research paths concerning B2, NP, Q2, and Q7 are untouched.
