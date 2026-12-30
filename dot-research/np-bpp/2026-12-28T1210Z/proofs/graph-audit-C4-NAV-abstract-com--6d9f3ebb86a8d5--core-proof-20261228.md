# Cross-field intrinsic core correction: cheap matroid components, rational bridge footprints and rank-one obstruction

2026-12-28, Graph/C4/NAV. Pure rational and finite-field linear algebra. Connects C4's cross-field represented-normal rank acquisition to the earlier intrinsic supplied-partition orthogonal-core theorem. Different objective from C4's physical pin acquisition. Does not presume that arbitrary two charts are reductions of the same rational matrix.

## 1. Common p-unit pivot chart and exact cut correction

Let p be a prime, T an n by d matrix over the p-localized rational ring Z_(p) (denominators prime to p), of full column rank d over Q and with reduction Tbar of rank d over GF(p). Let K_Q=col_Q(T) and K_p=col_GF(p)(Tbar). This is a COMMON matrix with verified reduction, not just two unrelated actual charts that happen to have the same dimensions. For any actual coordinate-ID set S, define r_Q(S)=rank T_S over Q and r_p(S)=rank Tbar_S over GF(p), where T_S restricts rows to S. Then delta(S)=r_Q(S)-r_p(S)>=0, because any nonzero finite-field minor is the reduction of a nonzero rational minor. Total delta=0 by assumption.

For the real K_Q extended to R, the coordinate normals from its orthogonal projector are an invertible coordinate image of the row vectors T_j (in kernel parameter coordinates). Thus their matroid rank is r_Q(S). Over either field, the local support subspace K_F intersection E_B is isomorphic to ker T_{complement B} and has dimension

  a_F(B)=d-r_F(complement B).

In particular a_Q(B)=a_p(B)-delta(complement B). This does not confuse local supported dimension with rank of the rows inside B.

For a given coordinate partition B_1,...,B_b, define the field-intrinsic linear residual deficiency k_F=d-sum_i a_F(B_i). Over R this is exactly the unique minimum central orthogonal core dimension from the mother theorem. Over GF(p) it is merely the dimension outside the direct sum of support subspaces, not an assertion about a positive definite inner product or orthogonal projection in finite characteristic. The exact bridge is

  k_Q = k_p + sum_i delta(complement B_i).

For a two-way cut, lambda_F(S)=r_F(S)+r_F(complement S)-d, so

  lambda_Q(S)=lambda_p(S)+delta(S)+delta(complement S).

Thus every cheap field cut is a lower bound on its real counterpart, with exact computable corrections. If the full ranks differ, the analogous formula contains -(b-1)delta(all) for the deficiency difference and -delta(all) for lambda difference; positivity of the difference is not automatic. If the matrices are not genuine reductions of a common chart, even subset monotonicity need not hold. All statements here check the stronger premises explicitly.

## 2. Cheap component acquisition and exact bridge footprint formula

Use Gaussian elimination over GF(p) to choose an actual row basis A of size d. Its square pivot T_A has determinant a p-unit in Z_(p); the inverse entries also lie in Z_(p). Replace T by T T_A^-1, preserving both column spaces and making its actual anchor rows the identity over both fields.

On the anchor coordinate indices {1,...,d}, draw an edge between two indices if they cooccur with nonzero coefficients in some row of Tbar. Compute components I_1,...,I_s. Every nonzero cheap row has support contained in one I_i; anchors ensure its group is nonempty. These groups give the usual component partition of the represented cheap normal matroid on nonloop IDs. To verify: the row span on each group is exactly the corresponding coordinate span (all its anchor rows occur), hence a direct sum. Conversely any partition of the nonzero rows into a matroid direct sum allocates each anchor vector to its original summand, and each summand is spanned by anchors allocated there by projecting a basis expansion. Any row with multiple nonzero anchor coefficients joins those indices in the same summand. Consequently the cooccurrence graph gives the finest such partition. Zero rows over GF(p) are loops and can be assigned separately without affecting cheap normal rank.

In the rational normalized chart, define the actual bridge rows H to be those whose rational support meets at least two I_i. All other nonzero rational rows have support in a unique I_i; group their actual coordinate IDs in block B_i. This includes nonzero rational rows that were cheap loops (assign them to their single rational support block, not necessarily their original cheap singleton). Truly zero rational rows can be assigned arbitrarily or put in a zero block: they add no kernel directions or local rank. Collect H as a separate coordinate block (or split it into arbitrary subblocks), omitting empty blocks. Every anchor belongs to its corresponding B_i. Let d_i=|I_i|.

The exact real supported dimension in B_i is

  a_Q(B_i)=d_i-t_i,
  t_i=rank_Q( T_{H,I_i} ).

Proof: the parameter vector y satisfying Ty supported in B_i must vanish on all anchor indices outside I_i, because those actual identity rows lie outside B_i. With y supported on I_i, all other nonbridge rows outside B_i vanish automatically. The remaining equations are precisely T_{H,I_i} y_{I_i}=0. This characterizes the entire supported space, so rank-nullity proves the formula. Conversely any such y gives a genuine vector of K supported on B_i. The bridge-only block(s) have zero local supported dimension since ALL actual anchors lie outside and force y=0. Given T full column rank, parameter-space dimension equals physical supported dimension.

Consequently intrinsic minimum real orthogonal core for this explicit partition is

  k_Q = sum_i t_i.

This exact formula charges the ranks of the bridge projection separately onto every cheap component, rather than merely the global rank of bridge rows. All data and the rational projector certificate are mechanically computable in polynomial time by Gaussian elimination. An exact residual cap rho requires minimum core

  sum_i t_i + sum_i max(0,d_i-t_i-rho)
     = d - sum_i min(d_i-t_i,rho).

Thus if the *measured* bridge footprints are small and the cheap component ranks themselves fit the target cap, this acquires a favorable decomposition without any hidden real anchor labels or real partition search. No such smallness is universal. The simple estimates

  sum_i t_i <= sum_{h in H} #{i: support of row h meets I_i},

and, for at most s_0 touched components per bridge row, sum_i t_i<=s_0 |H|, follow by counting nonzero projected rows. The ranks can be smaller than this occurrence charge due to dependencies. Cross-field ranks in this proof are ordinary represented-normal ranks, independent of any particular actual Boolean target or offset; physical use needs separately checked affine chart/target semantics.

If H is empty, the rational row groups have no cross-support bridging. The real kernel splits directly by these coordinate blocks, hence orthogonally since their actual physical supports are disjoint. Cheap direct components by themselves need not suffice because the rational coefficient can be nonzero but vanish modulo p. The regrouped bridge isolation is an explicit valid partition, not claimed optimal among assignments of bridge rows or merges.

## 3. Strict rank-one bridge obstruction, exact controls

Take any d>=2, T over integers with n=d+1 rows: the identity rows first, then the single row h=(1,p,...,p). Full rank d over Q and GF(p), and common actual pivot the identity. The cheap last row reduces to e_1, so cheap normal matroid components consist of the first anchor with the last row, and the remaining d-1 singleton anchor IDs. This original cheap component partition has all cheap local supported dimensions 1 and k_p=0.

In the rational chart Ty=(y_1,...,y_d,y_1+p sum_{j>1}y_j). For the first cheap block (containing anchor1 and h), local support forces y_j=0 for j>1, and leaves y_1 free: a_Q=1. For every other singleton anchor j>1, local support forces y_l=0 for all l≠j and the bridge coordinate zero; p y_j=0 over Q, hence a_Q=0. Therefore the exact real intrinsic core for the ORIGINAL cheap component partition is d-1, despite k_p=0. The one bridge row has global rank1 but full component footprint d.

Isolating h instead, section 2's partition has all actual anchor blocks singleton, t_i=1 for each I_i, and bridge local dimension0; k_Q=d. The formula is attained, and is slightly worse than leaving the bridge assigned to the first block. This confirms why bridge isolation is a valid certificate, not an optimal assignment claim. It also proves that a bounded number or global rank of discrepant rows cannot alone bound real core loss relative to a cheap partition; projected ranks/footprints are the relevant parameters.

For a positive small control, let T=[I_4;(1,p,0,0);(0,0,1,p)] with identity pivot. Cheap groups each individual anchor, with the two extra rows parallel to anchors1 and3. Isolating both bridges gives t_i=1 all four, hence core4, while the original cheap partition has core2. If instead the extra rational rows each have support entirely within a larger cheap component (e.g. cheap group {1,2} already united by nonzero coefficient mod p), t_i=0 for that row and it charges no bridge loss. The formula reflects actual cross-component support rather than count of changed coefficients. These are pure rational finite controls, not native/physical inventories.

No general low cross-field defect, cheap partition, row sparsity, or solver bound. This is a verified conditional decomposition criterion, with a strict limitation of the rank-only shortcut.
