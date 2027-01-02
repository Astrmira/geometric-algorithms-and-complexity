# Sharp order of deletion robustness for unit co-point volume V and double-witness count J

## 1. Main theorem and scope

Let P be a nonempty finite actual stock in the plane z_0+z_1+z_2=0 with injective coordinate projections. V is the standard positive integer co-point rank-box volume; J is the number of compatible critical arc triples whose lower-coordinate vector is dominated by at least one stock root and whose upper-coordinate vector dominates at least one stock root (the two witnesses need not coincide). Set both V,J to zero on the empty stock. Both counts are nonnegative integer and monotone under actual stock inclusion, the latter by the exact canonical pair formula described below.

Say a stock is k-robust for a count if deletion of EVERY set of at most k actual roots leaves the count unchanged, for nonnegative integer k. Then for EITHER V or J,

    k+1 ≤ n^(2/3),   n=|P|.                              (1)

This is an unconditional upper bound, NOT restricted to full-product V. Conversely for every integer b≥1 we give an explicit actual GP stock of

    n=6b³+b²,  V=J=8b³,  k=b²−1,

which is simultaneously k-robust for V and J. Thus on an infinite sequence of sizes the maximum robustness has asymptotically sharp order n^(2/3). In particular there is no universal induction requiring some nonempty deletion of bounded size, or even o(n^(2/3)) size, to pay its number of roots. These are not counterexamples to either original count inequality; our constructed values satisfy 8b³≥6b³+b².

## 2. Global ordinary heights cannot decrease in a robust count

Write g_r for the unrestricted global ordinary increasing-chain height in the two cyclic coordinates (r,r+1). All scores below may be rotated; write (a,c,d) for (z_r,z_(r+1),z_(r+2)). Choose an actual longest role-r ordinary chain from its first root x to last root y (length g_r). Its real corner cut

    a=a_x, c=c_y, d=−a_x−c_y

witnesses L_r=g_r. The last root y witnesses L_(r+1)≥1: its c=c_y and d_y≤−a_x−c_y since a_y≥a_x. The first root x witnesses L_(r+2)≥1: its a=a_x and d_x≥−a_x−c_y since c_x≤c_y. Therefore the original V body contains the cell (g_r,1,1) in rotated coordinates.

If deletion lowers any global g_r, that cell disappears. Every actual rank table can only decrease under deletion, so the entire V body is inclusion-monotone, and losing this cell forces V to decrease. Thus V robustness implies every global g_r stays unchanged under every allowed deletion, even if V was smaller than the product of its heights.

The analogous assertion for J needs a different proof because J is defined by critical arc labels, not directly by rank-coordinate body cells.

For independent actual role banks S_r, and fixed original witness sets X for lower witnesses and Y for upper witnesses, use J(S_0,S_1,S_2;X,Y) to count those compatible arc triples with the specified two types of witnesses. Fix role1 arc g=(u_g,v_g) requiring c≤u_g,d≥v_g and role2 arc h=(u_h,v_h) requiring d≤u_h,a≥v_h. They must satisfy v_g≤u_h. Set

    C_X = max{ c_w : w∈X, a_w≥v_h, d_w≥v_g },
    A_Y = min{ a_w : w∈Y, c_w≤u_g, d_w≤u_h }.

If either candidate set is empty there is no counted triple for this pair. Otherwise, for any missing role0 arc f=(u_f,v_f), lower-witness existence is equivalent to v_f≤C_X, upper-witness existence to u_f≥A_Y. Pairwise interval compatibility adds u_f≥v_h and v_f≤u_g. Hence the exact contribution of this fixed pair to J is the original actual chain height

    L_0(max(v_h,A_Y), min(u_g,C_X)).                     (2)

The missing third cut coordinate is the corresponding zero-sum value; no independent inconsistent coordinate choices are used. All three rotations hold. This formula gives pointwise monotonicity when replacing one role bank by a substock (chain heights decrease), while restricting witness sets is directly monotone. It holds for three different actual role substocks, even when witnesses still come from the full original stock.

Now use the first and last roots x,y of the longest role-r chain. Choose a true critical arc g of role r+1 active at y's own cut, and a true critical arc h of role r+2 active at x's own cut. Such arcs exist because each corresponding chain height is at least one there. They satisfy

    u_g≥c_y, v_g≤d_y≤d_x≤u_h, v_h≤a_x.

Thus the pair is compatible. With original witness sets X=Y=P, y itself belongs to the candidate set defining C_X (a_y≥a_x≥v_h,d_y≥v_g), and x to that defining A_Y (c_x≤c_y≤u_g,d_x≤u_h). Therefore C_X≥c_y and A_Y≤a_x, and the cut in (2) contains the entire original longest chain. Its contribution is exactly g_r. This is one fixed ACTUAL compatible arc pair with maximum possible contribution.

If deleting a subset D decreases g_r, first replace ONLY role r's actual bank by the deleted stock's bank, leaving both other arc families and both witness sets equal to those of original P. That chosen pair's contribution drops at least one by (2), all other pair contributions are nonincreasing. Then replace the other two actual role banks in turn and finally restrict both witness sets to P\D; all of these moves are nonincreasing by the same formula/witness monotonicity, regardless of critical arc relabeling. Hence full J strictly drops. This proves J robustness also implies preservation of every global g_r.

## 3. Unconditional n^(2/3) upper via actual maximum-chain paths

Fix role r with global height g=g_r≥1. For each root define its actual ordinary starting and ending longest-chain lengths s,e. A root lies on a length-g chain iff e+s=g+1 (concatenate actual prefix and suffix, and use maximality for the converse). On this collection form a layered directed graph with level e=1,...,g, and directed edges from a level to the next whenever the two actual roots are ordinary-comparable forward. Add a super-source at level1 and super-sink at level g. Every original length-g chain has its j-th root at level j: its prefix/suffix certify e≥j,s≥g−j+1, and e+s≤g+1 forces equality. Conversely every super-source/sink path gives a genuine length-g ordinary chain. Thus deleting any set of roots kills all maximum chains iff it is an internal vertex cut in this graph, including the simple g=1 case.

If k-robust, §2 ensures no set of ≤k roots kills all maximum chains in ANY role. By the vertex version of Menger's theorem (or split each root into capacity-one in/out vertices and use integral max-flow/min-cut with unrestricted superedges), there are at least k+1 vertex-disjoint actual length-g chains. Their roots are genuinely distinct. Therefore

    (k+1)g_r≤n  for r=0,1,2.

Finally the standard three-role rank injection assigns each original root its three ordinary starting ranks. Two distinct zero-sum roots with individually distinct coordinates differ in a direction having two positive and one negative coordinate differences or vice versa. In the direction with two positives there is a cyclic role comparing them ordinarily, and that role's starting ranks satisfy a strict inequality. Hence all rank triples are distinct and n≤g_0 g_1 g_2. Combining gives

    n ≤ g_0 g_1 g_2 ≤ (n/(k+1))³,

which proves (1). If k≥n, deleting the entire nonempty stock gives count zero and contradicts robustness by the height-cell/pair argument; the empty stock itself is deliberately excluded from the theorem.

A separately scoped strengthening: if there exists ONE fixed cut at which every role's global height is attained even after every allowed deletion, apply Menger in the three fixed eligible rectangles. Their root sets pairwise overlap only on one shared-coordinate equality line, hence each pairwise overlap contains at most one root by injectivity. Thus their total sizes sum to at most n+3, and

    (k+1)(g_0+g_1+g_2)≤n+3,  so k+1≤(n+3)/(3 n^(1/3)).

This constant improvement requires the fixed-cut hypothesis. It is not asserted for unrestricted V/J robustness.

## 4. Explicit integer sharp-order robust stock

Let b≥1 be integer, m=b², h=2b. Construct three tiny outer clusters C_0,C_1,C_2 near integer centers (4,−3,−1), (−1,4,−3), (−3,−1,4), respectively, and a tiny central witness cluster W near zero. We use rotations and integer scaling so everything is exact.

Local block construction with G groups, L positions per group, and a permutation π of {0,...,G−1}: choose

    D=2L+3, M=D G+L+7,
    u_(i,j)=M i+j,
    w_(i,j)=D π_i−2j,
    v_(i,j)=−u_(i,j)−w_(i,j)=−M i−Dπ_i+j,
    0≤i<G, 0≤j<L.

The local order within a group (j increasing) is ordinary in (u,v) because both increase and w decreases. Between groups (i increasing) u strictly increases, v strictly decreases by the choice of M, and the w comparison is exactly the group permutation order by separation D>2(L−1). All three local coordinate lists are injective (group separation and the strict variation within group). Sum is exactly zero. Each ordinary (u,v) chain lies entirely within a group and may use all its L roots. In either other cyclic role a chain can use at most one root per group, and its increasing/decreasing w sequence follows the corresponding monotone subsequence of π (up to reversal).

For each outer cluster C_r use G=m,L=h and the block permutation

    π_i = b floor(i/b) + (b−1−(i mod b)).

Its increasing and decreasing subsequence maxima both equal b (b decreasing blocks of size b, successive blocks increasing). Rotate the local coordinates (u,v,w) onto roles (r,r+1,r+2), then add S times the corresponding center. Thus each C_r contains m disjoint actual ordinary-r chains of length h, cross-group ordinary-r comparisons do not exist, and ordinary height in each other role is at most b.

For W use the same local construction with G=b,L=b and π_i=i (no translation; local coordinate order role0). It has b² roots, and every role height at most b (role0 by within groups; other roles by at most one per group).

Choose the common integer S=10 times one plus the maximum absolute local coordinate of every outer or W local root. Then all offsets have absolute value <S/10. Centers' coordinate values 4,−3,−1,0 differ by at least one, so all cross-cluster coordinate comparisons strictly follow the centers; no cross-cluster coordinate ties arise. Within clusters already injective, hence this gives actual integer scores in the zero-sum plane with all three projections individually injective.

### Exact cross-role relations and global heights

For role r, the only ordinary cross-cluster comparisons among these four clusters are:

* every root of C_(r+2) ordinarily precedes every root of C_(r+1);
* every root of C_(r+2) ordinarily precedes every root of W.

The intended cluster C_r is ordinary-incomparable with all three other clusters in role r. The other two clusters C_(r+1) and W are ordinary-incomparable with each other in role r. These statements follow by the strict signs of the representative centers and zero center in the two relevant coordinates, and all remain true under the bounded offsets. Thus any chain outside its intended C_r uses at most two clusters, each with ordinary height ≤b, so length≤2b=h. Inside C_r it has length≤h, and length h is attained by each of its m full groups. Consequently each global height is exactly h.

### Every deletion of at most m−1 leaves V and J unchanged

Under arbitrary deletion of at most m−1 actual roots, every C_r retains some ENTIRE h-root group chain (its m groups are disjoint), and at least one W root survives. Deletion cannot increase heights; the surviving chains show each global height remains h.

We do not assume critical arc labels survive. Because the retained entire chain in C_r is ordinary-incomparable with all other groups in its own cluster and all other clusters in role r, its successive roots realize ALL ordinary starting ranks 1,...,h and ending ranks 1,...,h in the remaining full stock. Indeed no ordinary chain can add a root from another group/cluster, and the retained group's chain itself has exactly h vertices. Every one of these roots has input score near +4S and output score near −3S in this role. By the exact critical rank extremal representative theorem, for each k the actual critical source with starting rank k has maximal input score among full-stock roots of that rank; it is therefore at least the positive input score of the corresponding retained-chain root. Similarly for each ending rank l the actual critical target has minimum output score among full-stock roots of that rank, at most the negative output of the corresponding retained root. This proves every actual critical arc of the remaining stock (possibly recomputed and relabeled) has upper input a large positive value and lower output a large negative value, strictly encompassing the entire tiny W cluster's respective coordinates.

A surviving W root is consequently inside EVERY critical wedge of ALL THREE roles. Every one of the h³ critical arc triples is feasible, and the very same W root is at once a lower and upper witness for it. Thus V=J=h³ exactly, for every deletion of ≤m−1 (and for the undeleted stock). This proves the claimed robustness and the asymptotically matching Ω(n^(2/3)) lower bound. The constructed full-product stocks also retain both global heights at the fixed origin cut after every allowed deletion, giving lower constant 6^(−2/3)≈0.303 versus the separately scoped fixed-cut upper constant 1/3.

## 5. Independent exact integer controls

Native construction uses exactly the above integer formulas. For b=1,...,6 it verifies all three distinct coordinate lists, every cross-cluster ordinary comparison, actual all role heights per cluster, and within-group chain comparisons. It then deletes no roots and multiple adversarial/random subsets of size m−1: all but one W, one root from each of m−1 distinct groups in each outer cluster separately, and random distinct deletions. It recomputes every actual global ordinary starting/ending rank, checks heights h and both extremal source/target thresholds for every rank against the surviving W roots. For b≤3 in seven selected states it additionally computes the full actual critical mixed differences from substock chain height tables, checks the actual rank endpoints, and enumerates every one of the h³ feasible triples with a genuine surviving W double witness. All replay values match.

Counts: b=1,...,6 give n=7,52,171,400,775,1332; k=0,3,8,15,24,35; V=J=8,64,216,512,1000,1728. The controls include 879258 cross-comparison checks, 12327 within-group comparisons, 46 deletion states, 2172 actual extremal endpoint checks, and 848 explicitly enumerated triple witnesses in the seven deep states.

Dependencies: exact critical rank extremal theorem, feasible arc triple volume, and the two-ended J witness/canonical pair formula (C67's independent flow framework). This packet proves the robustness order n^(2/3) in the stated actual-stock model, and no unrestricted co-point-count or Erdős–Szekeres closure is asserted. Replay node native.js against native.json.
