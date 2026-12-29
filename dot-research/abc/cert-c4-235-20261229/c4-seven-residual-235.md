# Residual A=H exclusion through 47/20=2.35 via exact Apollonius contrast

The sign-independent five-variable physical compression in `c4-seven-residual-234.md` remains unchanged. The A=L coloring is separately excluded through 19/8. This extension improves the actual H ray contrast bound by optimizing on the intersection of the H hyperbolic-ball disk and the unit disk, rather than treating shear and second diagonal extrema as separately attainable. It then propagates the resulting constraints in the compressed gap variable. The independent C++ exact-integer implementation has completed at G=47/20.

## 1. Two disk extrema constrained to their intersection boundaries

In the upper-half-plane parameterization of the actual H shape write ζ=W+iY. For given L=(U,V), H belongs to the intersection of
```
|ζ-B|≤R0,  B=U+iγV, R0=ρV,
|ζ|≤1,
γ=(G+1/G)/2, ρ=(G−1/G)/2.
```
The H-ball disk does not contain either unit-circle point ±1, since the squared distance minus R0² is C+1∓2U>0 by positive definiteness. It also does not contain the real pole −p because γV>ρV.

The two exact H ray energies have ratio
```
q6,H/q0,H = |(ζ−x)/(ζ+p)|².
```
Let F(ζ)=(ζ−x)/(ζ+p), a Möbius map without poles in the H-ball disk. Completing the square after substitution ζ=(x+pF)/(1−F) transforms that disk to a disk with center c and radius r:
```
q0,L=(U+p)²+V²,
c=[(B−x) conjugate(B+p)−R0²]/q0,L
  = [C+U(p−x)−px+iγV(x+p)]/q0,L,
r=ρV(x+p)/q0,L.
```
The unique largest-modulus point in that image disk is F*=c(1+r/|c|), since Im(c)>0. Its preimage ζ* is outside the unit disk exactly when
```
x²−1+2(xp+1) Re(F*)+(p²−1)|F*|²>0.
```
The checker tests this inequality by an outward interval lower bound. If strictly positive on a box, the unconstrained disk maximizer is infeasible for H. Any maximum over the disk intersection must be on at least one boundary, since F is conformal with nonzero derivative on the disk and x>1 keeps its zero outside the open unit disk. If only the H-ball circle boundary is active, a local maximum of |F| along that circle would equal the unique F* (the image is a circle). If only the unit circle is active, the ratio there is
```
(x²−2Wx+1)/(p²+2Wp+1),
```
strictly decreasing with W because x,p>0. Its only local maximum is the leftmost point W=−1, excluded by the disk. Hence the actual joint maximum occurs on **both** boundaries, so D_H=1 for the maximizing point. The existing lower W bound then gives a new joint ratio cap using D_H=1 in numerator and denominator simultaneously. This conditional branch is exact; if its strict test does not hold, the checker retains the previous universal contrast bounds.

Analogously the nearest point of the H-ball disk to the pole −p is
```
ζ_near=−p+η(B+p),  η=1−R0/sqrt(q0,L+R0²)>0.
```
If the outward lower bound on its Y coordinate ηγV exceeds 1, it too is outside the unit disk. A minimum of |ζ+p|² on the intersection must then be at both boundaries: the only minimum on the unit circle is W=−1, outside the other disk, and the disk-alone minimum has just been excluded. Consequently in this case q0,H ≥1+p²+2p W_lower. Combine it with the general joint lower q0,H bound from the prior proof. Both boundary-extremum arguments remain valid for signed U.

For orientation, at the published limiting point the disk-alone maximizing ray ratio is about 9.947, but its preimage has squared radius about 1.206>1. The constrained maximum is near 9.037. These decimals are illustrative, not part of the proof. The exact rational interval code performs its own strict predicate on each box.

## 2. Propagation in the gap variable

The compressed necessary positive comparison with M≤M0 and E≤Ehi gives
```
a(z−x)>(p+x) Zlo,  a=(M0−1) Ehi>0.
```
Here Zlo≤E+P and Zlo≥0. Along with z=C−δ and ell<M0−1 this gives the additional sound clips
```
δ < C_hi−x_lo−(x_lo+p_lo) Zlo/a,
δ < C_hi−x_lo−(x_lo+p_lo)/(M0−1),
x < (a z_hi−p_lo Zlo)/(a+Zlo).
```
When a direct joint q6,H/q0,H upper bound RH is available, the H owner relation also gives B<F6 RH≤Ehi RH/q6,L_lower; in every case p>1/Bhi since B>1/p.

Finally the 02/15 relation yields a lower Lc as in the prior theorem. On boxes where 2z≥C+1 (tested for the full box), the exact normalized owner-14 bound Lc P≤(1−1/z)δ gives
```
δ ≥ Lc_lower P_lower/(1−1/z_hi).
```
This propagates an actual lower gap from the crossing, instead of merely comparing independent upper/lower c endpoints once. The mathematical geometry and all signed-U interval bounds otherwise remain unchanged.

## 3. Exact verification at 47/20

Two checker implementations use the same exact 10^−12 rational grid, with floor/ceil for every interval operation and integer square roots. The independent C++ program uses signed __int128 for exact products and explicitly checked integer addition/subtraction/multiplication; any overflow, division by zero, negative square root, or unresolved subdivision throws and exits nonzero. Its integer floor and ceiling explicitly adjust signed C++ truncating division. The square root uses binary integer search, testing m≤n/m to avoid overflow. No floating arithmetic, external dependencies, or optimizer is present. It deterministically regenerates the split tree.

Compile and replay:
```
g++ -O3 -std=c++20 c4-seven-residual-235-H5-replay.cpp -o check
./check 47 20
```
The C++ execution completed exit 0 with exactly **434,173 nodes, 217,087 leaves, depth 40**. Leaf counts: E 2, F 1,044, H 3,332, M 134,608, U 178, X 77,923. The result's full preorder is archived in nine base64-zlib pieces, with per-piece uncompressed length and SHA256 in `c4-seven-residual-235-H5-result.json`. The matching Python checker `c4-seven-residual-235-H5-replay.py` uses arbitrary-size integers and isqrt, and can independently regenerate the tree (slower); its separate full replay is pending when this note is first frozen.

The direct 54-case/78-coloring angle candidate at this ratio is `c4-seven-wave-235-manifest.json` with 581 leaves, 190 splits, 17,174 exact integer weights. The same original physical wave-ratio checker must verify it. Together with A=L through 19/8 and the new exact residual A=H checker, G=2.35 is a **complete candidate** global seven-site lower bound, subject to independent root replay. The remaining gap to the published upper construction is below 0.01550084 (about 0.66% of that upper value).
