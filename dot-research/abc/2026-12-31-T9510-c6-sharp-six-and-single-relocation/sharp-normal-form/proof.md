# C6: sharp at least six straddling lines at one middle all-equal word of every proper normal-form HJ(4,3) straight stock

**Theorem.** In the proper straight HJ(4,3) dual-plane normal form of the preceding packets (all labels distinct finite, prescribed segment intersections, distinct supporting lines at shared labels), at least one of the two middle labels of its body diagonal lies strictly internally to at least six of its seven incident segments. This is sharp: the exact previously constructed proper nonprojective straight stock has all-equal straddling profile [1,6,6,1]. It may escape the seven-direction obstruction but cannot escape both six-stars. This theorem concerns straight-segment starting architectures admitting the proven dual-plane normal form. It is not a lower or upper bound for arbitrary noncollinear full tetrahedral embeddings and does not solve HJ(4,3).

## Preliminaries: pair-cube signs and baseline rows

Relabel the four symbols by their body order r_0<r_1<r_2<r_3. In affine coordinates on the body, normal forms give vectors K_i∈R³ with nonzero A_i=Σ_j K_{i,j}. For any pair s<t and subset B of three coordinate indices, write
  M_{s,t}(B)=Σ_{j∈B}K_{t,j}+Σ_{j∉B}K_{s,j}.
The pair subcube homeomorphism and proper projective chart-cut lemma of the preceding packet give: all eight mixed sums are nonzero, and all same sign or exactly one isolated corner of opposite sign. The endpoints are A_s,A_t. For opposite-sign pair, the isolated M endpoint is necessarily smaller absolute A, |larger A|>2|smaller A|, and every six mixed corner sum has sign(A_s+A_t). For same-sign pair, a mixed exception may flip exactly one of its six nonbody directions. It affects the complementary direction when viewed from the other symbol.

At a middle all-equal word ttt, the body direction straddles. For six other directions, the baseline contribution from any symbol s≠t has sign
  b(t,s)=sign(A_s+A_t) sign(r_s−r_t);
a same-sign pair with a unique mixed-corner exception flips that sign for just one nonbody mask. If its three baseline contributions are mixed, a nonbody direction fails to straddle only if all three signs after its exception flips match. Its baseline triple has one contribution of one sign and two of opposite sign. Losing two different directions would require the unique-sign contribution to flip in one direction, and both other contributions to flip in another direction; all three incident symbol pairs must carry mixed exceptions. (The unique contribution cannot flip in two distinct directions; neither can either of the other two.) Thus a mixed baseline row with at most two mixed exceptions loses at most one of six directions.

The middle 1 and2 cannot both have monochromatic baseline rows. Antisymmetry b(t,s)=−b(s,t) would force opposite monochromatic signs. Taking row1 positive and row2 negative implies A0+A1<0, A2+A3<0, but A0+A2>0, A1+A3>0, a contradiction after summing; reverse case likewise. Therefore if the A_i do not all have the same sign, at least one mixed middle row has at most two same-sign partners, hence at most two mixed exceptions, so at least five nonbody directions and the body straddle. This proves the theorem for every mixed-sign pattern.

## Equal-sign case: interval order representation

Multiply all K by −1 for purposes of sign/interval analysis if necessary, so all A_i>0. For each axis j define the interval
  I_{i,j}=[K_{i,j}−A_i,K_{i,j}].
For same-sign pair, a negative mixed sum at singleton subset B={j} is exactly U_t<L_s, i.e. I_t strictly left of I_s; negative at B=[3]\{j} is I_s strictly left of I_t. Here U means interval upper endpoint and L its lower. Each pair can have at most one strictly separated axis; all other mixed sums are strictly positive.

For each coordinate axis j, the corresponding equality slice has a proper planar 4×4 grid of row/column supports
  row_i: x=r_i+U_i y,   col_i: x=r_i+L_i y,
  U_i=K_{i,j}, L_i=K_{i,j}−A_i.
Indeed with dual-plane forms (after scaling each α by A) α_i=x−r_i h−K_{i,y}y−K_{i,z}z, the equality slice y=0 gives this formula for j=z and z=0 for j=y. In y=z, the two slopes are A_i−K_{i,x} and −K_{i,x}; reflect the transverse coordinate and exchange row and column to obtain U=K_x, L=K_x−A. If all original A are negative, first recover the displayed U=K,L=K−A formula in each slice by the indicated coordinate choice, then reflect its transverse coordinate once more. The slopes become −K and −K+A, exactly U'=K' and L'=K'−A' for K'=−K,A'=−A>0; no additional exchange is needed in this last reflection. Body coordinate r order is preserved. Properness means row segments are pairwise disjoint, column segments likewise, and row/column crossings at prescribed distinct labels are included in their segments.

### Planar monotone-chain obstruction

In any such proper planar grid, three disjoint intervals cannot form a monotone chain in body order. Suppose i<j<k and U_i<L_j<U_j<L_k. In the half-plane y=−s≤0, let
  a=(r_j−r_i)/(U_j−U_i)  (row_i,row_j meet),
  b=(r_k−r_j)/(L_k−U_j)  (row_j,col_k meet),
  c=(r_j−r_i)/(L_j−U_i)  (row_i,col_j meet),
  d=(r_k−r_j)/(L_k−L_j)  (col_j,col_k meet).
All times positive, a<c and d<b by interval lengths A>0. Row_i is active along s from0 to at least c>a; row_j is active from0 to b. Proper same-family separation therefore forces b<a, otherwise rows meet within both closed segments. Col_k is active from0 to b>d, and col_j from0 to c; same-family separation forces c<d. Hence b<a<c<d<b, contradiction. Reverse monotone interval chain reduces by reflecting y while exchanging row/column, so no increasing or decreasing chain of length3 along the body order. This uses real planar incidences, not an abstract interval-order restriction.

### Common-right two-sum obstruction

If along some axis y both intervals I_a and I_b lie strictly to the left of I_c, then a,b cannot be strictly separated along any other axis x. Suppose I_a left of I_b along x (otherwise swap a,b) and let z be the remaining coordinate. From those two separations the following mixed sums are strictly negative:
  K_{a,x}+K_{b,y}+K_{b,z}  < 0   (a,b separation on x),
  K_{a,y}+K_{c,x}+K_{c,z}  < 0   (a,c separation on y).
But the following mixed sums are strictly positive:
  K_{a,x}+K_{a,y}+K_{c,z}  > 0,
  K_{c,x}+K_{b,y}+K_{b,z}  > 0.
Indeed in each of pairs a,c and b,c the unique negative corner is separation on y (choose the right interval's other two components and the left interval's y component); the displayed sums choose just one of those other components and hence are different corners. The two negative sums equal exactly the two positive sums after collecting coordinates, contradiction. This argument uses only the proper binary-cube single-exception signs, and is an exact two-sum identity.

## Combine to rule out two middle profiles ≤5

All A same positive sign means the two middle baseline rows each mixed, with signs given by body order. Suppose both middle words have at most five total straddling directions; both lose at least two out of six nonbody directions. At t=1 the only way is: pair01 flips a mask S, and pairs12 and13 both flip a distinct common mask T. At t=2 the only way is: pair23 flips a mask U, and pairs02 and12 both flip the same mask V, with U≠V. The complementary-mask relation for pair12 gives V=[3]\T. In particular all five pairs 01,02,12,13,23 have mixed exceptions.

If T is the singleton of axis b, the direction-mask/interval correspondence at the lower symbol 1 says I_1,I_2 and I_1,I_3 on axis b satisfy I_1<I_2 and I_1<I_3. The complementary V at symbol2 says I_0<I_2. Here < means interval strictly left, not just left endpoint order. For pair01, if it is also separated along b, then S≠T implies I_0<I_1, since at the higher symbol a singleton flip corresponds to its interval strictly left and complement flip to the preceding interval strictly left. Thus I_0<I_1<I_2 is a forbidden monotone triple in the body order. If pair01 separates along a different axis, the common-right lemma applies to I_0,I_1 both left of I_2, again contradiction.

If T is the complement of a singleton b, reverse the above three interval relations: I_2<I_1 and I_3<I_1, and I_2<I_0. Now consider pair23, whose flip U differs from singleton V. If separated along b this forces I_3<I_2, hence the forbidden reversed monotone triple I_3<I_2<I_1. Otherwise I_2,I_3 both left of I_1 contradict the common-right lemma along the differing axis. All cases contradiction. Thus at least one middle all-equal word has at least six straddling incident lines.

The sharp positive witness [1,6,6,1] is the earlier exact proper nonprojective normal stock K=[[96,26,-5],[83,95,-17],[6,-9,48],[8,-1,56]], body r=(0,299314,866675,1000000), with full 1830 segment-pair verification. This proves the sharp threshold for this architecture, not for arbitrary positionings of full tetrahedra.

## Independent finite control

check.mjs independently enumerates the 7^6=117649 assignments of no mixed exception or one of six oriented-axis exceptions for each of six symbol pairs in the all-same-positive sign case. Exactly 1050 assignments would make both middle words have five straddling directions; every such assignment has a monotone triple interval chain (378 entries), a two-negative-sum equals two-positive-sum sign contradiction (1020 entries), or both. There are 89 symmetry classes under coordinate permutations and reversal of body order; explicit chain or two-sum record for each is in result.json. The 30 assignments not rejected by the two-sum test all have the monotone chain. 2102 exact assertions. The theorem is analytical as above; the enumeration is an independent complete control, not needed for the logic.
