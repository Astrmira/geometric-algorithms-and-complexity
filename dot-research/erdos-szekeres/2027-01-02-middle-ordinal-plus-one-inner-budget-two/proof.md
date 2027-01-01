# G2 mass for an ordinal-sum middle stock with one additional strictly inner point

Status: PROVED. This extends the pure ordinal-sum budget-two theorem to a non-ordinal class with one isolated middle element. It gives, in particular, saturation of old ordinal-sum equality against insertion of a point strictly inside every old anchor triangle. General outer or partially comparable insertion and multiple isolated witnesses are not claimed.

## 1. Statement

Actual GP stock normalized a=(0,0), b=(1,0), all interior points strictly above and between anchors in x. Among the interior points, distinguish one point p. The old points form X_0,...,X_{k-1}, nonempty antichains in the exact middle strict order, and all pairs across X_r,X_s, r<s, are M in that direction (an ordinal sum). The new p lies strictly inside every triangle a,i,b of every old point i. Equivalently r_p>r_i,s_p>s_i for the positive projective coordinates r=x/y,s=(1-x)/y. Thus it is middle-isolated relative to all old points, but it can lie anywhere in original x order.

All actual interior fees including p are positive integers; H ranks refer throughout to the fully augmented geometry unless a restriction is specified. The pinned budget G=max_J[sum_{adjacent a,J,b}(H-1)-1-sum_J t] satisfies G<=2. Then
  sum_{i old}2^(-t_i)+2^(-t_p)<=2.

If k=1 the entire stock is compatible and the earlier compatible-order theorem gives the result directly. Below let k>=2. The cross-level M relation ensures H_ab>=4, so G=2. The theorem closes the desired budget-two upper bound on this class. We make no assertion about whether the bound is attained in the subclass k>=2 with an added inner point.

More generally, if the extra point is arbitrary above the chord (possibly M-comparable to some old levels), the same proof gives mass<=2 whenever the residual common intersection defined below contains either a non-strict-half-integer center or a strict-half-integer center h+1/2 for which p is strictly inside every anchor triangle of BOTH central levels X_h,X_{h+1}. Only those two levels use the inner condition. This is a scoped sufficient condition for partial comparabilities, not a claim that such a center always exists.

## 2. Old ordinal residual inequalities remain valid in the augmented stock

Write A_i,B_i for the exact pinned potentials, A_i>=H_ai-2, B_i>=H_ib-2, B_i+A_j>=H_ij, t_i=A_i+B_i-1, for selected-label stock including p. In each old level X_r let alpha_i^r=H_ai^r-2, beta_i^r=H_ib^r-2, h_i^r=alpha_i^r+beta_i^r restricted to X_r plus a,b, without p. As in the old ordinal-sum theorem define residual
  a_r=min_{i in X_r}(A_i-alpha_i^r), b_r=min_{i in X_r}(B_i-beta_i^r).
The old rank lower bounds remain true by monotonicity of geometric ranks. In particular a_r>=1 for r>0 and b_r>=1 for r<k-1 (cap extension via adjacent M level), and b_r+a_s>=s-r+1 for r<s. Recall the latter follows from a cup made of local outgoing R cup, M chain through the intermediate levels, local incoming L cup and a cap made of local outgoing L cap, one M edge and incoming R cap. Every M chain is a cup because H_ab<=4. Also the old mass in X_r is at most 2^(1-a_r-b_r) by compatible-level Kraft.

Set a'_r=a_r-1_{r>0}, b'_r=b_r-1_{r<k-1}. Then the intervals [r-a'_r-1/2,r+b'_r+1/2] intersect pairwise, hence have a common z clamped to [0,k-1]. Let E(r)=max(0,ceil(|r-z|-1/2)), W(r)=2^(-1-E(r)) for integer r. The old mass at each interior level is at most W(r), and at endpoints at most 2W(r). The doubled endpoint terms precisely account for the omitted infinite-lattice tails. Thus if z is not a strict half integer the total old mass is at most 3/2, which proves the result since t_p>=1. Assume henceforth z=h+1/2 strictly half-integral. The two central levels X_h,X_{h+1} both have lattice upper bound
   lambda_r = 1/2 for a nonendpoint level, 1 for either endpoint.
The total lattice bound is 2. We will deduct the weight of p from just the two central levels by a true geometric rank comparison.

## 3. Local compatible augmentation and preserved old cap extensions

For each of the two central levels X_r, augment its restricted stock by p only, write overbar-alpha, overbar-beta, overbar-h for its true ranks. This stock remains compatible because its own triangles are nested and p is strictly inside all of them. The compatible product Kraft proof gives
  sum_{old i in X_r}2^(-overbar-h_i) <= 1-2^(-overbar-h_p^r).

Crucially, the two anchored *cap* ranks of every old i in X_r are unchanged upon this local insertion. Here is a fully geometric proof. In a compatible one-sided stock, every interior edge of a cap a-to-i is R (M absent, L exceeds the mean of its preceding anchor slopes), and every interior edge of a cap i-to-b is L (R is below the mean slope of the following tail to b). An R edge in original increasing x order has increasing r,s, while an L edge has decreasing r,s. Because p strictly exceeds all old r,s, no R path can use p before ending at an old i, and no L path can use p after starting at an old i. (p is never the anchor or the old endpoint.) Thus p cannot belong to either anchored cap of an old i in this local augmented stock. The two cap maxima are the same as before, although the two cup maxima may rise.

For r>0 the full incoming cap at each old i extends its restricted old cap by at least one genuine edge: prepend an earlier-level M vertex before its first interior vertex, after a, with strict slope decrease because the local interior cap edges are R. For r<k-1 the full outgoing cap similarly extends via a later-level M edge after the last old vertex, before b, since the local cap uses L. Those extensions still apply to the local augmented cap ranks, which did not change. The full cup ranks dominate the local augmented cup ranks by simple restriction. Therefore for every old i in X_r,
  H_ai-2 >= overbar-alpha_i + 1_{r>0},
  H_ib-2 >= overbar-beta_i + 1_{r<k-1}.
By singleton pressure t_i>=H_ai+H_ib-5, this gives
  sum_{old i in X_r}2^(-t_i)
  <= lambda_r (1-2^(-overbar-h_p^r))
for either central level, where 2^(1-1_{r>0}-1_{r<k-1}) is exactly its lattice bound lambda_r. This calculation does not assume equality in any old level or residual. It may also be used off center but the sharper globally summable lattice bound was retained there.

## 4. The two deducted parts cover the actual fee of p

Let h_p=H_ap+H_pb-4 in the full augmented stock. Since p is strictly inner than every old level, the local stock X_r plus p has U_ap=1 and U_pb=1: a-to-p interior cups would have to use L edges, but the last old-to-p edge (if any) is R (r,s increase). Likewise a cup from p to b would have to use R edges, but any p-to-old edge is L. Thus overbar-h_p^r consists of its two cap ranks minus two. At least one of these local cap ranks has an interior old vertex: if a vertex of X_r is left of p, a,that vertex,p is a strict cap by R on the last edge; if it is right, p,that vertex,b is a strict cap by L on the first edge. The level is nonempty.

For either NONendpoint central level r, choose a local longest anchored cap of p with such an old interior vertex (at least one exists). If it is the incoming cap, all its interior edges are R and its first interior vertex q belongs to X_r. Prepend any vertex of the preceding level between a and q, using an M edge to q; the preceding anchor slope is above that M, and any following R edge below it. The result is an actual incoming cap to p, one edge longer. If instead it is the outgoing cap, append any vertex of the following level between its last old vertex q and b, using an M edge from q after local L, with strict decreasing slopes. Both external levels exist and all cross comparisons are M. These yield
  h_p >= overbar-h_p^r+1 for 0<r<k-1.
At either endpoint r simple monotonicity gives h_p>=overbar-h_p^r. Consequently in either case the amount deducted at a central level is
  lambda_r 2^(-overbar-h_p^r) >= 2^(-h_p)
since an interior lambda_r=1/2 is offset by the extra rank, and an endpoint lambda_r=1. The two central levels together deduct at least 2^(1-h_p), at least the actual mass 2^(-t_p) because t_p>=h_p-1 from its singleton paid score. All other levels retain their original lattice bound. The old total plus p's mass is therefore at most the full lattice sum 2. This proves the result.

## 5. Equality saturation corollary

If an old ordinal-sum stock has pinned G=2 and mass exactly 2, insertion of any GP point strictly inside each old anchored triangle, unselected as a paid label but included as rank witness, must increase the old-paid pinned score to 3. Otherwise that score would remain 2; choose a sufficiently large positive integer fee for p to suppress all written paths selecting it. The ordinary augmented G would then be 2, but its mass strictly greater than 2, contradicting this theorem. An insertion changes at most one H term of any written old path by at most one (every open connector interval disjoint, cup/cap on opposite chord sides), so this rise is exactly one. This covers the inner-to-all insertion branch; it is not a proof for general ordinal insertion.

## 6. Controls

The replay constructs genuine rational ordinal stocks with arbitrary numbers/masses of levels and mixed R/L local types, inserts a strictly inner p at any old x gap (including both x ends), verifies general position and true M/cap preservation, exact full and local ranks, the full residual interval/lattice center, exact central loss and fee controls. Another family extracts actual ordinal-sum-plus-one-inner-point stocks from random integer GP stocks. All loss inequalities are exact on dyadic integers. The proof holds independent of sampling.