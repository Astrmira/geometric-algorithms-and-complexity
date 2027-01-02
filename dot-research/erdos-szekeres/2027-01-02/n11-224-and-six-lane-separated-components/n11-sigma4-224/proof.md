# Exact n=11 sigma=4 sector (2,2,4), with mandatory prefix/suffix critical-loop pruning

At a minimum J counterexample on eleven roots, J=10. All ordinary heights are >=2. Sigma=4 implies sum g=8; up to cyclic normalization the two possible tuples are (2,2,4) and (2,3,3). This packet treats only (g0,g1,g2)=(2,2,4). The prior sigma>=5 and sigma<=3 eliminations are independent; (2,3,3) is a separate run.

The compiler uses the exact LIS<=2 c-prefix generation, early c-bank robustness and all-loop rejection, ending-rank multiplicity bounds and exact F-chain subset width capacity pruning from earlier n10/n11 packets. Its target height pair in possible() is fixed (2,4); the final test explicitly requires these exact two values. The new record pruning is necessary for ANY minimum counterexample:

- Build d order increasingly. For each new strict record maximum of c in that order, the role1 rank rectangle c>=c_x,d<=d_x contains exactly the root x itself. All earlier d have smaller c and all later d lie outside the rectangle. Removing either boundary excludes x and leaves the rectangle empty. Thus its mixed difference is one, giving a genuine critical role1 **loop** at the very same root. Distinct records yield distinct critical loops. If a prepared d-prefix has r such c records, its full extension retains all these loops since future d roots cannot enter those prefix rectangles. Moreover if the global maximum c has not appeared, there must be at least one future additional record. Thus recG = r + indicator(c_max not yet assigned) is an exact forced lower bound on the total number of role1 loops.
- Dually scan d order in reverse; every strict suffix record minimum of a is a genuine role2 loop, with singleton rectangle d>=d_x,a<=a_x. At a partial ascending prefix, let m be the smallest unassigned a (infinity if none). Scan the assigned prefix in reverse starting at m. Every newly smaller a is already a forced final suffix record: it is below every later assigned and every unassigned a. If unassigned roots remain, at least one further suffix record (their least a) must occur. Thus the number recH of these fixed records plus one when remaining is positive is a forced lower bound for the full bank's role2 loops.

A role with ordinary rank g_r has exactly g_r critical arcs. If there are already g_r forced loops, the eventual bank consists of loops alone. Such a stock cannot be a minimum J counterexample by the previously proved all-loop theorem (irrespective of other banks). Therefore reject a branch for a candidate pair (g1,g2) whenever recG>=g1 or recH>=g2. This uses only the elementary singleton critical mixed difference and the exact all-loop theorem; it need not assume any characterization of all-loop banks by records. For (2,4) specifically recG<2 forces that the first d root has the maximum c, but the algorithm checks the general bound rather than hardwiring a selected representative.

Prefix lower ranks, multiplicity, F-width pigeonhole and robust-chain necessities are unchanged. The two new loop lower bounds cannot eliminate any complete order state in the minimum-counterexample class. Every surviving full state is still subjected to full actual critical bank computation, all-nonloop, rainbow/bicolored-cut and exact endpoint-witness J tests.

The native exact output is:
 - generated c words 58,786, initial eligibility 58,775, early c robust 58,677, early nonloop 16,714;
 - 4,555,464 d-prefix visits, 8,648,644 forced-rank/loop cuts;
 - 136,966 complete states with exact target heights/F-widths;
 - 121,295 connectivity survivors, 62,356 robust survivors;
 - all 62,356 have all three banks nonloop, rainbow and no bicolored decomposition;
 - zero with J<11. Each final J is computed from the actual two-sided lower/upper endpoint witness conditions, not from K or a projection shell.

The separate optimized and unoptimized earlier n10 generator cross-check and all n11 higher-sigma counters remain unaffected. This completes the (2,2,4) sector only; do not yet claim (2,3,3).
