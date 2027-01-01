# C4 eight-site complete-pair contrast: whole orientation chart (4,117) excluded below 39.802

This exact upgrade concerns the ordinary real strict dual-metric complete-pair embedding of eight distinct planar sites and the minimal contrast g8*. The orientation and coordinate-order atlas, notation, sign necessities, base signed determinants, flag relations and dual log-LP certificate construction are the same as the complete 7-class 1057-order atlas and log-minor framework previously audited. It is not an estimate from the boundary KKT candidate.

## Claim and implication

Every physical stock in the necessary order chart 4/117 has contrast strictly greater than 39.802 = 19901/500. In fact a single strict rational logarithmic certificate lower bound, the minimum over the finite dossier, exceeds the exact rational upper enclosure of log(19901/500). The minimum's display is about 39.80219494458, but the rational comparison, not this display, is the proof.

Combined with the separately established complete exclusion of the other 1055 charts above 39.802 and a real chart4/123 upper witness below 39.80147059675884..., this removes chart4/117 from the minimizing competition. The infimum g8* is then exactly the infimum over chart4/123 alone. This does NOT yet prove the universal G39.8 lower or that the known algebraic local optimum in chart4/123 is globally optimal.

## Exact finite cover

Each axis has seven positive consecutive ordered gaps. Choose any total nonincreasing order of the gap sizes (ties may be ordered arbitrarily) and normalize one largest gap to 1, separately on both axes. There are 49 first-rank pairs and 7! × 7! complete rank pairs. The original chart117 G39.5 rank tree has 11 multiway split nodes and 79 terminal prefix rectangles. A split extends one prefix by every remaining gap label. The independent checker regenerates this finite tree from its rank roots and requires that precisely the 79 terminal rectangles are covered, without duplicates or omitted children; the calculated total is 25,401,600 complete rank pairs.

72 terminal rectangles already have exact ordinary positive-weight dual supports strictly above the new threshold. Each of the remaining seven prefix rectangles is subdivided by homogeneous interval-ratio cuts. At a branch on axis a with cut [l,r,u,v,p,q], the two children assert respectively q*sum(gaps[l:r]) <= p*sum(gaps[u:v]) and its reverse. These closed children cover every positive physical gap vector in the parent's prefix cone, including equality. The exact checker requires the reversed descriptor with interchanged intervals and swapped p,q, and checks that all paths are reached by full binary trees. Across seven trees there are 66 binary split nodes and 73 dual terminal leaves. No empty/zero leaf or Farkas of feasibility is needed.

The weighted cone at each terminal is reconstructed from its rank-prefix threshold generators. Intersect with each halfspace by retaining good rays and adding nonnegative combinations of opposed signed rays; remove non-extreme rays by exact active constraint rank d-1. This is the earlier proven cone intersection theorem. Every finite upper interval ratio is bounded on the reconstructed rays and transferred to log variables by an outward rational enclosure (integer-form row, 10^-6 RHS scale). In two leaves (mode 1), the exact reverse log-sum chord is added: if positive consecutive subintervals B,D satisfy l<=B/D<=u finite with l>0, then for rational p/q in [0,1],
 q log(B+D)-p log B-(q-p)log D <= max_{r in {l,u}} [q log(1+r)-p log r].
Convexity after x=log(B/D) proves this bound. The checker regenerates the endpoints from exact ray ratios, determines the rational slope by fixed rounding, and uses upper/lower log bounds with correct signs. The secant is necessary for every physical stock in that cone; slope rounding does not affect validity. The two replacement leaves each close directly by a positive exact dual support (lower display 39.91278 and 39.87476). Mode 0 leaves use the original interval-ratio bank. All other rows are previously verified log-minor, geometric and rank constraints; candidate numerical search is not evidence.

For every one of the 145 terminal supports, the checker reconstructs its exact rational weights from the listed support and supplied free coordinates, checks all weights positive, exactly cancels every non-cap coordinate, and verifies the claimed rational lower objective exceeds the rigorous upper rational enclosure of log(19901/500). It independently checks the exact min over all 145 leaves when run in all mode. Total positive dual weights 41,803 (20,968 ordinary; 20,835 interval). Quantifiers are over entire original necessary chart, not a particular fitted stock or local algebraic neighborhood.

## Replay

All files are plain UTF-8. Pure standard library:
  python3 check.py
Separate replay for parallel batches:
  python3 check.py --mode ordinary
  python3 check.py --mode groups
  python3 check.py --mode group --group 0
(and group 1,...,6).
Every run validates all data file byte lengths and SHA-256, and checks the entire rank-prefix cover. Root atlas and previous signed-log framework are embedded in the checker. The numerical exploratory solver is not required. The file manifest stores the exact rational minimum. Scope: only chart4/117, then the immediate previously certified global chart reduction.
