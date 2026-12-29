# C5: every non-round ellipsoid admits a ten-site violation of the spherical local bound

Scope: finite Euclidean ball traces; the unrestricted H(16,3) gap is not closed. This strengthens the failure of perturbation stability in the companion inward-pole note. It works on every non-round ellipsoid, including axes arbitrarily close to one another, with ten distinct angular directions in the limiting spherical sample.

## 1. Universal ellipsoid counterexample

Let \(K=1000\) and write
\[
P=((130,-363),(-582,640),(-784,785),(-636,-138),(549,583),
(-182,845),(-174,678),(-185,1462),(6531,-1351),(674,-856)).
\]
Define the ten unit directions \(u_i=(2Kx_i,2Ky_i,x_i^2+y_i^2-K^2)/(x_i^2+y_i^2+K^2)\).

**Theorem.** On every non-spherical ellipsoid in three-dimensional Euclidean space, there is a set of exactly ten distinct sites with \(\tau_3=6\). The same rational angular reference stock \(U=\{u_i\}\) suffices for all three semiaxis lengths, by choosing between two permutations of the first and third axes. At equal axes this reference stock has exactly \(\tau_3=5\) (in either orientation). Thus the v5 ten-site sphere/plane test has no extension even to arbitrary nonzero axis distortion, no matter how small.

After a Euclidean rigid motion let the ellipsoid have positive semiaxis lengths \(a\le b\le c\), \(a<c\). Set \(D=c^2-a^2>0\) and \(\theta=(c^2-b^2)/D\in[0,1]\).

If \(\theta\le1/2\) choose \(p_i=(cu_{ix},bu_{iy},au_{iz})\). Then \((c^2-\|p_i\|^2)/D=u_{iz}^2+\theta u_{iy}^2\).
If \(\theta\ge1/2\) choose \(p_i=(au_{ix},bu_{iy},cu_{iz})\). Then \((a^2-\|p_i\|^2)/D=-u_{iz}^2-(1-\theta)u_{iy}^2\).
Consequently in either case a ball score, after division by \(D\), is an arbitrary affine function on the unit directions plus the weighted profile
\[
s\,(u_z^2+\eta\,u_y^2/2),\qquad s\in\{-1,1\},\quad 0\le\eta\le1.
\]
The affine term is arbitrary because all three axes are positive. More explicitly, if the desired score is \(h(u)+v\cdot u+w\), the physical score is \(v'\cdot p+w'-\|p\|^2\) where \(v'_j=Dv_j/\text{axis}_j\), \(w'=D w+c^2\) for the first orientation or \(D w+a^2\) for the second. Strict nonempty positive support ensures the squared radius \(w'+\|v'\|^2/4\) is positive. Conversely every physical ball score has that form.

The exact certificate supplies for each sign a family of common triples: 48 for \(s=1\) and 47 for \(s=-1\). Each family covers every one of the \(\binom{10}{5}=252\) five-sets. Every such triple \(T\) has strict fixed affine witnesses for the two profiles
\[
h_0=s\,u_z^2,\qquad h'_1=s(2u_z^2+u_y^2).
\]
Divide the second witness's entire score by two, so its profile is \(h_1=h'_1/2\). Interpolating the first and normalized second scores by weights \(1-\eta,\eta\) preserves all ten strict signs of the same target triple at every \(0\le\eta\le1\). Its profile becomes exactly \(s(u_z^2+\eta u_y^2/2)\). Therefore the certified triples are strict ball traces for every ellipsoid in the corresponding half of its aspect-ratio range, not only the endpoint ellipsoids. All five-sets contain a triple, so \(\tau_3\ge6\).

For the opposite bound use \(F_+=\{0,1,2,4\}\) in the first orientation and \(F_-=\{0,1,4,7\}\) in the second (zero-based labels). Each of the four triangles \(T\subset F_s\) has a common signed affine dependence with positive weights only on \(T\), negative weights only off \(T\), and both signs present. To state its exact integer form put
\[
v_i=(2Kx_i,2Ky_i,x_i^2+y_i^2-K^2,x_i^2+y_i^2+K^2),\qquad d_i=v_{i,4}.
\]
The certificate weights \(W_i\) satisfy \(\sum_i W_i d_i v_i=0\), so the actual affine weights on \((u_i,1)\) are \(W_i d_i^2\). Moreover both residues
\[
 \sum_i W_i s v_{i,3}^2,\qquad
 \sum_i W_i s(2v_{i,3}^2+v_{i,2}^2)
\]
are strictly negative. Dividing the second by two and interpolating, the weighted residue remains strictly negative for the entire interval. A score strictly positive on \(T\) and strictly negative off \(T\) would instead have strictly positive sum against the signed affine weights. This contradiction forbids each such exact triple. Shrinking a missed ball to an exact triple (using tie-breaking) then proves \(F_s\) is safe and \(\tau_3\le6\).

At equal axes the same angular sample has 34 certified affine-cap triples covering every one of its 210 six-sets. These caps are ball traces on the sphere, so \(\tau_3\ge5\). The v5 cospherical ten-site theorem gives \(\tau_3\le5\). The spherical result is invariant under swapping the axes. Thus both orientations have the limiting value 5 but all non-round axis ratios, with the corresponding orientation, have value 6. All physical points remain distinct since the positive diagonal maps are invertible. The result does not claim that 6 is the worst-case ten-point ellipsoid number.

## 2. Broader first-order weighted cap description

For finite unit directions \(u_i\in S^2\) and arbitrary fixed radial coefficients \(h_i\in\mathbb R\), set \(p_i(\delta)=(1-\delta h_i)u_i\). Assume all four direction points are affinely independent and all five augmented points \((u_i,h_i)\in\mathbb R^4\) affinely independent. For sufficiently small \(\delta>0\), the exact ball trace catalogue of these points is exactly the strict sign catalogue of
\[
2h_i+v\cdot u_i+w,\qquad v\in\mathbb R^3,\ w\in\mathbb R .
\]
The hypotheses are genuinely finite general-position conditions; without them higher-order terms may matter.

Proof. Normalize the physical score by \(\delta>0\):
\[
\frac{1-\|p_i(\delta)\|^2}{\delta}+v\cdot p_i(\delta)+w
=2h_i-\delta h_i^2+v\cdot (1-\delta h_i)u_i+w .
\]
Every score on the right is a physical score up to its positive scale; any nonempty witness yields positive radius, and empty/full traces pose no restriction. For a fixed target sign pattern, the weak feasibility set in the four affine parameters is a polyhedron. A strict solution gives it interior. It contains no affine line since the four augmented direction columns span the parameter space, and this persists for small \(\delta\). A nonempty pointed polyhedron has a vertex. At a vertex four independent contact equations suffice; the general-position hypotheses exclude any extra contact at \(\delta=0\), and the finitely many nonzero off-contact signs persist for small \(\delta\). Conversely, any four-contact solution can be strictly perturbed to give any prescribed signs on its four contacts while retaining the off-contact signs, by invertibility of the corresponding affine interpolation matrix. The entire strict trace catalogue is therefore read off from these finitely many contact quadruples and is constant for small positive \(\delta\). At zero the weighted system has the identical catalogue. This is a finite tangent-ball catalogue, not a claim of unweighted spherical stability.

## Replay

Run `node construct.js > regenerated.json` and then `node audit.js certificate.json`. The generator uses exact Cramer interpolation at all 210 four-contacts, rational affine tie-breaking and the 34 strict cap witnesses at the sphere. Its intermediate endpoint banks have 49/50 triples for \(+\) and 53/49 for \(-\); only their 48/47 common triples are needed. The auditor uses the certificate scores directly and never assumes completeness of the contact generator. It independently checks 960+940 endpoint strict signs, all 252 five-sets in each branch, all 48 affine/residue equalities and inequalities, and 3,800 exact physical-ball power signs at eight rational ellipsoids, including an aspect-ratio difference of order \(10^{-80}\), both orientations on the transition ratio, and extreme ratios 1000:1. At the sphere it checks 340 strict power signs and all 210 six-sets. The continuum of ellipsoid parameters is certified by interpolation and exact coordinate transformation, not inferred from sampled aspect ratios. The compact certificate can be regenerated without external libraries.
