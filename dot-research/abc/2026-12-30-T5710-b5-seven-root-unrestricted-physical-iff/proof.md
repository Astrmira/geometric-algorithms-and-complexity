# Through seven old roots: the same three geometric conditions are exact, and a suitable cyclic start always gives a generic split

## Theorem

For any simple graph H on at most seven old roots with any prescribed marked circular order in a disk (NO degree restriction), the original actual signed matched-pair planar model without direct old-old comparators admits H exactly if and only if the following already known necessary conditions hold:

1. Every pair of alternating demanded chords has at least one complete switched pairing (four-root completion).
2. No five cyclic roots u,x,v,y,z with uv,xy,xz demands and uy,vz nondemands (pentagon).
3. No induced complete multipartite K_(3,1,1,1) on six cyclic roots whose independent three-root color is alternating.

These are true arbitrary-budget physical necessities by the prior four-root/pentagon and complete multipartite circular-run theorems (T4645 and T1835). The new finite exact sufficiency here is stronger than mere physical realization: for every passing marked stock there is at least one choice of cyclic first root so that the actual stretched-parabola canonical signed chord construction, with some complete permitted assignment of its free bits, is exact. This is a finite result, not a claim that these three patterns suffice for arbitrary-size degree-six graphs or beyond seven roots with no degree bound.

In particular a canonical split that fails at one fixed first root cannot in general be used as a physical infeasibility certificate. Some real degree-six stocks through seven roots explicitly demonstrate this. The canonical stretched geometry has hereditary order on ordered subsets for a FIXED start, but changing which old root is first in the linear parametrization can change the order of intersections (while always preserving the marked cyclic old order).

## 1. Exhaustion of all marked seven-root masks

Label the seven circular old positions 0,...,6, with position 0 initially first in the canonical parabola x_i=4^i,y_i=x_i². There are exactly 2^21=2,097,152 labeled possible demand masks. The primary standalone replay tests all of them, **without any degree filter or cyclic/dihedral symmetry reduction**. For each possible proper crossing use its two exact switched-pair masks. For each five-root subset use every cyclic rotation/reversal of the pentagon pattern. For each six-root subset exclude either alternating parity triple of the displayed complete multipartite obstructions. These are integer bitmask tests: equality of required positive edges and absence of all prescribed forbidden edges, no numerical approximation or unspecified patterns.

The counts are:
- 111,409 pass four-root completion;
- 97,163 also pass no-pentagon;
- 97,079 additionally have neither alternating induced triple of K_(3,1,1,1).

Partition these last stocks by whether they contain a contiguous-color-pair induced K222 (two possible adjacent perfect-matchings of compatible pairs on any six selected cyclic roots; this is only a partition for the verification, NOT a forbidden physical graph).

Of the 96,953 passing stocks without that K222 type, 96,932 have a positive generic split at the initial cyclic first root and 21 do not. The first exact skeleton bank enumerates every possible free bit at an unresolved K4 crossing (both branches), pruning solely when the existing partial implications already certify a bad old self or extra route. Such a bad route persists under all choices of omitted crossings; every complete positive choice is independently checked by a full literal implication closure and exact old-pair comparison. A safety cap of 100,000 search nodes per stock is retained as an explicit unknown status; ZERO cap exits occur in the completed bank (184,067 total choice-search nodes). The canonical physical construction whenever exact is the usual actual adjacent-ray pole replacement, with chord segments and old contacts embedded in the plane.

## 2. Exact negative-initial-start certificates and positive cyclic re-starts

For all 21 initial-start generic-negative stocks from §1, the second native replay enumerates every one of their complete free-bit assignments without any pruning at all: 25,248 fully specified assignments, all genuinely inexact at that canonical start. Independently, change the starting old position by shifting every root's canonical index by +1 mod 7 (thus a rotation of the canonical parametrization, keeping the original circular order). For ALL 21 the first such re-start has an exact actual generic split. The replay enumerates 11,773 candidate assignments before finding the 21 exact witnesses, rebuilds each of their full actual matched-pole rotations, verifies the face cycles, Euler relation and entire marked outer rim, and records their original mask, cyclic shift, rotated mask and complete successful sign choice. The 21 rotations have 4,290 darts and 537 paid pairs altogether. Relabel the old positions back by the inverse cyclic permutation; the actual disk embedding and its old relation are preserved. All these otherwise-exceptional masks have maximum degree exactly six.

For a concrete example the initial stock mask 1039759 in lexicographic unordered-edge indexing has the 15 demands
  01,02,03,04,13,14,16,23,24,26,34,35,36,45,46.
Its 4 free bits have no exact assignment at the initial canonical start, but shifting by +1 produces mask 1946590 and the complete exact sign choice printed in the replay (with first free assignment index 0). The resulting actual physical model realizes the original marked stock by inverse cyclic relabeling. This is an explicit start-specific generic failure, not a forbidden demanded graph. The 21 initial generic negatives that avoid the K222 subtype have four dihedral marked-stock classes, but the actual verification does not need that symmetry grouping.

## 3. The remaining 126 K222-containing stocks: all positive by a cyclic start too

The third full replay uses the same exhaustive primary enumeration, now retaining exactly the 126 stocks passing all three necessary conditions AND containing a contiguous-color-pair induced K222. For each it tests the original canonical start and the cyclic starts in order. All 126 have an exact generic assignment at some start:
- 64 at the original start;
- 54 after shifting the old canonical indices by +1;
- 8 after shifting them by +2.
No stock lacks a positive start and no solver cap occurs. Fourteen of these stocks include a degree-six universal root; no degree assumption is made in this verification. For each of the 62 original-start failures, independently enumerate every complete original-start bit assignment (1,967 assignments total), all inexact. For all 126 positive witnesses, check the full exact signed closure and rebuild the actual planar rotation and marked rim (25,060 darts and 3,136 paid pairs altogether). This handles the K222-containing stocks by actual constructions, with no physical exclusion based on the original generic failure. The previous degree-five special core reduction was not needed as a premise of this seven-root finite theorem.

Combining §§1–3 yields an exact physical representation for every one of the 97,079 seven-root stocks passing the three tests. 96,996 already have a positive at the initial chosen start; 83 further stocks have a positive at a rotated start. All three tests remain genuine physical necessities by the earlier arbitrary-H geometric proofs, so no additional seven-root pattern obstruction is needed.

## 4. All smaller marked stocks and what remains larger

For any stock on fewer than seven roots passing the three conditions, add isolated old labels until there are seven in the marked circle, preserving original cyclic order. Every vertex of each forbidden pattern is incident to at least one of its required demand edges (and every endpoint in a crossing test is incident to its demanded chord). Thus no new failure can involve an isolated dummy; all conditions persist. By the complete seven-root result obtain a genuine actual generic split at some cyclic start, then restrict to the original old roots. Actual physical realization survives deletion; moreover the inherited canonical directed crossing geometry is the corresponding reindexed stretched order on the retained subset, by the earlier ratio≥4 heredity theorem, so an exact canonical split exists at the inherited cyclic start as well. Equivalently use direct old-route preservation under induced restriction. This covers all n≤7.

The theorem has ordinary geometry scope only. It gives no upper degree-six all-size theorem and does not prove that rotation of the canonical start can repair every larger generic failure. We deliberately distinguish the exact fixed-start negatives (83 at seven roots, 27,215 complete bad bit assignments independently checked for them) from their physical positives. Generic start choice and actual physical realizability are different notions.
