# A strict adjacent-tope local minimum on the verified Latin tripartite real gradient chart

Pure combinatorial/algebraic method boundary on C3's already verified complete tripartite cyclic Latin family. Shows that minimizing positive-shore cardinality by improving moves between adjacent real-kernel sign chambers can fail at linear excess, even on an easy true YES. No general local-search/runtime lower bound or new physical stock is asserted.

## 1. Verified chart and objective

Use the actual N0=3m² material/row cyclic Latin inventory of the earlier C3 theorem, for odd m>=3. Its real homogeneous kernel was shown exactly to consist of oriented potential differences on the complete tripartite graph K_(m,m,m):

h_AB(i,j)=p_{A_i}−p_{B_j},
h_BC(j,k)=p_{B_j}−p_{C_k},
h_CA(k,i)=p_{C_k}−p_{A_i},

with vertex potentials modulo common translation. Every edge is an actual material, and every actual row is a cyclic triangle whose homogeneous sum is zero. Thus any strict sign tope of this chart has a genuine mixed-sign row split. The positive-shore objective is the number of these oriented edge differences that are strictly positive.

An exact optimum of m² is attained by the part-constant potential order A<B<C, since all AB and BC differences are negative and all CA differences positive. Its positivity clamp selects all CA materials and gives one selected edge in every row. The general cubic positivity count bound guarantees this is a global minimum.

## 2. A strict nonoptimal adjacent-chamber local minimum

Take the strict interleaved order of all vertex potentials

A_0 < B_0 < C_0 < A_1 < B_1 < C_1 < ... < A_(m−1) < B_(m−1) < C_(m−1).

For example assign consecutive integer values. The resulting homogeneous direction has no zero material edge difference.

The cut-chart hyperplane arrangement consists precisely of potential equalities between vertices in different parts (within-part equalities are not material hyperplanes). The sign chamber of this interleaved order is nevertheless exactly the full ordered braid chamber, modulo translation: all 3m−1 consecutive vertex comparisons are across different parts, hence material comparisons, and their strict inequalities force the entire ordered chain. Conversely any potentials satisfying that full order have all the same material signs. The chamber closure is given by the consecutive weak inequalities; in the translation quotient they are independent coordinate gaps, so its codimension-one facets are exactly the consecutive equality boundaries with all other gaps positive. At a relative interior point of such a facet only those two consecutive vertex potentials become equal, and as they lie in different parts exactly one material equality hyperplane occurs. Crossing the facet reverses just their order, hence flips exactly that edge sign and no other. These are all adjacent sign chambers across facets.

Every consecutive comparison in the displayed order has its oriented edge difference negative: A_i−B_i<0, B_i−C_i<0, and C_i−A_(i+1)<0 where defined. Crossing any adjacent chamber facet flips this single negative difference to positive. Thus the positive-shore objective strictly increases by one for EVERY adjacent-tope move, making this chamber a strict local minimum (with the conventional adjacent chamber graph where moves cross a common facet).

Its actual objective value is easily counted. Positive AB differences occur when i>j, count m(m−1)/2. Positive BC differences similarly count m(m−1)/2. Positive CA differences occur when k>=i, count m(m+1)/2. Therefore

|P_local|=(3m²−m)/2,
|P_local|−|P_opt|=(m²−m)/2.

The excess divided by N0 tends to 1/6. This is a strict linear excess in an actual chart with an explicit exact target. Taking the sign complement of this local direction gives a larger shore, since |P_local|<N0/2; merely trying the direction and its negative does not resolve it. A local algorithm forbidden to increase objective at a single adjacent move cannot escape this chamber, although other starting chambers or larger nonlocal moves may succeed readily.

## 3. Accepted exact-repeat lift scope

On the mother's previously verified deterministic rank-preserving logarithmic-girth lift, real and binary base dimensions coincide, so the real kernel repeats exactly as well. The actual real normal hyperplanes are then the same distinct base potential comparisons, with L parallel copies of every physical edge-normal row. The chamber decomposition is unchanged, and each sign contributes physical multiplicity L. The same adjacent move has strict increase L, and both global minimum and local excess above are multiplied by L. Thus normalized excess tends to 1/6 on this accepted growing family too. This uses the exact real-repeat and verified base representation; it is not a claim of automatic graphic recognition or arbitrary lift behavior. No new raw lift is generated.

The result is specifically a strict counterexample to adjacent-tope descent as a generic optimal positive-shore heuristic. It does not assert computational hardness, impossibility of other structural algorithms, or an actual legal-defect lower for the true YES inventory. The earlier exact six-target-cube classification supplies an elementary alternative on this same measured family.
