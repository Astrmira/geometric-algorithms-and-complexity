# Four strict geometric counterexamples to stronger shortcuts for the ES stretch inequality

Scope: These are counterexamples to four proposed proof mechanisms, not to Erdős–Szekeres, not to the coefficient-level stretch inequality, and not to its weighted necessary version. All stocks are actual integer planar point sets, in general position (distinct x, no collinear triple). Labels are zero-based.

Notation follows main `experiments/erdos_szekeres_20261231/stretch.md` and `path_dual.md`: U and C count edges of increasing/decreasing-slope chains with specified endpoints, H=U+C, u_j=max_i U_ij, v_i=max_j C_ij. A feasible integer stretch table satisfies E_i≥u_i, F_i≥v_i, t_i=E_i+F_i−D≥0, and F_i+E_j≥D+H_ij−1 for i<j. The target is sum_i 2^(−t_i)≤D+1. All tables below satisfy these inequalities; their weighted masses are strictly below D+1.

## 1. Individual path doubling is too strong

For any nonempty ordered subsequence J, define L(J)=u_first+v_last+sum_(successive i,j in J)(H_ij−1), and L(empty)=0. A tempting induction for uniform dyadic path partitions would split every J into two paths J1,J2 such that L(J1)+L(J2)≥L(J)+|J|−1.

Use the nine-point stock in input.json, section split. J={1,3,5,7}; L(J)=8. Among all eight unordered bipartitions, the trivial one has total 8, every nontrivial one has total 10. The required lower bound is 11. This counterexample does not rule out globally redistributing labels among many paths or choosing different initial paths.

## 2. Truncated backward-scan words need averaged compensation

Use the four-point stock in section tail, D=2, t=(0,1,2,0), E=(0,1,2,2), F=(2,2,2,0).
Starting X=E,Y=F, scan all i<j edges in decreasing slope, breaking ties lexicographically. At edge i,j replace X_i by min(X_i,X_j−1) and Y_j by min(Y_j,Y_i−1); append one 0 to that label's event string per X decrement, one 1 per Y decrement. These backward-scan updates stay nonnegative on this stock. For each label concatenate 0^X_i 1^Y_i with the reversed event string. The resulting words W=(11,101,0110,00) have length D+t_i. Truncating their first D letters gives suffixes V=(empty,1,10,empty). At tail prefix '10' all four labels match, greater than D+1=3. The weighted average remains 11/4≤3, so the actual inequality can still arise via compensation across tails.

## 3. Integral level decomposition fails

A direct route would partition labels among levels d=0,...,D, with each assigned subset S obeying local ranks u_i(S)≤E_i−d and v_i(S)≤F_i−D+d. Then the usual variable cup-cap bound for each S might give mass at most 1 per level. This partition itself does not always exist.

Seven-point section level: D=3, t=(1,3,2,2,1,3,0), E=(0,1,1,2,2,2,3), F=(4,5,4,3,2,4,0). Exhausting all 2^7 subsets at each level gives exactly the feasible bitmasks listed in results.json, respectively 17,14,4,2 masks including the empty subset. Successively take unions only of disjoint feasible masks; the reachable mask counts are 17,58,63,126. The full 127 mask is absent. Full original mass=22/8≤4.

## 4. Even the independent level-optimum mass sum may be insufficient

A weaker decomposition need not use disjoint subsets: at each level d independently maximize the weighted mass W_d among feasible S, and hope sum_d W_d≥total original mass. This is false.

Five-point section weighted: D=2, t=(0,3,3,3,0), E=(0,1,2,2,2), F=(2,4,3,3,0). Weight units one eighth give (8,1,1,1,8). At levels0,1,2 the feasible mask sets are respectively
{0,1,2,4,6,8,10,12,14},
{0,2,4,6,8,10,12},
{0,4,8,16}.
Their individual maxima are 8,2,8 units. Thus even the independent sum is 18 units<original 19. Original weighted mass=19/8≤3. The level decomposition approach requires a genuinely new correction term.

## Independent exact replay

`verify.py` recomputes all ranks by enumerating all subsets, integer orientation only; it checks every stretch inequality; for case1 it independently enumerates all unordered partitions and scores; for case2 it exactly sorts rational slopes and replays the scan; for cases3–4 it enumerates all subsets with local rank checks and unions. No floating-point arithmetic, no LP/SAT, no abstract order types; the exact raw outputs are results.json. The already executed independent JS brute enumeration matched the separate discovery DP. Run the supplied Python verifier against input.json/results.json for another native replay.
