# Exact n=10 residual minimum-J elimination, sigma >=4, with certified prefix-rank pruning

Scope: minimum J counterexample on n=10 strict pair-consistent three-order stocks, after the separately proved sigma<=3 elimination. By minimum counterexample integrality J=n−1=9; write sigma=J−(g0+g1+g2)+2. Thus sigma>=4 requires g0+g1+g2<=7. Each ordinary height is at least two (the height-one/all-loop case is closed), so by cyclic relabeling the only targets are (g0,g1,g2)=(2,2,2) and (2,2,3). A cyclic rotation can put the two minimum twos in positions zero and one; no reflection assumption is used. This native compiler enforces g0=2, g1<=g2 and height-sum<=7. The earlier full sigma<=3 theorems are independent premises, not computational conclusions of this packet.

The base compiler is the earlier independently replayed n9 rank enumeration. It enumerates normalized c words and all d linear extensions reversing a,c concordant pairs, computes actual integer critical banks and endpoint-witness J, and tests no all-loop, rainbow, no two-color join, etc. All structural necessities remain exactly the same. This version moves some checks earlier and uses additional necessary rank conditions.

## 1. Early c-word filtering

After testing g0=2, F0 height>=4, and connected F0 inversion graph, it also rejects c words whose role0 global ordinary height is reduced by a singleton deletion, or whose role0 arc bank consists only of loops. Both depend solely on c and are necessary for a minimum counterexample, as established previously. The exact all-maximum-chain common-root bitmask identity from the n9 compiler is used for deletion robustness. The program computes the true role0 critical bank before entering any d recursion.

Precompute the longest F0 chain length wm[S] in every subset of labels of the fixed c word. In a-order, F0 comparisons are earlier a and larger c. For each subset S,
  wm[S] = max over i∈S of (1+wm[S∩F0pred(i)]),
with wm[empty]=0. This is the exact longest-ending-chain recurrence; predecessor subsets have smaller integer bitmasks, hence the simple increasing-mask order is valid.

## 2. Prefix lower ranks and possible final height pairs

In an ascending d-prefix, the role1 increasing rank is the LIS ending rank in the c-value sequence, and role2 is the LIS ending rank in the a-label sequence. For an assigned root those ending ranks can never change, since all later d ranks append after it. For an unassigned root i, its eventual first rank is at least
  L1(i)=1+max ending rank of an already assigned root with c<c_i,
and similarly L2(i) uses a<a_i. The empty maximum is zero. This is a lower bound for **every** completion, regardless of the order of the remaining d ranks. For assigned roots set L1,L2 exactly to their already known ranks. Thus each final ordinary height is at least the maximum of these lower bounds. A branch can only survive if some target integer pair (x,y) meets
  x,y >= g0=2; x+y+g0<=n−3 (at n=10); x>=max L1,y>=max L2.
The additional upper bounds x,y<=floor(n/2) below are consequences of deletion robustness, not extra assumptions.

## 3. Ending-rank multiplicity constraints from robustness

In any poset with global ordinary height g, every maximal-length chain of g roots has ending ranks exactly 1,2,...,g along it. It cannot skip a rank: if the j-th root had ending rank >j, augmenting its prefix would give a longer chain when followed by the rest. Thus if any ending rank j in 1..g is attained by just one root, every maximum chain uses that root, and deleting it reduces global height. In the robust minimal-counter branch, each ending rank must have at least two different roots. In particular 2g<=n.

For a candidate final height x, at every t in 1..x, let C(t) be the fixed number of assigned roots whose first rank <=t, and B(t) the number of unassigned roots whose first lower bound <=t. Then at least 2t roots must finally have rank <=t, requiring C+B>=2t. At least 2(x−t) must have rank >t, requiring C<=n−2(x−t). The dual role2 conditions with y are identical. These inequalities are necessary even if some remaining roots cannot actually realize their lower bound. They are not asserted sufficient.

## 4. Exact pair-rank pigeonhole constraints

For any two distinct F0-comparable roots, their a and c coordinates have opposite order. Therefore they are strictly ordinarily comparable in precisely role1 or role2. Along an ordinary increasing chain, the corresponding ending rank strictly increases in its direction. Hence the pair of actual final ending ranks (role1,role2) is injective on any F0 chain (not necessarily on all roots).

For a candidate final height pair x,y and any thresholds p<=x,q<=y, form S={roots with L1>=p,L2>=q}. Every root of S must have its final pair of ending ranks in the rectangle [p,x]×[q,y]. Thus the exact width wm[S], the length of a longest F0 chain within S, must not exceed (x−p+1)(y−q+1). The program uses this for four tight rectangle thresholds p=max(1,x−1),x and q=max(1,y−1),y, and the whole-set bound wm[all]<=xy. Any completion satisfying the actual final target pair must pass them. This safe subset of necessary inequalities is enough for useful pruning. Remaining desc-width feasibility similarly requires the present F width plus number of remaining roots>=4; appending a root can increase a maximum decreasing subsequence by at most one.

At each prefix, test all possible target x,y meeting the sum/minimum conditions and the monotone lower bounds. Apply the rank multiplicity and F0 chain-rectangle pigeonhole constraints for each. Reject the prefix only if **no** target survives. Therefore every genuine necessary order completion remains in the search. The final full checks and all J computations are still executed on surviving complete states. No numerical estimate, heuristic dropping or probabilistic filter is present.

## 5. Independent controls and exact output

The earlier broad version of precisely these prefix inequalities (sum<=n−1 with only g0=2 normalized) reproduced n8 and n9 every terminal filter after the all-three-nonloop requirement exactly, in particular n8 96→96→96→0 and n9 238098→237592→236882→0. This checks the incremental ranks, both candidate-target families and the new safe prunes against the previous complete enumerations. The present target restriction is the additional arithmetic/cyclic normalization at the start. The older broad version is stored in the separate reference source, not asserted to have finished n10.

The final n10 run of the narrow compiler enumerates all 3,628,800 c permutations; 16,786 pass initial g0=2/F0-width/connected filters; 16,707 have deletion-robust g0; 4,797 survive the mandatory nonloop check. There are 286,331 recursive prefix visits and 387,044 necessary prefix-rank prunes. Exactly 36,102 complete d-order states pass target heights and F widths; 33,546 pass connectivity and height robustness. **None** of these has nonloop critical banks in all three roles. No further rainbow or two-color cut state survives, and the exact J<n counter list is empty. Independent narrower all-(2,2,2) pass had 4,797 prefix roots / 28,670 necessary cuts / no complete d-order state; the combined target run is stronger and suffices.

The theorem is strictly the residual sigma>=4 at n10. Combining with the separately proved sigma<=3 minimum-counter theorem and prior n<=9 elimination gives that any minimum J counterexample must have at least eleven roots. This is about the co-point endpoint-witness count J, not the entire Erdős–Szekeres conjecture.
