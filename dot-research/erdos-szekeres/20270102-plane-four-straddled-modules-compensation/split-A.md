# Straddled split-A module: arbitrary downset plane compensation

## Macro and orientation

Start with positive cyclic motif A,B,C (B->C role0, C->A role1, A->B role2). Replace A by two consecutive macro centers P,Q whose external directed role comparisons equal A's: C->P,Q in role1 and P,Q->B in role2. The internal pair is P->Q in role1. The two positive motif sums T_P=a(B)+c(C)+d(P), T_Q=a(B)+c(C)+d(Q) satisfy T_P<T_Q because the internal role1 edge increases d. Suppose they straddle zero: T_P<0<T_Q. This is the nonprime representative with split A and internal role1.

Let own child bodies K_P,K_Q,K_B,K_C be arbitrary compact coordinatewise downsets in R^3_+, with axis maxima p_x,p_y,p_z etc. Use P=pi_yz K_P, Q=pi_yz K_Q, B=pi_xz K_B, C=pi_xy K_C. Also P_xy is the xy projection of K_P. All projections are genuine and Minkowski sums embed their omitted coordinate as zero.

The maximal plane-admitted proper mixed masks for the order (P,Q,B,C), role bits 1,2,4, are

  (3,6,0,0), (2,6,5,2), (6,0,4,3), (6,0,5,1), (2,4,5,3), (2,6,1,3).

These come from exhaustive macro chain/sign enumeration. One can also see the Q-positive mixed patterns with extra P_y directly: C->P->Q is a role1 chain, adding P as an internal/prepended role1 vertex does not spoil the displayed Q-motif plane-cut endpoint signs. Each allocation below names the appropriate mask or subset.

**Theorem.** The union H of these Minkowski sets and the four own bodies has volume at least the sum of their own volumes, for arbitrary compact downsets.

## Five disjoint slabs/prisms

Set I=b_x+c_x, J=p_y+q_y+c_y, K=b_z+p_z. Use actual projection fiber heights as in preceding slab proofs.

1. Negative P AB, in P+B+[0,c_x]e_x (6,0,5,1):

  x=c_x+xi (0<xi<=b_x), 0<=y<=p_y,
  0<=z<=B_z(xi)+P_z(y).

Volume b_x area(P)+p_y area(B).

2. Negative P CA, in C+P+[0,b_z]e_z (6,0,4,3):

  0<=x<=c_x, z=b_z+zeta (0<zeta<=p_z),
  0<=y<=C_y(x)+P_y(zeta).

Volume p_z area(C)+c_x area(P). Distinct from slab1 by x.

3. Positive Q AB with P_y extension, in Q+B+[0,c_y]e_y+[0,p_y]e_y (2,6,5,2):

  0<=x<=b_x, y=p_y+c_y+eta (0<eta<=q_y),
  0<=z<=Q_z(eta)+B_z(x).

Volume b_x area(Q)+q_y area(B). Disjoint from 1 by y>p_y and from 2 because 2 has y<=c_y+p_y.

4. Positive Q CA with P_y extension, in Q+C+[0,b_x]e_x+[0,p_y]e_y (2,6,1,3):

  x=b_x+xi (0<xi<=c_x), 0<=z<=q_z,
  p_y+C_y(xi)<y<=p_y+C_y(xi)+Q_y(z).

This is a translated prism of volume c_x area(Q) ONLY. We do not count an additional C term here. It is obtained by selecting (xi,C_y(xi),0) from C_xy, the two axis offsets, and Q's y fiber at z. It avoids 1 by y>p_y, and 3 by x>b_x. If it could meet 2, then x<=c_x, so C_y(x)<=C_y(xi) since xi=x-b_x<=x. The y height of 2 is <=C_y(x)+p_y<=C_y(xi)+p_y, disjoint from the strict prism y interval.

5. Negative P BC, in B+C+[0,p_y]e_y (subset of mask 2,4,5,3):

  y=p_y+eta (0<eta<=c_y), 0<=z<=b_z,
  0<=x<=B_x(z)+C_x(eta).

Volume c_y area(B)+b_z area(C). Disjoint from 1 by y>p_y, 2 by z<=b_z, and 3 by y<=p_y+c_y. If it met prism 4, x=b_x+xi<=B_x(z)+C_x(eta)<=b_x+C_x(eta), so xi<=C_x(eta). Thus eta<=C_y(xi), contradicting prism 4's strict y>p_y+C_y(xi).

These five disjoint regions pay exactly

  I area(P)+I area(Q)+J area(B)+K area(C).

They lie in x<=I,y<=J. The Q-related slabs 3 and 4 may extend in z beyond K, but they are disjoint from C's own body even there: 3 has y>c_y; 4 at x=b_x+xi either has x>c_x or y>C_y(xi)>=C_y(x). The other three slabs have z<=K.

## Exterior tails

The displayed quotas pay the own P,Q volumes truncated along x<=I, own B along y<=J, and own C along z<=K.

Keep B's own y>J tail: all slabs have y<=J, and C own y<=c_y<=J. Keep C's own z>K tail: slabs 1,2,5 have z<=K, and slabs 3,4 avoid C by the preceding direct projection argument. B/C own x extents are <=I, so neither interferes with the remaining far-x region.

P and Q tails x>I can overlap, but their internal compatible mixed pair P_xy+Q_yz (mask 3,6,0,0) pays their fiber sum. At fixed x>I,z the own y heights of P and Q are bounded by P_y(x) and Q_y(z). If both actual heights positive, the mixed pair has y capacity their sum (choose the projected points at that x and z); if only one exists, keep own. Thus by Fubini the available union outside x>I pays both actual own tails without any overlap. This region is disjoint all previous allocations.

Consequently total allocated volume is at least the sum of the four own volumes, as required.

All strict lower interval endpoints merely avoid boundary overlap; zero-width cases have zero-volume slices. The proof uses true projected fiber maxima, and does not treat them as independent rectangular extents.
