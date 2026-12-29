# Unrestricted three-dimensional ball stocks with exact nesting price \(3/2\) by unguarded weighted singleton transfer

This is a genuine free, unguarded construction of arbitrarily large distinct point banks with no pair of nested optimal strong nets at two different thresholds. Their exact two-scale minimax price of nesting is \(3/2\), improving the earlier fixed 24-point \(12/11\) examples. Unlike symmetric cloning of all source sites, the upper transfer here is exact because the chosen weighted-optimum representatives are actual singletons. We also prove a sharp obstruction to simply placing two of these successful banks independently in space and adding their optimum values: a true mixed ball always defeats that attempted high-threshold upper bound. The family below is at linear-fraction thresholds, **not** yet in the polynomial-interior threshold window of C1/v5.

## 1. General weighted singleton transfer: exact upper and lower

Let \(P\subset\mathbb R^3\) have \(M\) distinct labels and a **stable full ball-trace bank**: all its strict open-ball traces persist under sufficiently small independent motions, and every such perturbed one-per-original-label stock has the identical trace bank. Ordinary and lifted general position suffice. Indeed finite strict witnesses preserve all old masks, and the number of affine strict sign chambers in the four-parameter ball-score arrangement is at most \(\sum_{i=0}^4\binom{M}i\); this maximum is attained by the general-position stock. Open-ball traces can be strictified on the finite sample, and any nonempty strict negative ball-score chamber realizes a finite positive-radius ball. Thus both trace persistence and absence of new masks hold. Equivalently use the earlier full-bank stability proof for the explicit stocks below.

Give original site \(j\) a positive integer weight \(w_j\). The weighted coarse threshold \(\tau_r^w(P)\) is the smallest number of original indices meeting every original ball mask of total weight at least \(r\); its selection cost per original index is one. Replace each original site by \(w_j\) distinct labels in a sufficiently small cloud around it, keeping clouds disjoint. If \(w_j=1\), retain exactly the original point. All clouds may be chosen in the common full-bank stability tolerance, and all strict old trace witnesses preserve their whole-cloud incidences. In particular the lower inequality
\[
                            \tau_r(P')\ge \tau_r^w(P)               \tag{1}
\]
holds by mapping any actual strong net to its occupied original indices.

Suppose a weighted optimum \(S_r\) at the threshold \(r\) consists solely of singleton original indices, \(w_j=1\) for \(j\in S_r\). Then these actual singleton marks also form a true \(r\)-net on the expanded stock. To see this, assume an actual ball misses all of them. For each cloud touched by the ball choose one representative inside it; for every untouched cloud choose any representative, necessarily outside. This one-per-cloud representative stock is in the full-bank tolerance. The complete mask of touched original indices is therefore an **actual old ball trace**. It has total weight at least the number of original expanded labels hit by the ball. If that number is at least \(r\), this old weighted-heavy trace must hit \(S_r\), contradicting the fact that every singleton mark in \(S_r\) was truly missed. Thus
\[
                            \tau_r(P')=\tau_r^w(P)                  \tag{2}
\]
when a singleton-supported weighted optimum exists.

This exact upper argument works with arbitrary actual partial clouds; it never discards their mass, and requires no guard labels, no endpoint marks, and no assumption about how many clouds a missed ball cuts. It is distinct from the earlier uniform/weighted approximate microcloud bridge.

If the property holds at two thresholds \(r<s\), and the old weighted optima at those thresholds have no nested pair, then neither do the actual expanded optima. Indeed projecting both sets to occupied original indices preserves inclusion; their projected cardinalities must equal the respective weighted minima by (1)-(2), because any repetition within a cloud would give a smaller weighted net. A nested actual optimal pair would therefore contradict the original weighted optimum enumeration.

## 2. Two explicit independent weighted source banks

Take each of the already published true integer seed-9 and seed-12 24-site stocks (earlier dot-research/abc/2026-12-29T0700Z/C1/dyadic24). They are in affine and lifted general position and each has exactly 12,951 ordinary open-ball masks. Coordinates are included in the replay; the label convention is bits numbered from zero.

In both stocks choose the following eleven **singleton** indices, and give each of the other thirteen indices a common weight \(t\). Use any integer \(t\ge25\).

| stock | singleton bitmask \(L\) | singleton indices |
|---|---:|---|
| seed 9 | 15174696 | 3,5,10,11,15,16,17,18,21,22,23 |
| seed 12 | 5090208 | 5,7,8,9,11,13,15,16,18,19,22 |

The total expanded population on either stock is \(N=13t+11\). Use the thresholds
\[
\begin{array}{c|cc}
  & r & s\\ \hline
\text{seed 9} & 8t+6 & 11t+6\\
\text{seed 12}& 8t+7 & 11t+10 .
\end{array}                                                       \tag{3}
\]
For each old trace \(T\), let \(h(T)\) and \(l(T)\) count its thirteen possible heavy indices and its eleven singleton indices. Its true weight is \(t h(T)+l(T)\). Since \(t\ge25\), ordering and comparing trace weights is precisely lexicographic on the integer pair \((h,l)\); the small additive parts are all less than \(t\). The replay may therefore evaluate these two thresholds by the fixed surrogate score \(25h+l\) and their values at \(t=25\); this proves the source table for **all** integers \(t\ge25\), not just the replay sizes.

The complete weighted optimum masks from the independent exhaustive scan are:

| stock | all minimum masks at \(r\) (size 2) | all minimum masks at \(s\) (size 1) |
|---|---|---|
| seed 9 | 4100, **8421376** | **262144** |
| seed 12 | 9, 131076, **262656**, 4194308 | **32** |

Bold masks are composed entirely of singleton indices. In each row the high-threshold optimum is unique and is not a subset of **any** of the low-threshold optima, including the ones that select a heavy original index. Thus (2) proves the exact actual expanded sizes
\[
                               \tau_r=2,\qquad \tau_s=1,           \tag{4}
\]
and no nesting pair of original optimal nets, on free distinct three-dimensional point samples of sizes \(13t+11\to\infty\).

The exact two-threshold minimax price of nesting is \(3/2\): a smaller ratio would force low cardinality two and high cardinality one, which is impossible. For the upper bound retain the singleton high optimum by itself, and at the low threshold take the union of it with the designated singleton low optimum. This is an actual low net of size three containing the actual size-one high net.

The construction needs no extra sentinels, guard geometry, forced marks added outside the source, or independent abstract copies. The original selected singleton labels are ordinary original data points with exactly the same selectable status as all other labels. All other sites are distinct tiny near-clones. For a uniform family at arbitrarily large \(t\), choose cloud radii tending to zero with the largest cloud size, or simply fit any finite population of distinct clones inside the fixed strict trace-bank tolerance. The earlier actual 24-site stability tolerance gives an explicit scale \(2^{-96}\) for independent representative motion; the replay uses displacements far smaller than this. One may use any desired tiny rational clouds, including generic perturbations, because the argument only uses representative stability.

The thresholds in (3) satisfy \(r/N\to8/13\) and \(s/N\to11/13\), so this is an arbitrarily large **constant-inverse-fraction** nesting obstruction, not a claimed full-logarithm lower bound in the polynomial threshold window. In particular putting multiple spatial copies together would require an additional mixing argument; the next section shows why the obvious such argument fails.

## 3. A true obstruction to unguarded additive copying of the new high optimum

Consider two similarity copies of either of the above expanded stocks, positioned as desired, with their tiny clouds retained. Let \(q_1,q_2\) be the two respective unique high singleton marks, distinct. The high threshold \(s\) is the same as in (3). Suppose the selected local strict witness balls have been made independent so that each copy's required local traces hit no other copy, as in the standard separated-copy lower transfer. Then any global high net with just two labels would have to use \(q_1,q_2\): each copy needs one local mark, and mapping that mark to the original weighted trace bank forces the unique high singleton. We prove this two-mark set fails globally for **every placement by similarities**, not only for an unlucky separation direction, provided the clouds are sufficiently small relative to that fixed placement.

Take the line through \(q_1,q_2\). In each copy at most one heavy original source center is collinear with its singleton mark on this line (ordinary general position). Thus of the twenty-six heavy original centers in the two copies, at least twenty-four are off the line. Choose an affine plane through the line generically among planes containing it, avoiding every one of those off-line centers. One side contains at least twelve heavy source centers. With sufficiently small actual clouds each such entire heavy cloud of \(t\) labels remains strictly on that side. A very small displacement of the plane toward its chosen side strictly excludes both marks and keeps all these entire clouds. On the finite data, approximate this strict oriented halfspace by a sufficiently large actual open ball (equivalently use its affine score and subtract a sufficiently small positive coefficient times \(\|x\|^2\)). It misses both marks and hits at least \(12t\) labels. Since \(t\ge25\), this strictly exceeds either high threshold in (3). Hence the additive high-upper transfer of the two copies **always fails**, even though the independent local-ball lower constraints hold.

The same argument applies to \(B\ge3\) independently witnessed copies whose singleton marks all lie in a common affine plane. Each copy has at most two heavy source centers on that plane besides its singleton mark (no four source sites coplanar), so at least \(11B\) heavy clouds are off the plane. One side contains at least \(\lceil11B/2\rceil\) entire heavy clouds, which is already greater than eleven for \(B\ge3\). Move the plane slightly to miss every selected singleton and realize the strict side by one actual ball. Thus any such coplanar-center union with singleton marks cannot have the desired additive global high optimum \(B\). This includes all collinear-center strategies.

This obstruction does not rule out a carefully constructed noncoplanar outer geometry with many copies, where both orientations of a common plane are not available. It is a strong reason not to multiply the new \(3/2\) example into the polynomial interior window by merely assuming independent local-ball lower bounds imply independent upper optima.

## 4. Exact independent physical replay

The source optimum replay reconstructs all 12,951 physical ball masks of each source by exact integer lifted quadruple cofactor computations and the 16 local chamber choices. It directly checks every original candidate mask of size zero, one, or two against the actual weighted-heavy old traces. The low/high optimum lists in §2 follow without relying on a heuristic set-cover solver: seed 9 has 2,941 and 435 heavy source masks respectively; the two scans perform 58,431 and 1,830 mask-hit comparisons. Seed 12 has 3,288 and 302 heavy masks and 78,300 and 1,565 comparisons. In particular every claimed singleton-supported optimum is verified by the actual old trace family.

For \(t=25,101\) the replay also constructs two and three genuinely separated copies using actual rational coordinates, signed-coordinate rotations, huge translation offsets \(2^{42}\), and clone displacements at scale \(2^{-140}\) (within the existing strict trace stability tolerance). The original witness parameters of the source construction are bounded well below the separation of these copies, so their local lower witnesses remain isolated. It constructs finite-radius mixed balls by exactly the displaced-plane method of §3, with two or three prescribed marked singleton labels verified strictly outside. For example, at \(t=101\), the seed-9 two-copy ball hits 1,529 labels versus the high threshold 1,117, and the seed-12 two-copy ball hits 1,424 versus 1,121; the three-copy mixed balls hit 2,234 and 2,544, respectively. All scores are checked on their original actual rational labels. These are unguarded finite physical mixed-ball witnesses, not abstract mixed trace assumptions.

The exact singleton transfer itself is a proof valid for all sufficiently tiny clouds at every integer \(t\ge25\), not an exhaustive enumeration over an increasingly large expanded stock. The complete candidate enumeration on the 24 original labels and the representative-bank argument are what certify its actual upper as well as lower optimum.

Dependencies: earlier physical dyadic 24-site optimum and strict trace-bank certificates, the standard strict whole-cloud lower transfer. This note provides a true free lower-ratio family at constant inverse fraction and a separate sharp two-copy upper-transfer obstruction; the general v5 polynomial-window and same-sample full-logarithm questions remain open.
