# Plane cyclic motif: arbitrary downset slab compensation

## Abstract setup

Let K_A,K_B,K_C be any compact coordinatewise downsets in the nonnegative orthant of R^3 with coordinates x,y,z. Include the origin; zero-dimensional cases are permitted. Write a_x,a_y,a_z, b_x,b_y,b_z, c_x,c_y,c_z for their coordinate maxima, respectively. Let

  P_A=projection of K_A onto the yz plane (embedded in R^3 with x=0),
  P_B=projection of K_B onto the xz plane (with y=0),
  P_C=projection of K_C onto the xy plane (with z=0).

These are compact coordinatewise downsets in their planes. Set I=b_x+c_x, J=a_y+c_y, K=a_z+b_z. The origin-anchored "central box" is [0,I] x [0,J] x [0,K]. Write [0,h] e_i for the closed coordinate-axis interval of length h. Minkowski sums are taken in R^3.

For negative orientation, let the mixed sets be

  M_AB = P_A + P_B + [0,c_x] e_x,
  M_BC = P_B + P_C + [0,a_y] e_y,
  M_CA = P_C + P_A + [0,b_z] e_z.

For positive orientation take instead

  M_AB = P_A + P_B + [0,c_y] e_y,
  M_BC = P_B + P_C + [0,a_z] e_z,
  M_CA = P_C + P_A + [0,b_x] e_x.

In either case let H be the union of the three mixed sets and the three original K_A,K_B,K_C.

**Abstract theorem.** Vol H >= Vol K_A + Vol K_B + Vol K_C for EITHER orientation. No convexity, equal widths, nonzero widths, realizability of the downsets, nor a proof of any general ES count is assumed.

These are precisely the two plane-compatible mixed-pattern families of a positive cyclic three-root macro, as established separately in the physical transfer lemma. The abstract proof is purely three-dimensional volume accounting.

## Negative orientation: three disjoint slabs

For y in [0,a_y] let A_z(y)=max{z:(0,y,z) in P_A}; for x in [0,b_x] define B_z(x) similarly. Other fiber-height functions use analogous notation. They are nonnegative measurable functions; the relevant compact downset fibers are intervals from zero to the stated maximum. Their integrals equal the corresponding pair areas.

In M_AB take the slab described by

  x=c_x+xi, 0<xi<=b_x;
  0<=y<=a_y;
  0<=z<=A_z(y)+B_z(xi).

Every point lies in M_AB: select (0,y,z_A) in P_A, (xi,0,z_B) in P_B with z_A+z_B=z, and the full axis c_x e_x. The height sum can always be split into two nonnegative lengths within the fiber bounds. Its volume is exactly

  b_x area(P_A) + a_y area(P_B).

In M_BC take y=a_y+eta, 0<eta<=c_y; 0<=z<=b_z; and 0<=x<=B_x(z)+C_x(eta). Its volume is

  c_y area(P_B) + b_z area(P_C).

In M_CA take z=b_z+zeta, 0<zeta<=a_z; 0<=x<=c_x; and 0<=y<=C_y(x)+A_y(zeta). Its volume is

  a_z area(P_C) + c_x area(P_A).

All three slabs lie in the central box by their fiber maxima. Their interiors are pairwise disjoint: the first has x>c_x,y<=a_y, the second y>a_y,z<=b_z, and the third z>b_z,x<=c_x. This is the cyclic high/low separation; shared boundaries have zero three-dimensional volume.

Adding their volumes gives exactly

  I area(P_A) + J area(P_B) + K area(P_C).                  (1)

## Positive orientation: opposite cyclic slabs

In M_AB choose y=c_y+eta, 0<eta<=a_y; 0<=x<=b_x; and 0<=z<=A_z(eta)+B_z(x). In M_BC choose z=a_z+zeta, 0<zeta<=b_z; 0<=y<=c_y; and 0<=x<=B_x(zeta)+C_x(y). In M_CA choose x=b_x+xi, 0<xi<=c_x; 0<=z<=a_z; and 0<=y<=C_y(xi)+A_y(z).

The same Minkowski fiber decomposition proves containment. Their volumes are respectively b_x area(P_A)+a_y area(P_B), c_y area(P_B)+b_z area(P_C), and a_z area(P_C)+c_x area(P_A). Their pairwise disjointness follows from the new cyclic inequalities: first y>c_y,x<=b_x; second z>a_z,y<=c_y; third x>b_x,z<=a_z. All remain in the central box. Thus (1) is valid in either orientation.

## Exterior tails and conclusion

A point of K_A can exceed the central bounds only in x, since its y<=a_y<=J and z<=a_z<=K. Similarly K_B can exceed only y and K_C only z. Consequently the portions of the three original bodies outside the central box are pairwise disjoint and disjoint from all the constructed slabs. Their total volume is retained in H.

Inside the central box, each K_A fiber parallel to x has length at most I; its projection is contained in P_A. Its truncated volume is therefore <=I area(P_A). Likewise the truncated K_B and K_C volumes are <=J area(P_B) and <=K area(P_C). Hence the sum of the three truncated volumes is paid by (1), and their exterior portions are included separately without overlap. This proves the theorem, including zero-axis lengths (empty slabs and zero-volume fibers simply contribute zero).

## Strict box compensation

For complete boxes K_A=[0,a_x]x[0,a_y]x[0,a_z] and analogously B,C, the mixed sets in negative orientation are exactly (I,a_y,K), (I,J,b_z), (c_x,J,K) anchored boxes. Their union has volume IJK-b_x c_y a_z. The sum of truncated original box volumes is at most

  I a_y a_z + b_x J b_z + c_x c_y K
    = IJK - b_x c_y a_z - c_x a_y b_z.

Adding the disjoint exterior tails therefore gives the stronger strict bound

  Vol H >= sum Vol K_i + c_x a_y b_z      (negative).

For positive orientation the mixed boxes limit, respectively, y by c_y, z by a_z, x by b_x, and their union misses only the corner of volume c_x a_y b_z. The same expansion yields

  Vol H >= sum Vol K_i + b_x c_y a_z      (positive).

If both full mixed box families are available along with the complete box (I,J,K), both monomial surpluses can be retained. This is a concrete way the plane body of an atomic positive cyclic motif can still dominate its three root product demands despite losing the full three-edge box at a nonzero median-score sum.

For arbitrary downsets we claim only the nonnegative compensation theorem above, not a uniform positive surplus. Further physical applications require the separately established strict mixed-pattern lifting, in particular nonzero median-sum sign for arbitrary sufficiently small thick clusters.
