# Four FIXED coaxial circles attain the sharp threshold-three leading coefficient 7/11

The preceding four-parallel-line sharp-leading result used coaxial circles whose meridian offset could grow with each finite stock. Here one can instead choose a single fixed collection of four coaxial circles and realize the full sharp sequence of lower stocks on them:
\[
\boxed{H_{\mathrm{coax4}}(N,3)=\tfrac7{11}N+O(1)\quad\text{even with one fixed four-circle support}.}
\]
The upper for all four coaxial circles is the uniform cyclic-toggle theorem safe >=ceil((4/11)(N−4)). The lower below uses actual positive-radius Euclidean balls, not arbitrary four independent intercepts. It is a restricted-support leading coefficient, not the unrestricted C5 asymptotic.

## 1. Concyclic transverse parallel-line extremal stock

Start with the prior actual twenty-two-site four-parallel-line extremal construction, but make its four transverse locations exactly concyclic. For a cross-section consisting of positive and negative x-axis offsets x_+,x_- and positive and negative y-axis offsets y_+,y_-, exact concyclicity is x_+ x_-=y_+ y_-. Replace the old negative y offset by x_+x_-/y_+ and multiply all coordinates by the common denominator 64895661. The literal integer transverse points become
\[
(396395676520200000,0),\quad(-252560933479800000,0),\quad
(0,336915745330153680),\quad(0,-297148659500000000).
\]
The axial coordinates are the previous sharp 22-stock axial coordinates multiplied by that same integer; all literal values are in input.json. Its positive/negative diagonal affine relation is
\[
\mu=(154228240669874505739,\ 242062012348971544261,\ -185717912187500000000,\ -210572340831346050000).
\]
One checks Σmu_i=0, Σmu_i q_i=0 and Σmu_i||q_i||²=0 exactly (the last is K=0). For any monic physical ball on these parallel lines, its four line cutoffs h_i in the score t²−2 v t−h_i have Σmu_i h_i=0. The preceding exact strict linear interval method and independent ordinary physical contact enumeration on the resulting integer stock establish the same catalogue size 153 and exactly 1,512 safe eight-sets, zero safe nine-sets. Thus actual tau_3=14 also holds for this concyclic-cross-section modification (rather than assuming a nearby algebraic adjustment preserves the catalogue).

For each of these 153 true triples let C=(v,c_perp) and R² be a fixed rational strict witness. Define
\[
r_i^2=R^2-\|q_i-c_\perp\|^2,
\]
where the superscript denotes a scalar that may be negative on an unoccupied line. The strict trace condition is then (t-v)²<r_i² on included labels, reversed on all exclusions. By K=0 and the affine relation we have Σmu_i r_i²=0 exactly. Translating a witness and the site block along the common axial direction leaves this cutoff vector unchanged.

## 2. Pick FIXED meridian circles and adjust cutoffs once

Write q_i=(y_i,z_i). Choose a sufficiently large positive constant R_0, once for the collection of all 153 witnesses, and take coaxial circle meridian points
\[
(R_i,z_i)=(R_0+y_i,z_i).
\]
They are positive-radius circles since R_0 is large, with fixed y/z displacements independent of all later block counts. These meridian points are concyclic because the transverse q_i were exactly concyclic; their circumcenter has positive radial coordinate rho_0=R_0+bar y>0 for large R_0.

Put lambda_i=mu_i R_i. We have Σlambda_i=0. The four cosine cutoff equations for a physical sphere of horizontal-center magnitude rho>0, center z-coordinate c_z and monic offset b are
\[
2R_i h_i=(R_i^2+z_i^2)X-2z_iY+Z,\quad X=1/\rho,\quad Y=c_z/\rho,\quad Z=b/\rho .
\]
Their row matrix after division by 2R_i has rank three: on the common meridian circle, R_i²+z_i² is an affine linear expression in R_i,z_i with coefficient 2rho_0 on R_i, and three meridian points are noncollinear. The unique homogeneous relation among the rows is lambda, since Σmu_i R_i=Σmu_i z_i=Σmu_i=0 and Σmu_i(R_i²+z_i²)=0. The vector h=(1,1,1,1) is feasible with X=1/rho_0>0 (the common meridian circle itself). Thus every h near one satisfying Σlambda_i h_i=0 has a unique solution with X>0.

For each fixed parallel witness, change only one cutoff r_i² (say i=0) by
\[
\widetilde r_0^2=r_0^2-\frac{\sum_i\lambda_i r_i^2}{\lambda_0},
\quad \widetilde r_i^2=r_i^2\ (i>0).
\]
Then Σlambda_i \widetilde r_i²=0. Because lambda_i/R_0 -> mu_i and Σmu_i r_i²=0, the correction tends to zero with large R_0. All finite strict base-site cutoff inequalities persist for sufficiently large R_0, uniformly across the 153 finite witnesses. Fix such an R_0 permanently. These adjusted real cutoffs remain rational if R_0 is rational.

Now place arbitrarily many translated copies of the same parallel axial block along the t-axis, with a fixed translation spacing L large enough that every adjusted cutoff witness strictly excludes all other blocks. This is possible because the finitely many axial center values and adjusted squared distance cutoff magnitudes are bounded. Translate v by the corresponding block shift and reuse the SAME adjusted r² vector. Additional sites can be placed far past the final block without disturbing any witness.

## 3. True circle realization with fixed geometry and rational small-angle map

For any finite collection of these parallel labels and local translated witnesses, choose a sufficiently small common eta>0 and set each circle label angle theta=2 arctan(eta t/2). For each witness use azimuth phi=2 arctan(eta v/2). Their exact cosine difference is
\[
\cos(\theta-\phi)=1-
\frac{\eta²(t-v)²}{2(1+\eta² t²/4)(1+\eta² v²/4)} .
\]
(Nothing approximate is needed to evaluate this identity at rational eta,t,v: both angular unit vectors are rational stereographic parametrizations.)

Prescribe desired cosine cutoffs
\[
h_i=1-\tfrac{\eta²}2\widetilde r_i² .
\]
The exact row relation Σlambda_i h_i=0 holds by Σlambda_i=0 and the adjusted relation. For sufficiently small eta, the sign of cos(theta−phi)−h_i agrees with the strict sign of \(\widetilde r_i²-(t-v)^2\) on every finite site of the whole stock, including outside blocks, because the displayed denominator tends to one. Negative cutoffs simply give h_i>1 and exclude all corresponding labels. The solved row parameters converge to the base tangent solution with X=1/rho_0>0. The genuine physical sphere center is c=(rho cos phi,rho sin phi,Y/X), rho=1/X, monic offset b=Z/X, and positive squared radius R²=||c||²−b since it includes a site strictly. Thus all the specified true local triples are realized on exactly the fixed four coaxial circles, with all other labels strictly excluded.

One can choose rational eta arbitrarily small for each finite N, and all spatial circle points, physical centers and squared radii are rational. The circle shapes and fixed R_0 do not depend on N; only their site angular spacings shrink.

Every local 22-site block retains all 153 original true triples, hence any safe subset of the union retains at most eight labels per block. Thus its hitting size is at least 14 floor(N/22), with at most 21 added far axial positions preserving all witnesses before angular mapping. This proves the sharp fixed-support leading coefficient stated above.

## 4. Exact controls

The standalone replay includes the full integer concyclic-cross-section stock, all strict interval tests, independent sphere contact enumeration, witnessed actual parallel triple catalogue and exhaustive eight/nine-set check. It also implements the cutoff adjustment, literal rational stereographic coordinate construction, exact inverse of the three-dimensional cosine-cutoff row system, and direct Euclidean circle powers for one and two blocks on the same fixed meridian circles. No floating arithmetic is used in these controls; all proof inequalities in the finite replay are exact rational. The reported result and companion rational parallel witnesses give the full verification, and the code reconstructs every circle witness deterministically.

Exact replay completed successfully. The integer 22-stock has 1,540 tested candidate triples, 153 strict rational balls, 3,366 direct parallel power signs, 5,370 affine-independent and 1,945 dependent quadruples, 21,480 exact contact zeros and 96,660 strict off-contact powers. The independent contact catalogue equals the interval catalogue; exhaustive checks cover 319,770 eight-sets and 497,420 nine-sets, with 1,512 safe eight-sets and zero safe nine-sets. Adaptive exact strict-margin bounds selected the fixed offset R_0=10^22, translated copy spacing L=10^24, and rational eta=10^-28 for the one/two-block controls. The fixed circle radii and heights are literal integers in results.json. One block has 153 physical balls and 3,366 comparisons each for adjusted cutoffs, unit-circle signs and scaled physical powers; two blocks on the identical fixed circles have 306 balls and 13,464 comparisons of each kind. All checks pass. The three companion witness files have 51 original parallel witnesses each; replay reconstructs the circle witnesses, checks the fourth cutoff equation, positive X and positive radius² for every witness. The radius remains Euclidean; only multiplication of power by positive X is used in the direct circle-power check.
