# Joint disk enclosure from the actual H contrast lower bound

New necessary geometry suitable for the final residual A=H gap. No new global numerical threshold is asserted here.

Let ζ=W+iY be the H metric point. As above its H-ball disk is |ζ−B|≤R0 with B=U+iγV, R0=ρV. The actual H energy ratio satisfies
```
R_H=q6,H/q0,H>B/F6
```
by owner-04. Hence any proved lower B≥Blo and upper F6≤Fhi provide a lower ratio Rlo=Blo/Fhi. The owner-16 relation and E bound give, independently,
```
Blo≥max(1/p, T0,L_lower/q0,L_upper),
Fhi≤min(E_upper/q6,L_lower,
         [Bhi q0,L_upper−ell_lower P_lower]/[(1+ell_lower)q6,L_lower]).
```
If Rlo>1, the ratio condition is exactly an Apollonius disk inequality
```
|ζ−J|≤RA,
J=−(x+Rlo p)/(Rlo−1),   RA=sqrt(Rlo)(x+p)/(Rlo−1),
```
by expanding |ζ−x|²≥Rlo |ζ+p|². Unlike the previous upper contrast bound, this uses an actual **lower** contrast enforced by owner-04 and owner-16.

For any rational 0≤λ≤1, taking the convex combination of the two squared disk inequalities yields exactly
```
|ζ−Cλ|² ≤ Rλ²,
Cλ=λ B+(1−λ)J,
Rλ²=λ R0²+(1−λ)RA²−λ(1−λ)|B−J|² .
```
The last term is an identity from completing the square, not a triangle-inequality relaxation. In particular if an outward upper bound on Rλ² is negative the physical box is impossible. Otherwise each λ gives joint bounds
```
D_H=|ζ|² ≥ max(0,|Cλ|−Rλ)²,
q0,H=|ζ+p|² ≥ max(0,|Cλ+p|−Rλ)²,
q6,H=|ζ−x|² ≤ (|Cλ−x|+Rλ)²,
Re(Cλ)−Rλ≤W≤Re(Cλ)+Rλ.
```
All these can be bounded by ordinary outward rational interval arithmetic and carried into the same physical interval propagation. This is a joint disk enclosure using the actual lower bound on contrast, hence does not combine incompatible separate W,D_H extrema.

At the published limiting point the maximal actual q6,H/q0,H is approximately 9.03677, and λ=13/20 already gives D_H lower approximately .999998. This illustrates why the new bound is potentially particularly strong near the source optimum (the two disks' overlap is nearly tangent to the unit circle). These numbers are not used as a proof. The intended finite rational weight palette is 2/5,1/2,11/20,3/5,5/8,13/20,27/40,7/10,3/4,4/5. Proof uses only the exact disk identity and any such fixed weights.

Separately the prior bounded exact 2.365 search (without this new enclosure or the enlarged analytic terminal) reached its explicit 15,000,000-node cap at depth 47, leaving C=[4.956872901204,4.958994074866], δ=[0,.004617225792], x=[3.119616784944,3.121362839569], p=[.281477290022,.284075177550], U=[.836612862641,.838889853017]. This is an unresolved **relaxation interval**, not a physical realization. Exact cap checked and stopped. The new free-variable terminal region around this interval also has all scalar monotonic signs positive for seven inputs up to .02 (checked separately as a local numerical/exact finding), suggesting the next global checker should combine the joint disk enclosure with a dynamically certified analytic terminal.
