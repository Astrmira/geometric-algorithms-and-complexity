# Coaxial circles: a uniform cyclic-toggle upper bound and true sharp 4/7 leading coefficient for three fixed circles

For N distinct sites distributed over at most k coaxial circles in R³, arbitrary radii and heights on their common axis, ordinary strong ball hitting at threshold r>=2 has safe omission at least
\[
\boxed{\left\lceil p(N-k_{\rm nontriv})\right\rceil,\quad
p={\sum_{j=0}^{r-2}\binom{k-1}{j}\over\sum_{j=0}^{r-1}\binom{k}{j}},}
\]
where k_nontriv counts circles with at least two sites. In particular at most four coaxial circles with N=16,r=3 always have a safe five, giving a short analytic replacement for the earlier finite coaxial-order exclusion at that scale. At most three coaxial circles have H(N,3)<= (4/7)N+O(1). In this three-circle subfamily the first term is actually sharp, even on one fixed triple of circles:
\[
\boxed{H_{\mathrm{coax3}}(N,3)=\tfrac47 N+O(1).}
\]
This is not the unrestricted C5 asymptotic coefficient or H16.

## 1. Geometry of a common angular parameter

Normalize the common axis to the z-axis. A site of circle i is (R_i cos theta,R_i sin theta,z_i) with R_i>0. A ball center c has horizontal component of length rho and angle phi. Its monic score on circle i is
\[
R_i^2+z_i^2-2c_z z_i+b-2 R_i\rho\cos(\theta-\phi),
\quad b=\|c\|^2-R_{ball}^2.
\]
With rho>0, ball intersection along the circle is a connected circular arc, possibly full or empty. If exactly one finite site of a circle is included strictly, it must maximize cos(theta−phi), i.e. be the angularly nearest site label. Its allowable phi belongs to its angular Voronoi arc, formed by midpoints of the two gaps to its circular neighbors. Those arcs partition the angular circle except endpoints; at a tie a strict singleton is impossible. If rho=0, each circle is all-or-none. Closed finite traces may be strictified by small radius enlargement.

Consequently a safe selection can be constructed by forbidding any cyclically adjacent selected pair on a nontrivial circle, and limiting to r−1 selected active Voronoi labels along the common angular parameter. A trace contained in the selection can contain at most one label per nontrivial circle: any connected arc containing two selected labels must contain a different nonselected label between them. A full circle also contains nonselected labels. Singleton circles are permanently active; any rho=0 trace fully contained in the selection thus involves only selected singleton circles, also bounded by capacity.

## 2. Cyclic uniform toggle and wrap correction

As in the analytic concurrent-ray uniform-toggle theorem, uniformly initialize a mask M of active chosen circles with |M|<=r−1. Choose a starting angle phi_0 that is not any Voronoi breakpoint and sweep one entire angular period. At a breakpoint of nontrivial circle i, toggle its bit: remove if present, add if absent and capacity permits, else keep absent. This is an involution/permutation on allowed masks, preserving uniformity after every event. Select each label according to its active mask bit when it is FIRST visited during the sweep, so each label is initially chosen with probability p, the fraction of masks containing a given circle.

At the last transition of each nontrivial circle its first visited label returns. If that first label was initially selected but the circle's bit after its return is absent, delete that first label from the final selection. Otherwise keep the initial decision. This fixes both potential seam issues: actual selected active labels over the whole period are a subset of the evolving allowed masks (if initially chosen and now absent, the deletion handles it; if initially absent and now present, actual selection is only smaller). The final adjacency of the last label before returning to first is valid, because if the first label is kept and its returned bit is present, the toggle requires its predecessor bit was absent. If the first was deleted or unchosen there is no wrap adjacency issue. Singleton circles have no transitions and no correction. Ties may be processed arbitrarily as a refinement; a strictly singleton transitioning site cannot occur at its tie.

There is at most one deletion per nontrivial circle, and its probability is at most that circle's initial marginal p. Thus expected final safe size >=p(N−k_nontriv), yielding the ceiling bound. This is also deterministic by trying all finitely many initial masks. For r=3 p=k/(1+k(k+1)/2), giving ceil((4/11)(16−4))=5 for four coaxial circles, and the three-circle leading omission bound (3/7)N−O(1).

## 3. Transfer the entire finite positive-ball trace subcatalogue from three independent rays to three FIXED coaxial circles

Use the three fixed meridian points (R,z)=(8,0),(5,3),(5,-3). They lie on a meridian circle centered at (rho_0,c_{z0})=(5,0), radius 3. Consider any finite origin-free stock on three independent positive coordinate rays of scalar distances t>0, with a finite collection of true triple traces represented by spheres having strictly positive monic offset beta>0. On ray i the corresponding threshold ordering is
\[
\frac{t}2+\frac{\beta}{2t}=\sqrt\beta\,\cosh(\log t-\tfrac12\log\beta).
\]
Hence for each such witness beta, included labels precede excluded labels in order of |log t−(log beta)/2|. Place the circle i labels at angles theta=eta log t, and use the query azimuth phi=eta(log beta)/2. For the finite stock and witness list, choose a single eta>0 sufficiently small that all angular differences |theta−phi| are tiny (e.g. <=0.01). Then cos(theta−phi) strictly reverses the ray threshold order: every desired included circle label has cosine GREATER than every desired excluded label on that circle. If a circle has no included labels or contains all included labels, take a cutoff above all cosines or below them respectively. Thus for each desired triple choose a strict per-circle cosine cutoff h_i very near 1, including partially occupied ray cases.

A true 3D ball realizes these three independent cutoffs exactly. Define
\[
X=1/\rho,\quad Y=c_z/\rho,\quad Z=b/\rho,
\]
so 2R_i h_i=(R_i²+z_i²)X−2z_iY+Z. For the displayed three circles the inverse is explicit:
\[
X=(16h_0-5h_1-5h_2)/30,\quad
Y=5(h_2-h_1)/6,\quad Z=16h_0-64X.
\]
At (1,1,1), X=1/5>0. For the sufficiently near-one cutoffs it remains strictly positive. Set rho=1/X, c=(rho cos phi,rho sin phi,Y/X), b=Z/X, and R_ball²=||c||²−b. Each nonempty selected subset is strictly negative for this monic score, so R_ball²>0. The ball therefore realizes exactly the requested trace across all three circles. The parameter X>0 and positive physical squared radius have been checked, rather than using arbitrary independent abstract cutoffs on four or more circles.

Rational points and query coefficients also suffice: for any finite stock and strict witness list, approximate the unit angular directions and azimuths by rational points on the unit circle (dense rational stereographic parametrization). Finitely many strict cosine inequalities persist, and choose rational h_i between the resulting rational dot products. The explicit formulas give rational centers and squared radii. The same three geometric circles (R,z exactly as above) work for every finite N.

This transfer guarantees retention of all old selected triple traces; it does not assert absence of additional circle traces. Additional traces only strengthen the lower bound here.

## 4. Sharp actual leading term

The previous actual 14-point three-ray extremal stock abc-c5-three-ray-sharp-leading has 64 true exact triples, safe omission maximum six, and witnesses with beta>0. Arbitrary many scale-separated physical copies retain every local triple with beta>0 (their scaled balls avoid the origin and have disjoint sufficiently separated radial annuli). Add at most 13 additional labels farther out on a ray to reach arbitrary N without spoiling their traces. Apply the finite circle transfer above to that whole stock and all the retained local witnesses at once. For each finite N choose eta small enough for the entire finite logarithmic span. A safe omission on the resulting three fixed circles contains at most six labels from each 14-site block. Thus H_coax3(N,3)>=8 floor(N/14)=(4/7)N−O(1). Together with the cyclic-toggle upper, this proves the exact restricted leading term.

## 5. Literal rational physical checks

The standalone replay includes rational unit directions and witness azimuths as literal inputs, so its arithmetic and exact physical score verification do not depend on transcendental rounding. Those rational unit directions were selected as close approximants to the logarithmic angles. The replay independently chooses positive ray-offset witnesses using the exact block product inequalities (also including other copied labels as exclusions), verifies all strict ray signs, verifies the exact rational cosine threshold inequalities, solves the three physical circle cutoff equations, and checks every literal 3D Euclidean squared-distance power.

The two stocks occupy the fixed coaxial circles listed above: 14 labels from one sharp three-ray block, and 28 labels from two scaled blocks (scale 10^18). The first has 64 retained true triple balls and respectively 896 ray/angle/physical sign checks; the second has 128 retained true triple balls and respectively 3,584 ray/angle/physical checks. All exact checks pass; coordinates are literal rational circles and all centers have positive rho and squared radius. The replay emits the complete rational witness list, while the compact result stores actual point coordinates, counts, and representative exact witnesses. It does not count the unrelated extra possible circle-only traces, since the lower bound requires retention of all block witnesses.
