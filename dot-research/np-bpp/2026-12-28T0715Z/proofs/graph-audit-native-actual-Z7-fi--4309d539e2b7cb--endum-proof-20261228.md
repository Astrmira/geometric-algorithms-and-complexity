# Exact integral H1 of the actual N42s socket chain: direct (Z/9)^s

Addendum to earlier verified N42 Z7 base and connected lowgirth directed triangle chain. ONE fixed additional arithmetic diagnostic on same base sockets (parent approved), no stock/tuning/lift. Portable graph_z7_fixed_punctured_smith_20261228.py (1,086B), result (824B).

## 1. Fixed punctured Smith data

Use original base integral cycle basis, chord×triangle boundary matrix H (36×42) from fixed forest. Remove actual triangle columns left socket row25, right socket row31, or both, no other changes. Exact Smith:
 full H: 35 ones and 9;
 H without25: same;
 H without31: same;
 H without25,31: same.
All ranks36, finite integral triangle-lattice index9. Because punctured lattice is subgroup of full boundary lattice in same integral cycle lattice, equal index implies they are actually EQUAL. In particular both socket triangle chains already lie in the integral span of the remaining original triangle boundaries, not merely rational. No explicit integer coefficient basis needed for this equality (index check suffices). Removed triangle classes in their punctured finite cycle quotients have order1. Fixed diagnostic computes all four SNF exactly, not randomized.

## 2. Global integral cycle decomposition and swap relations

In actual graph chain, keep all actual edge IDs including parallel socket copies. Choose same local tree containing both sockets per block as previous proof, global tree union omitting each next block left tree edge. Local cycle lattice C_i has rank36. Bridge cycles g_i=e_left(i+1)−e_right(i) are actual integral two-edge cycles. The union of local fundamental cycles for each C_i and s−1 bridge cycles is an integer basis of global cycle lattice. Indeed every global fundamental cycle for an ordinary local chord equals its local fundamental cycle plus 0 or ± one bridge, replacing omitted left tree edge in path; the omitted left chord's cycle is precisely bridge. Thus the listed cycles generate integral lattice; their number36s+s−1=global cycle rank, so integral basis (full generator set of free abelian group of same rank). No hidden cycles from gluing tree.

Let U_i be span over Z of all unchanged original triangle chains of block i (zero, one or two removed socket rows depending on position). Then C_i/U_i=Z/9 and missing socket triangle classes zero by §1. The modified actual right row of block i is original right triangle chain +g_i (replace right by left). Modified actual left row next is original left triangle chain −g_i. In quotient by all unchanged original triangle rows, each such modified row is just ±g_i, because original socket classes zero. They kill the corresponding bridge cycle generator and impose no relation on direct sum of local C_i/U_i groups. Consequently exact global integral homology

 H1(chain)=ker_Z ∂1/im_Z A^T ≅ direct sum_{i=1}^s Z/9.

The constant edge cochain mod3 vanishes on each bridge (sum+1−1=0) and each triangle, and restricts to specific nonzero h of original block on EACH direct factor. This is exact topological structure, not a statement torsion alone forces all-legal gap; actual Q owner bound and measured norm already separately proved. s=1 original result consistent.

Since global boundary lattice has odd index 9^s in integral cycle lattice, its mod2 reduction spans whole GF2 graph cycle space (use integral fundamental cycle basis, determinant index odd, equivalently Smith invariants odd). Thus actual homogeneous GF2 kernel exactly graph gradient as well, dimension5s+1 equals exact real kernel. This follows from actual chart/topology, not generic graph LP. No highgirth/exact-rank lift acceptance inferred; such transfer requires a separate theorem and its full conditions.

No new physical inventory or chain run; single fixed Smith base diagnostic and exact integral chain algebra.
