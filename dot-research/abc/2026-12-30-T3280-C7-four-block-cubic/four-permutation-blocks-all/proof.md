# C7: all four-partial-permutation DS3 words have strict rational cubic samples

## Theorem

Let \(W\) be any DS(3) word on \(n\) labels that can be partitioned into four consecutive blocks, each a partial permutation (no repeated label within a block). Blocks may omit any labels, even be empty. For every four strictly increasing rational centers there exist rational cubics with strict lower-envelope sample winner word \(W\), with the samples in arbitrarily small disjoint neighborhoods of the four centers. For fixed evenly spaced centers the explicit construction has polynomial bit complexity. This includes arbitrary label occupancy, extending the earlier theorem requiring each label to occur in at least three blocks. It also allows physical substitution into four specified strict sample occurrences of an old label, by a common-copy perturbation.

As usual, two-label projections are compressed before checking the DS(3) condition (at most four runs). Adjacent equal labels across block boundaries can be compressed. A word on the same finite alphabet that is insertion-maximal DS(3) then has a literal whole-axis realization after generic small rational perturbation, by the previously proved maximal weak-to-literal bridge. The theorem does **not** cover words requiring five or more partial-permutation blocks.

We give the proof for centers \(0,1,2,3\) with a final section establishing arbitrary centers. All auxiliary slope assignments and polynomial interpolations are exact rational operations.

## 1. Common anchor and eight signed ports

First use the common-anchor insertion theorem (proved independently in c7-four-permutation-anchor-insertion), which says that if there is no label occurring in every block then one new label \(A\) can be inserted once in each of the four blocks without breaking DS(3). At most one label can already occur in all four. Thus we may assume a full anchor \(A\). At the end omit it if newly inserted; removing a losing curve and its own sample times never spoils the strict victories of the other labels.

Number blocks \(0,1,2,3\). A label preceding \(A\) within block \(j\) has positive target slope there, and a label following \(A\) has negative target slope. Write \(P_j,N_j\) for these two ports. Within each port order the desired **positive slope magnitudes** increasingly: the negative port has its original word order, while the positive port has the reverse of its word order. Our task is to assign a strictly increasing positive rational value to each port's magnitude list and then construct cubics with those signed derivatives.

Put \(R(t)=t(t-1)(t-2)(t-3)\), \(r_j=R'(j)=(-6,2,-2,6)_j\), and cubic Lagrange basis \(L_l=R(t)/[(t-l)r_l]\). The preliminary polynomial for each nonanchor label \(i\) will be
\[
 Q_i(t)=\sum_{l\notin I_i} v_{il}L_l(t),\qquad v_{il}>0,
\]
where \(I_i\) is its active set of centers. In particular it vanishes at all active centers and has a strictly positive value at each missing center. The anchor has \(Q_A=0\). For active \(j\), its derivative is
\[
 Q_i'(j)=\sum_{l\notin I_i}D_{jl} v_{il},\qquad D_{jl}=\frac{r_j}{(j-l)r_l}.
\]
The non-diagonal derivative matrix, with rows \(j\) and columns missing \(l\), is
\[
 D=\begin{pmatrix}
 *&3&-3/2&1/3\\
 -1/3&*&1&-1/6\\
 1/6&-1&*&1/3\\
 -1/3&3/2&-3&*
 \end{pmatrix}.
\]

A triple-active label of type \(l\) (missing exactly \(l\)) has positive value \(v_i\) there, so its derivative magnitude in port \(j\) must be \(a_{jl}v_i\), where \(a_{jl}=|D_{jl}|\). The four triples of ports are
\[
 \begin{array}{c|c|c}
 l&\text{active ports in time order}&\text{allowed slope normalization}\\\hline
 0&N_1,P_2,N_3&\text{same }v_i\\
 1&P_0,N_2,P_3&\text{same }v_i\\
 2&N_0,P_1,N_3&\text{same }v_i\\
 3&P_0,N_1,P_2&\text{same }v_i .
 \end{array}
\]
The signs are exactly those forced by the DS(3) anchor pair table. A singleton label has its one derivative freely assignable to any real value: among its three missing columns some derivative entries are positive and some negative, so starting with all three values positive one can adjust one of the appropriate sign to reach any target. The full anchor has zero slopes at all centers.

## 2. Two-active labels: exact cone classification

For a two-active label at \(j<k\), the two remaining Lagrange coefficients are positive. Its pair of signed slopes lies in the open positive cone of the two column vectors of \(D\) restricted to rows \(j,k\). The derived conditions on positive magnitudes are in the table below. Let \(x_j=|Q_i'(j)|\), \(x_k=|Q_i'(k)|\). A type \(l\) listed in the last column means the pair lies within that triple of signed ports; normalize the two magnitudes by dividing by \(a_{jl}\) and \(a_{kl}\). For even \(l\) the normalized value must increase strictly in time; for odd \(l\) it must decrease strictly in time. FREE denotes no coupling of the two positive magnitudes.

| Active pair | Signs relative to anchor | Required strict magnitude ratio \(x_k/x_j\) | Type |
|---|---|---|---|
| 01 | ++ | any positive | FREE |
| 01 | +- | \(<1/2\) | 3 |
| 01 | -+ | \(>2/3\) | 2 |
| 02 | ++ | \(<1\) | 3 |
| 02 | +- | \(<1/3\) | 1 |
| 03 | -- | \(>2\) | 2 |
| 03 | +- | any positive | FREE |
| 03 | ++ | \(<1/2\) | 1 |
| 12 | -+ | \(1/2<x_k/x_j<2\) | CENTRAL |
| 13 | -- | \(>1\) | 0 |
| 13 | +- | \(>3\) | 2 |
| 23 | -- | any positive | FREE |
| 23 | +- | \(>2\) | 0 |
| 23 | -+ | \(<3/2\) | 1 |

All other sign patterns are forbidden by the anchor's two-label DS(3) table. The above magnitude constraints are both necessary and sufficient for two positive missing-center values: they are exactly the strict inequalities placing the signed derivative pair in the open cone between the two column vectors. The columns have nonzero determinant in every case. The numerical constants follow by dividing their nonzero magnitudes in the displayed matrix. Thus it suffices to assign port magnitudes respecting this finite classification; actual positive interpolation coefficients will follow by the invertible two-by-two solve.

The shared structure is crucial: the central ports \(N_1,P_2\) belong to both type 0 and type 3. The other port of type 3 is \(P_0\), the other port of type 0 is \(N_3\). These two outer ports are in turn the only shared ports of the two end triples, type 1 (\(P_0,N_2,P_3\)) and type 2 (\(N_0,P_1,N_3\)). Every magnitude coupling in the table is confined to one of these triples, except the distinct CENTRAL case and the completely FREE pairs.

## 3. Central two-port magnitude problem

A label appearing in both \(N_1,P_2\) is precisely one of type 0, type 3, or CENTRAL (two-active \(12,-+\)). Let
\[
 s_i=x_{i1},\qquad t_i=2x_{i2}.
\]
We require
\[
 t_i=s_i\quad\text{for type0},\qquad
 t_i=4s_i\quad\text{for type3},\qquad
 s_i<t_i<4s_i\quad\text{for CENTRAL}.
\]
Both the \(s\)-order and the \(t\)-order are prescribed strict total orders by their respective ports. First consider only the labels shared by both ports.

**Inversion restriction.** If \(s_i<s_j\) in the prescribed order but \(t_i>t_j\) in the other prescribed order, the two labels appear in raw order \(ij\) in both block 1 and block 2 (negative slopes in the first, positive in the second). Their pair projection therefore has \(ijij\) over those two blocks. If \(i\) is type 0, its subsequent occurrence in block 3 gives \(ijiji\); if \(j\) is type 3, its preceding occurrence in block 0 gives \(jijij\). Both are impossible. So every inversion has first label not type0 and second label not type3.

**Preliminary ordered endpoints.** Make a graph of strict increasing orders on the abstract starts \(s_i\) and ends \(t_i\), with \(s_i=t_i\) identified for type0, and a forward edge \(s_i\to t_i\) for every type3 or CENTRAL label. Include the two total endpoint order chains. This graph is acyclic: a cycle without any identified type0 node cannot return from the end chain to the start chain. A directed cycle through a type0 node \(z\), once leaving it, is strictly above \(z\) in the corresponding chain. A forward edge from a start above \(z\) to an end below \(z\) would be an inversion with first label \(z\) of type0, forbidden by the preceding restriction. Hence a cycle cannot return to \(z\). Assign positive integer preliminary endpoint coordinates in any topological order. They meet both total orders, are equal for type0, and have \(s_i<t_i\) for type3 and CENTRAL.

Type3 starts and ends are in the same increasing order (an inversion between two type3 labels is forbidden). We construct one increasing piecewise-linear homeomorphism \(f\) with \(f(x)>x\) everywhere such that
\[
 f(s_i)=t_i\quad(i\text{ type3}),\qquad
 f(s_i)>t_i\quad(i\text{ CENTRAL}).
\]
Take all type3 pairs \((s_i,t_i)\) as knots. For the CENTRAL starts in each gap between successive type3 starts, their ends are all strictly below the next type3 end, if there is one: otherwise this would be an inversion with second label type3. Every start in that gap is also strictly below the next type3 end, since that end exceeds its start. Choose distinct increasing \(f\)-values for the CENTRAL starts in this gap above the maximum of their own starts and ends and the previous type3 end, yet below the next type3 end. For unbounded end gaps omit the missing bound and use a sufficiently large finite upper value. Such rational choices are always possible. All knots are increasing in both coordinates and strictly above the diagonal. Interpolate linearly and extend with constant positive displacement on the tails. If there are no knots at all (only type0), use any increasing \(f>x\), for instance translation.

As in the previous high-occupancy four-block proof, construct an increasing positive rational-on-rational multiplicative conjugacy
\[
 \phi(f(x))=4\phi(x).
\]
Use the increasing affine map from \([0,f(0)]\) to \([1,4]\) (the preliminary coordinates are positive, so zero lies below all knots), and extend to all other fundamental intervals by the \(f\)-iteration relation. All are well-defined because \(f(x)-x\) has positive uniform minimum, and rational arguments have rational forward and inverse iterates. Then the transformed endpoints \((\phi(s_i),\phi(t_i))\) obey both prescribed strict orders. Their ratios are exactly 1 for type0, exactly 4 for type3, and strictly between 1 and 4 for CENTRAL. Thus set \(x_{i1}=\phi(s_i)\), \(x_{i2}=\phi(t_i)/2\).

This solves the magnitudes of all shared labels. For remaining labels belonging to just one central port, assign arbitrary positive rational magnitudes in the ordered gaps between its now fixed values, respecting the port order. If a gap has no upper bound choose a finite upper value; if no lower bound use zero. This assigns both central port lists simultaneously.

## 4. Extend to the two outer ports \(P_0,N_3\)

Consider \(P_0\) first. All its type3 triple labels now have their required positive magnitudes fixed by the central solution (normalize by their \(a_{jl}\)). The only type3 two-active labels linking this port to a central port are \(01,+-\) and \(02,++\). By the table each requires its normalized magnitude at \(P_0\) to be strictly greater than its fixed normalized magnitude at that central port. Thus each such label has just a lower bound in \(P_0\).

This lower bound is strictly below the normalized value of the next type3 triple label in the required increasing magnitude order, if any. Indeed if a two-active label \(B\) must be smaller than a type3 triple \(Z\) at \(P_0\), but larger at the active central port, this would switch from below to above the anchor \(Z\) as time advances. Over the three active blocks of \(Z\) the derivative signs are \(+,-,+\). In those three blocks \(B\) is present in exactly two, and the displayed crossing produces \(ZBZBZ\): for shared block pair \(01\) the raw pair orders are \(ZB,ZB\), followed by \(Z\); for pair \(02\) the orders are \(ZB,BZ\), separated by \(Z\). This violates DS(3). There is no equality case because raw port magnitudes already have distinct values and are normalized by the same positive type3 numbers.

In each gap between consecutive fixed type3 values, therefore choose all unknown magnitudes strictly greater than the maximum of the gap's lower endpoint and all the prescribed lower bounds of labels in that gap, and strictly less than its upper endpoint. There is always room, and any finite number can be put in the required order rationally. Unbounded ends are harmless. Labels in this port not coupled to a central port have no lower bound. This fixes \(P_0\).

For \(N_3\), the type0 triple values are fixed by the central solution. The only type0 pairs linking \(N_3\) to the central ports are \(13,--\) and \(23,+-\). Their normalized value at \(N_3\) is greater than the known central value, now by the increasing-time rule for type0. If this lower bound were at least the next fixed type0 value \(Z\), with \(B\) ordered smaller at \(N_3\), the relative crossing from above \(Z\) at an earlier port to below at the later port is forbidden by the \(-,+,-\) signs of type0's active bands. For pair \(13\), the raw orders would be \(ZB,BZ\) separated by \(Z\); for \(23\), \(BZ,BZ\) preceded by \(Z\). Again \(ZBZBZ\) occurs. Fill every gap exactly as for \(P_0\). This fixes \(N_3\).

## 5. Extend the two end triples

Only the four ports \(N_2,P_3\) (type1) and \(N_0,P_1\) (type2) remain unassigned. We prove the necessary extension separately for each triple, from its one already fixed shared port. This does not require altering any central or outer values.

For type \(l=1\), use its ports \(P_0,N_2,P_3\), in time order. For type \(l=2\), use \(N_0,P_1,N_3\). Normalize every magnitude in these three ports by \(a_{jl}\) for that port, even for unrelated labels. For genuine triple labels of type \(l\), the normalized values across all three ports must coincide. For double labels assigned to that type by the table, they must decrease in time if \(l=1\), increase in time if \(l=2\). All other labels at these ports have no additional constraint within this triple (a different triple shares at most one of these ports, and all FREE pairs link different such systems).

Build an increasing-order graph: identify the three nodes of each genuine type \(l\) triple, include each port's increasing-magnitude order, and include the required directed strict ascending edge for each of the double labels assigned to this type. All these interport edges for doubles go in one time direction (backwards for type1, forwards for type2). A cycle without any genuine triple node cannot reverse time, so is impossible. If a cycle visits a genuine triple node \(Z\), leaving \(Z\) takes it strictly above \(Z\) in the corresponding normalized order. Each within-port ascending edge preserves this. A double edge also preserves being above \(Z\): with active triple signs \(+,-,+\) and decreasing time values (type1), an edge from above at the later port to below at the earlier port is precisely the forbidden relative crossing from below to above in time, giving \(ZBZBZ\); with signs \(-,+,-\) and increasing time values (type2), an edge from above earlier to below later gives the same five alternations. This holds for all three possible active pairs, exactly by examining the two common blocks and the singleton \(Z\) block between/before/after, as in the three-permutation-block proof. All triple anchor relative orders are consistent: the raw order of any two triple labels alternates across all three ports, or their pair projection already has five alternating runs. Thus a cycle cannot return to \(Z\), and the graph is acyclic.

One whole port in this acyclic graph is already fixed: \(P_0\) for type1 and \(N_3\) for type2. Its normalized values are distinct positive rationals in the required strict order. Every identified triple node has its value fixed by that port. The graph contains the complete prescribed total order of the fixed port (via consecutive edges), so every topological order lists the fixed nodes in that order. Assign all other nodes strictly increasing rational values in the gaps between these fixed values according to that topological order. This is always possible (use zero as a lower bound at the start and a finite endpoint above the last fixed value). Multiply by the port's positive normalizing factor to recover out-of-port actual magnitudes. This fulfills all constraints of the end triple while leaving the fixed port unchanged.

The two end triple extensions act on disjoint previously unassigned ports. Any FREE pair has no magnitude coupling, so the two extensions may choose its magnitudes independently. All eight port orders and every requirement of the cone table have now been satisfied.

## 6. Return to actual cubics and strict samples

For a triple label, use its shared positive scalar \(v_i\) as the single missing-center coefficient. For each double label solve the invertible two-by-two system of its prescribed signed magnitudes in its two missing Lagrange columns. The pair lies in their open positive cone, so both coefficients are strictly positive. All solves are rational. A singleton can achieve its one slope as noted in section 1, keeping all three missing values positive. Set \(Q_A=0\).

Thus all preliminary \(Q_i\) vanish at their active centers, are strictly positive at missing centers, and have **strictly decreasing actual derivatives in the original raw label order of each block**, with anchor slope zero between the positive and the negative port. In block \(j\) with labels \(i_0,\ldots,i_{b-1}\), denote these slopes by \(d_h=Q_{i_h}'(j)\). Prescribe intercepts recursively
\[
 \beta_{i_0,j}=0,\qquad
 \beta_{i_{h+1},j}=\beta_{i_h,j}+(d_h-d_{h+1})(h+1).
\]
The lines \(d_h s+\beta_{i_h,j}\) have successive intersections at \(1,2,\ldots,b-1\), and strict winner \(i_h\) at \(s=h+1/2\) (the adjacent comparisons telescope for any nonadjacent line). Let \(C_i(t)\) be the cubic interpolating these assigned intercepts at every active center and zero at each missing center. Take
\[
 P_i(t)=Q_i(t)+\delta C_i(t),\qquad t_{jh}=j+\delta(h+1/2).
\]
At an active center, \(P_i(j+\delta s)=\delta(d_i s+\beta_{i,j})+O(\delta^2)\). An inactive label has strictly positive preliminary value, so for sufficiently small rational \(\delta>0\) all sampled winners are strict and exactly as prescribed. There is no unresolved point of converting slope profiles to real score polynomials.

For precision let \(M\ge1\) bound the coefficient magnitudes of all \(Q_i,C_i\), \(\gamma>0\) be the minimum of 1, all positive inactive central values, and half the adjacent slope gaps (ignore an absent collection), and let \(H\) be one more than the maximum absolute center. If spacing is \(\sigma>0\), one sufficient choice is
\[
 \delta=\frac1{\left\lceil\max\{n+1,\,2(n+1)/\sigma,\,
 1000M(n+1)^2(H+1)^3/\gamma\}\right\rceil}
\]
using the total label count \(n\) after anchor insertion. Indeed all displacements are at most \(n\delta\), samples in different bands are disjoint; on \(|t|\le H\), first and second derivative bounds follow from the coefficient bound by \(M(1+2H+3H^2)\) and \(M(2+6H)\). Values are bounded by \(M(1+H+H^2+H^3)\). These bounds make the scaled active line error less than \(\gamma/4\) per curve, and both the inactive central perturbation and absolute active sample value less than \(\gamma/4\), so strict comparisons follow. One can shrink \(\delta\) further for arbitrarily small desired band widths. Removing the artificial anchor, if any, preserves all original samples and strict victories.

The bit bound is polynomial for fixed centers: the preliminary topological endpoint positions are integers at most \(2n\); \(f\)-knots have integer starts and rational ends with denominators \(O(n)\), lie in an \(O(n)\)-size coordinate range, and \(f(x)-x\ge1/O(n)\). On this finite range, inverse fundamental-interval iteration needs \(O(n^2)\) rational affine steps of \(O(\log(n+1))\)-bit parameters. Hence the conjugated rational endpoints have polynomial bit length, also after multiplying by the relevant positive ratio. Subsequent finite gap insertions, interpolation in constant-dimensional matrices, and taking the displayed reciprocal integer scale preserve polynomial bit length. No bound on the later generic literal-envelope perturbation is required here.

## 7. Arbitrarily prescribed rational centers and substitution

For four increasing centers \(c_0<c_1<c_2<c_3\), replace \(R,r_j,L_l,D\) by the corresponding formulas with \(c_j\). Their nonzero signs agree with the displayed matrix. Each two-active determinant is nonzero, by the two-by-two Cauchy determinant formula
\[
 \det\left[\frac1{c_j-c_l}\ \frac1{c_j-c_m};
            \frac1{c_k-c_l}\ \frac1{c_k-c_m}\right]
 =
 \frac{(c_j-c_k)(c_m-c_l)}
 {(c_j-c_l)(c_j-c_m)(c_k-c_l)(c_k-c_m)} .
\]
(The notation in square brackets is a two-row matrix.) Multiplying rows/columns by the nonzero derivative factors preserves nonsingularity. The ordered-center domain is connected, so for each two-active sign quadrant the two boundary rays retain their circular order relative to each other and the coordinate axes as centers vary. Thus the cone classification is unchanged except that each numeric ratio is replaced by the relevant triple-column magnitude ratio. In particular the type0 central ratio \(r_0=|D_{2,0}/D_{1,0}|\) is strictly below the type3 ratio \(r_3=|D_{2,3}/D_{1,3}|\) (also seen directly from increasing \(c_j\)). Define \(t_i=x_{i2}/r_0\), \(s_i=x_{i1}\), \(K=r_3/r_0>1\) and replace multiplier 4 by \(K\) throughout the central construction. All other constraints are precisely the same normalized-magnitude monotonicities, independent of centers. Every rational operation remains valid. The physical sample estimate in section 6 already allows these arbitrary centers.

For the local substitution statement, start from any strict rational cubic sampled word and a label \(X\) appearing in at most four specified sampled positions, with no other retained occurrence of \(X\). Pad with empty blocks and extra distinct rational centers if fewer than four. Replace those occurrences with four partial permutations on a fresh common alphabet whose combined word is DS(3). Obtain the cubics \(P_i\) just constructed near the corresponding actual old sample centers. Remove \(X\) and use \(p_X+\epsilon P_i\) as the new curves. At original \(X\)-winning sample centers a sufficiently small neighborhood still strictly beats all other old curves; choose local bands inside these neighborhoods. Then after fixing the finitely many new sample times, sufficiently small positive rational \(\epsilon\) preserves the old-other victories outside and all old \(X\)-margin comparisons in the new bands. Within the fresh family the common \(p_X\) cancels and \(\epsilon\) is positive. This is exact physical weak cubic substitution, not a disguised change of time variable on the parent word.

## 8. Independent replay

The companion pure Python check.py independently derives the anchor sign options by compressing pair words, constructs the eight port lists, checks the central ordering DAG and rational multiplicative conjugacy, fills all rational magnitude gaps, solves every missing-center value and verifies its strict positivity, interpolates every actual cubic, and tests exact homogeneous integer score values at all specified samples. It verifies every actual derivative as well as all strict lower-envelope inequalities. It enumerates all canonical arbitrary-occupancy four-block partial-permutation stocks up to three labels, then uses independent random permutations filtered by DS(3) and a separate incremental insertion generator for much larger legal stocks. Unequally spaced rational centers are independently exercised. The finite replay is a control of the analytic theorem and does not stand in place of any arbitrary-size step.
