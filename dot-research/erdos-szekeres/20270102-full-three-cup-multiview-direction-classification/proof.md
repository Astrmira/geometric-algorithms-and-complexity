# Exact direction feasibility for common cup-width-three cores

This extends full-two-cup-core-direction-classification.md. For any finite direction set D with no antipodal pair and circular positive-run count r<=3 (as in the angular classification), there exists a real jointly anchor-free stock of **12 points** with maximum ordinary cup length exactly three edges in each specified observation. If there is an antipodal pair or r>3, no such stock exists by the chord theorem. Thus the direction criterion is complete for uniform cup budget a_i=3 as well. No negative-only cup constraint is imposed across these observations.

## 1. The six parent geometry

Choose the chord-admissible CCW triangle A,B,C from the direction theorem and its three cyclic barycentric interior points P_A,P_B,P_C of the previous full-two-cup construction. Parameters s>0 are sufficiently small for all observations, t=s^3, s<1/10.

For each observation whose lower chord is A->B, the six parent labels in increasing-x order are 0=A, 1=P_A, 2=P_C, 3=C, 4=P_B, 5=B. The other observations have analogous cyclic labels. All twenty ordered triples are strict and the exact cup list is 012,013,014,023,345. Thus a cup of parents has at most three vertices.

Refer to inner parent clusters in an A->B observation as P,Q,R replacing parent labels 1,2,4. In reference triangle (0,0),(2,0),(1,1), their unoriented radial line slopes (line from corner to respective parent) are

    r_P=t/(2s+t),
    r_Q=(s+t)/(s-t),
    r_R=-s/(s+2t).

The following strict comparisons follow from the six-point coordinates, with s^2+st+t^2>t:
* Parent slopes P->Q, P->C, P->R all strictly above r_P.
* P->Q strictly above r_Q; P->R strictly above r_R (positive versus negative).
* Q->R strictly below r_Q (negative versus positive) and strictly above r_R.
* C->R strictly below r_R, with cross multiplication sign -2t.
The comparisons P->Q versus r_Q and Q->R versus r_R both have cross multiplication sign 2(s^2+st+t^2-t)>0, as checked in the prior full-two-cup proof. All these signs, with the indicated projection order and orientation of the radial line, transfer by a determinant-positive affine map to the actual triangle.

## 2. Replace each inner parent by a three-label microcluster

At a corner V in {A,B,C} with parent P_V let u=P_V-V. Choose a transverse vector w with det(u,w)>0. In the reference triangle choose w at A, and use the images under its cyclic affine permutation for B,C (this map preserves orientation). Replace P_V by

    X1=V+(1-e)u,
    X2=V+u+e^2 w,
    X3=V+(1+e)u+e^3 w,

with e>0 sufficiently small. All three labels of each cluster remain strictly interior to the original triangle.

The parent projections are distinct and each radial u has nonzero projection because V and P_V were strictly ordered. For sufficiently small e the O(e) radial separation dominates the O(e^2) transverse terms, and a cluster's projected order follows the sign of its radial projection. In the A->B observation cluster P occurs in order 1,2,3 (P_A follows A), while Q,R each occur in order 3,2,1 (P_C precedes C and P_B precedes B). The parent block order is preserved. Finite D permits one uniformly small e. All distinct-parent triple orientations remain their strict parent signs by continuity.

The radial determinants within any cluster, writing d=det(u,w)>0, are

    det(X1-V,X2-V)=(1-e)e^2 d >0,
    det(X1-V,X3-V)=(1-e)e^3 d >0,
    det(X2-V,X3-V)=-e^2 d <0.

Its internal determinant is

    det(X2-X1,X3-X1)=e^3(e-2)d <0     (0<e<1).

Thus P is internally a cap (a cup can use at most two P labels), while reversed Q,R are internally cups (at most three labels). In either reversed cluster, the turn on its first two labels followed by its associated corner is cup, by reversal of the negative radial determinant for X2,X3. The turn on its last two labels followed by its associated corner is cap, by reversal of the positive radial determinant for X1,X2.

All internal cluster slopes in reference projection tend to their corresponding radial slopes as e tends to zero. Hence the strict cross-parent slope comparisons above hold uniformly for any representatives versus their internal cluster edges at small e. Any triple involving two members of a cluster and a different parent not its own corner is strict for sufficiently small e: the normalized secant converges to the radial line and that line does not contain the distinct parent (the original parent triple was strict). The own-corner and all-within-cluster triples have the explicit strict determinants above. Distinct-parent triples are strict by continuity. Thus the stock is actual general position.

## 3. All possible five-point cup chains excluded

Work in an A->B observation; cyclic symmetry of the construction and affine orientation control give the other views. Any actual cup using several blocks has a subsequence containing one point of each block that is still a strict cup. It therefore uses at most three different parent blocks (the parent no-four-cup theorem). With exactly three, their index triple must be one of the five cup triples listed in section 1.

Three joining rules from the strict comparisons and small-e construction:
* A cup that has used P then enters Q or R cannot use a second Q or R label (cross slope P->Q/R exceeds every local slope in that entered cluster).
* A cup using Q then R cannot use two Q just before crossing (Q local slopes exceed Q->R), nor two R after crossing (cross exceeds R local slopes).
* In Q or R, using all three labels followed by its own corner gives a last cap turn (the reversed last-pair determinant above).

Exhaust the cases:
1. A cup with one parent uses at most three labels (P at most two, corner blocks singleton).
2. With two parents and one a corner, at most four labels are available. If both are inner clusters, P->Q/R allows at most two P and one later, while Q->R allows at most one of each.
3. For parent triple 012 or 014 the count is at most one A, two P, one Q/R, totaling four. For 013 both extreme blocks are singleton and the middle P at most two, also four.
4. For 023 or 345 the extreme blocks are singleton and the inner Q or R cannot contribute three followed by its corner, so again at most four.

There is therefore no five-point cup.

## 4. Actual four-point endpoint cups

A starting four-point cup is A, first P, second P, any Q. Its first radial turn is cup by det(X1-A,X2-A)>0, and its second turn is cup because P's local slope is near r_P and P->Q is strictly above it.

An ending four-point cup is C, first R, second R, B (R's order is X3,X2,X1). Its first turn is cup because C->R is strictly below the local slope r_R; its second is cup by reversal of det(X2-B,X3-B)<0.

These witnesses are genuine, so the maximum cup length is exactly three edges in every observation. The global hull stays the same triangle and has in each view its original prescribed lower chord. Hence there is no internal lower anchor nor either endpoint a=3 anchor, in any view. The stock of three hull labels plus three microclusters each of three labels is jointly anchor-free as asserted.

## Scope

This provides common-core direction sufficiency for uniform ordinary cup widths two and three. The proof specifically counts the three-point microclusters; arbitrary larger a requires a distinct construction or argument. It makes no claim that the signed-sector negative-only cup restriction holds simultaneously in these views. The real perpendicular saturated-six signed example remains separate.
