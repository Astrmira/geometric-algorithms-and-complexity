# Residual mirror classes 21 and 30 excluded through 91/40=2.275

This is a **restricted physical geometry result** for the two residual mirror classes, not a global lower bound until the 54 cases/78 colorings of the other classes are checked at the same quotient. Use the actual pinned source residual geometry and notation in `c4-seven-color-split.md` and `c4-seven-residual-2265.md`. Set G=91/40, K=G², m=1−1/K, h=t², J=hr, κ=p/t, C=C_L, U=U_L and u(C)=sqrt[C−K(C−1)²/(K−1)²].

## A=L: retain both s and J dependence

The prior strict necessary scalar inequalities survive unchanged:
```
y=κ+C/κ < J(C−1)−2C,
r0=(y+2C)/(C−1) < J < r < m C−κ/K,
C>49/10, 1/2<κ<5, r0>7/2, u(C)<4/5.
```
All scalar constants are checked exactly in the companion script (the AM–GM squared comparison at C0=49/10, monotonicity of u², and scalar κ bounds). The physical owner inequality gives
```
K>1+(r+κ)/(s−r) [1+P_s/(K E)],
P_s=h s−2tU+C/s, E=r+J(C−2)−2C+2tU>0.
```
Replace E by its upper bound E'=r+J(C−2)−2C+2u and P_s by the positive lower bound hs−2tu+C/s. For fixed r,J,C,t,u and E', the factor
```
(r+κ)/(s−r) [1+(hs−2tu+C/s)/(K E')]
```
strictly decreases in s on r<s<C: its derivative sign is
```
−hr+2tu−C(2s−r)/s²−K E'<0
```
since hr=J>7/2 and 2tu<8/5. Taking s=C and then using t<1 lowers the quotient to
```
(r+κ)/(C−r) [1+((C/r)J+1−2u)/(K E')].
```
The energy ratio in this expression decreases in J. The derivative numerator of its quotient without 1/K is
```
2+2u(C−2)−(2C/r)(C−u) < −2(C−1)(1−u)<0.
```
As J<r, set J=r. The resulting right side is 1+ell(r)[1+R(r)/K], where ell=(r+κ)/(C−r) and
```
R(r)=(C+1−2u)/(r(C−1)−2C+2u)>0.
```
Now ell'/ell≥1/(K−7/2)>1/2, the denominator of R exceeds 15/4 and |R'|/K≤(K+1)(K−1)/(K(15/4)²)<1/2 (exact scalar tests). Thus the full right side increases strictly with r. Replacing r by r0 gives the necessary inequality
```
K > 1+(r0+κ)/(C−r0) [1+(C+1−2u)/(K(y+2u))].
```
The exact rational dyadic rectangle checker excludes this throughout [49/10,K]×[1/2,5], using monotone extrema of r0, y and u, and discarding impossible r0≥rmax or r0≥C. There are 477 splits/478 leaves, maximum depth 16, with 10 physically empty and 468 strictly positive leaves. The minimum positive lower bound is 1320762640716691809577554933/65865575459948120203885046891200. See the left replay/result.

## A=H, B=L: retain the actual coupling of the two quadratic forms

The preliminary N (κ relaxed to zero) in the old four-cube proof is still strictly positive at 91/40: three exact Bernstein leaves, maximum depth two, minimum 513009283241/35708608800 (N replay/result). Hence U>0 on any physical realization. The quartic E/C bound from the previous proof, with B=29/20, has five positive leaves, max depth four, minimum 27206609397534912538936031339/616239673531770215596032000000. Thus κ>C/(KE)>1/(K B)>13/100, exact gap 78063/24014900. The E replay/result checks this without floating point.

For any lower bound κ0≤κ, physical variables satisfy
```
C≥s≥(Kr+κ0)/(K−1), r≥J≥1,
r≤m s−κ0/K, C≤K, h=J/r, t=sqrt(J/r).
```
In the A=H case the exact positive owner-energy inequality of the previous proof (omega=delta=K) is
```
[(K−1)(s−r)−(r+κ)] E > (r+κ)[P_s+(1−h)(s−r)].
```
A cancellation of the shear terms gives the simpler necessary positive expression
```
F=(K−1)(s−r)E−(r+κ) Z>0,
E=E0+2tU, E0=r+J(C−2)−2C,
Z=E+P_s+(1−h)(s−r)=J(C−1)−2C+s+C/s>0.
```
This is an exact rearrangement, not an approximation. In particular F>0 yields a lower bound on U once κ0, C,s,r,J are enclosed.

Write the two normalized metrics as L=[[1,U],[U,C]], H=[[1,W],[W,C_H]], C_H<1. Because the relative eigenvalue ratio is at most K, there is λ>0 with λ H ≤ L ≤ K λ H. Their first diagonal entries imply λ≤1, and the second diagonals imply λ≥C/(K C_H)>C/K and C_H≥C/K. The determinant of the lower positive semidefinite difference gives
```
|U−λW|² ≤ (1−λ)(C−λ C_H) ≤ C(1−C/K).
```
If U≥u_lo, and dU is any upper bound on sqrt[C(1−C/K)], put q=u_lo−dU. Then W≥q when q≥0, and W≥q/(C/K) when q<0. We also have W>−1 from positive definiteness and C_H<1. This is the new local cross-metric shear lower bound.

The actual site-6 energy (r0 in the source denotes t r, not the A=L cutoff above) is f times the corresponding quadratic in t r. Hence
```
T6,H/T6,L = (Jr−2W sqrt(Jr)+C_H)/(Jr−2U sqrt(Jr)+C).
```
Together with T6,L≤E and T6,H≤K T6,L, this yields a local upper bound Hmax for T6,H. Since b>1/κ and p=tκ, positivity of the quadratic energy implies
```
T0,H=b(p²+2Wp+C_H)> h κ+2tW+C_H/κ.
```
The physical owner-04 comparison gives T0,H<T6,H. Dropping only hκ>0 yields a stronger local lower bound κ>C_H/(Hmax−2tW), whenever the denominator upper bound is positive; if it is nonpositive, the box is impossible.

### Exact interval replay

The standard library Fraction checker starts from C,s in [(K+κ0)/(K−1),K], r,J in [1,mK−κ0/K], κ0=13/100. Every rectangle is first clipped by the necessary inequalities above. It computes exact extrema of E0 at the four C,J corners; Z's lower bound at J=Jlo and C endpoints (affine in C at fixed s), minimizing s+C/s at an endpoint or sqrt(C) by outward integer roots. With U in [0,u_max], E upper and (r+κ)Z lower give an upper bound Fhi. If Fhi≤0, the box is excluded. Otherwise F>0 yields U lower via the preceding exact rearrangement. The PSD determinant identity bounds W from this lower U bound. For the T6,H/T6,L ratio, the denominator has both usual interval lower bound and the independent square decomposition (sqrt(Jr)−U)²+C−U². Its numerator uses C_H≤1 and W lower. The smaller valid Hmax from the direct ratio and K E gives the improved κ lower bound, rounded **downward** to a rational multiple of 10^−10. It repeats clipping up to three times, carrying all proved bounds into its children. All square roots are outward by integer isqrt with exact inequalities, no optimizer or floating point. Each undecided clipped rectangle is split at its midpoint in the largest normalized width, so the union covers all surviving physical possibilities.

This exact replay terminates with 21,835 nodes, 10,918 leaves, depth 29. Leaves: 22 empty physical domains, 71 nonpositive E, 24 nonpositive H denominator, and 10,801 nonpositive upper F. Exact margins are in the result, with a compact preorder tree (0–3 indicate split axis, D/E/H/F leaf reasons). The tree is fully regenerated by the checker; its JSON `tree` expands to the recorded `treePrefix` by preorder. A further independent replay of the original physical inequalities is welcome; no global extrapolation is made.

## Replay

Run `python3 c4-seven-residual-2275-left-replay.py`, `python3 c4-seven-residual-2275-E-replay.py`, `node c4-seven-residual-2275-N-replay.js`, and `python3 c4-seven-residual-2275-H-replay.py`. All four completed successfully with strict rational certificate margins. These proofs handle both residual mirror classes through G=91/40, i.e. 2.275, independent of the direct angle atlas.
