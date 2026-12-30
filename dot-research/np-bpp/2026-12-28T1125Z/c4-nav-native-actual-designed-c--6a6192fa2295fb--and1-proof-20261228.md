# Characteristic-3 seam in designed distinct-shift cyclic three-sheet covers: nilpotent triangular rank formula and exact actual regressions

2026-12-28 C4–NAV, root/Dreamer fixed controls with correction. Separate regression theorem for NAV's designed three-sheet distinct-shift EXACT-excess-two cover over GF2 and reals. Characteristic3 is NOT semisimple for width3; its excess can be1 or3 even when actual real/GF2 excess exactly2. This does not invalidate NAV GF2/real theorem or new simultaneous GF2/GF3 5-power exact-repeat theorem (5 invertible in both characteristics). No new raw highgirth fixture or fresh stock search; only the two provided small actual incidence/shift controls plus explicitly provided corrected B.

## 1. Nilpotent Fourier replacement over GF3

Let actual square n×n base incidence A, connected proper cubic, and a cyclic three-sheet cover with each actual incidence channel q∈{0,1,2}, raw row r sheet t incident to material j sheet t+q mod3. The 3×3 shift operator P acts on a sheet vector by (P x)_t=x_{t+1}. Over GF3, P³=I and J=P−I satisfies J³=0 (binomial coefficients3 vanish), with J²≠0 (regular cyclic module). For example P e0=(0,0,1), J e0=(2,0,1), J² e0=(1,1,1). The three vectors v1=J²e0, v2=Je0, v3=e0 form a basis (independent), and in this basis J maps v1→0,v2→v1,v3→v2, standard superdiagonal nilpotent Jordan block. The same basis change is used on every material sheet and every row sheet, a verified invertible linear coordinate transformation. Actual raw incidence block on an edge q is P^q=(I+J)^q=I+qJ+binom(q,2)J².

Define exact base matrices over GF3:
 - A actual incidence0/1;
 - C_{rj}=q on the actual edge (0 outside support);
 - E_{rj}=binom(q,2), 1 if q=2 and0 otherwise (0 outside).
After sheet-basis change and grouping first/second/third basis-coordinate layers across all base rows/materials, the raw linear map has matrix

                        T = [ A  C  E
                              0  A  C
                              0  0  A ] .                                  (1)

Thus actual rank/nullity over GF3 equals this triangular block map. In particular not three independent blocks; order3 roots collapse in characteristic3. This formula holds for ANY assigned shifts, not only distinct-shift rows. If rows use distinct shifts0,1,2, then exactly C·1=0, E·1=1 over GF3, and native cubic A·1=0. These identities useful below. Scalar offsets of affine system are separate from homogeneous ranks.

Contrast: over GF2 or complex, odd width3 not divisible by characteristic and three-sheet actual cyclic shift diagonalizes by roots of unity. Distinct shifts in each row give primitive block row-sum1+ω+ω²=0, hence primitive rank≤n−1. If verified GF4 primitive matrix rank n−1, conjugate same, raw GF2 rank=base rank+2(n−1), binary nullity base+2. Primitive complex minor nonzero by cyclotomic reduction of its integer polynomial mod2; complex row sum0 bounds rank n−1, so same exact rank n−1, real nullity base+2. NAV designed distinct-shift theorem same scope and not contradicted by this note.

## 2. Exact two-stage seam obstruction rank formula

All linear algebra in this section GF3. Let K=ker A, d=dimK. Let π: F₃^n→F₃^n/im A be cokernel quotient (dimension d). Define first seam obstruction

       L:K→coker A,       L(z)=π(C z),      r=rank L.

A homogeneous T-word (x,y,z) from (1) satisfies
   Az=0,
   Ay=−Cz,
   Ax=−Cy−Ez.
Hence z∈ker L exactly to permit middle equation. For such z choose linear particular section y0(z) solving Ay0(z)=−Cz (any fixed linear right inverse of A on im A suffices, valid because πCz=0). All solutions y=y0(z)+k with k∈K. Third equation solvable iff

   π(Cy0(z)+Ez) + L(k) = 0.

Thus define second obstruction

       M:ker L → (coker A)/im L,
       M(z)=[π(C y0(z)+E z)],      s=rank M.

This is independent of section choice because alternative y0 differs by a K vector, whose C quotient lies in im L. It is linear. Need z∈ker M, dimension (d−r)−s. For each such z, equation for k has solutions forming affine coset of ker L (dimension d−r), and for each y so chosen, x solutions affine coset of ker A dimension d. Therefore exact full lifted nullity

               d_lift,3 = 3d−2r−s,
               excess over base d = 2(d−r)−s.                              (2)

Every count can equivalently use powers of3, and independent of arbitrary section. Bounds 0≤r≤d, 0≤s≤d−r (domain and/or codomain). Thus d≤d_lift,3≤3d; excess need not be a fixed even integer. All ranks computable by Gaussian on base matrices, no physical lift needed for formula (though direct actual raw matrices checked in controls).

For distinct-shift rows, C1=0 and A1=0 imply 1∈ker L nonzero, r≤d−1. E1=1, choose y0(1)=0 in the section, so M(1)=[π(1)]. If base mod3 affine Ax=1 consistent, π1=0, hence s≤d−r−1 and excess≥(d−r)+1≥2. If base affine inconsistent, M(1) may vanish or not depending π1∈im L; excess1 possible (see corrected B). More generally affine repeated RHS b in actual raw rows corresponds to (b,0,0) in chosen sheet basis because repeated constant vector is v1. Its consistency criterion is [π b]∈im M (third equation with target b after middle/last homogeneous conditions); proof same as above. In particular for distinct shifts b=1, M(1)=[π1], so lifted GF3 affine row system consistent even if base Ax=1 isn't. Indeed actual exact selection of sheet0 across all original materials always gives one selected incidence per raw row because three shifts distinct. This is an intended property of designed covers, NOT exact-rank-preserving lift. It shows why char3 affine target story can differ sharply.

## 3. Fixed actual controls and correction, direct matrix construction

Use precisely parent supplied actual controls. All row/material indices zero-based; voltage lists in row's listed material order. Raw material ID=3j+(t+q mod3), raw row ID=3r+t. No further tuning or highgirth stock selection. A and B bases are actual connected proper square cubic; all lifts below also actual proper, connected, each physical row distinct by direct verifier. Each shift row is a permutation of0,1,2. Exact sheet0 selected word (one material per base type) has weight n, every one of 3n actual rows count1, verified.

A, n=6:
 rows [[0,3,5],[0,2,4],[0,3,4],[1,3,5],[1,2,4],[1,2,5]]
 shifts [[1,0,2],[2,1,0],[0,1,2],[1,2,0],[1,2,0],[0,2,1]]

B-listed, n=9:
 rows [[0,2,3],[0,4,7],[3,6,8],[1,2,7],[2,4,5],[1,5,6],[4,5,8],[1,3,7],[0,6,8]]
 shifts [[2,1,0],[2,0,1],[1,2,0],[2,0,1],[1,2,0],[2,1,0],[2,0,1],[2,0,1],[1,2,0]]

IMPORTANT original B-listed does NOT have advertised lift rank24. Root's independent check discovered actual raw ranks22 in all tested fields, primitive GF4 rank7. Root's supplied corrected B differs ONLY ZERO-based row index1 from [2,0,1] to [0,2,1]. All other shifts exactly B-listed. This explicit correction, not an independently retuned optimizer. The initial advertised B result is not silently reused; both versions directly checked.

Executable sibling c4-actual-fixed-designed-cyclic3-GF3-nilpotent-triangular-seam-rank-regression-A-B-listed-corrected-replay-20261228.js reconstructs actual matrices, ordinary finite-field ranks GF2/GF3/mod101, exact rational rank via integer fraction-free elimination (nonzero pivot cross-products and gcd simplification), GF4 primitive rank using F₂[ω]/(ω²+ω+1), direct T triangular rank, K/L/M via GF3 Gaussian kernels/sections/quotients, native shape/connectedness and exact sheet0 word. Also exhaustive n≤9 base binary exact-word count. Observed:

  A: base ranks real/GF2/GF3/mod101 all4; base exact words3, mod3 affine consistent.
     raw ranks real/GF2/mod101 14, GF3 DIRECT13, GF3 TRIANGULAR13.
     GF4 primitive rank5. GF3 seam d=2, r=0, s=1, lifted nullity5, excess3.
     Semisimple real/GF2 lift18 rank14 ⇒ nullity4, base2, excess2.

  B-listed: base ranks real/GF2/mod101 8, GF3 7; base exact words0, mod3 affine inconsistent.
     raw ranks real/GF2/GF3/mod101 all22; GF3 TRIANGULAR22; GF4 primitive rank7.
     GF3 seam d=2,r=0,s=1, lifted nullity5, excess3.
     Thus semisimple real/GF2 lift27 rank22 ⇒ nullity5, base1, excess4 (NOT desired excess2).

  B-corrected (one provided row-shift correction): same base ranks/targets.
     raw ranks real/GF2/GF3/mod101 all24; GF3 TRIANGULAR24; GF4 primitive rank8.
     GF3 seam d=2,r=1,s=1, lifted nullity3, excess1.
     Semisimple real/GF2 lift27 rank24 ⇒ nullity3, base1, excess2.

All direct actual GF3 ranks agree with (1) and exact formula (2). Therefore actual designed distinct-shift examples A and corrected B both have desired semisimple field excess2, yet different char3 excess3 and1. Corrected B explicitly demonstrates exact target affine consistency changes across cover in GF3 (base mod3 inconsistent but lift exact sheet word), not ordinary exact-repeat. All claims on small fixed controls verified; no highgirth output or general phase acceptance claim.

## 4. Scope

NAV distinct-shift 3-cover exact-excess construction was explicitly scoped GF2/real semisimple, unaffected. The nilpotent triangular seam is a distinct mod3 phenomenon; cannot transfer binary/real exact excess2 or full affine replay to mod3 of width DIVISIBLE BY3 without actual seam checks. The new simultaneous q5 exact-repeat construction deliberately uses width power5 COPRIME to both2 and3, so neither this nilpotent issue nor these regression examples challenge it. On that construction all nontriv blocks invertible in both fields, exact full repeated kernel proved. This note is a precise characteristic-seam regression and algebraic rank theorem, NOT a universal mod3 low-rank comparator or fixedgap transfer. No arbitrary solver lower or NP inclusion.
