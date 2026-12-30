# Sharp order of the facet-count bound, even at comparable radii

This complements proof.md; the upper count O(Nq), not its independent-set consequence, has sharp order. The construction below uses q rays and n=mq physical sites for every q≥6 and m≥1, rational coordinates of logarithmic bit length, even in an arbitrarily thin relative shell centered at the common ray origin. It does not yield a polynomial independence saving.

## Base stock and scaling
Put a=floor(q/2), b=ceil(q/2). Take the q physical points
\[
 A_i=(i,0,0)\quad(1\le i\le a),\qquad
 B_j=(0,j,1)\quad(1\le j\le b).
\]
For every adjacent A pair and adjacent B pair, the unique sphere through their four vertices has center
\[
 u=i+\tfrac12,\quad v=j+\tfrac12,\quad
 w=(u^2-v^2+1)/2
\]
and squared radius \(r^2=\tfrac14+v^2+w^2\). These expressions make the squared distances to both pairs equal. Every other A or B label has strictly larger distance because its integer coordinate is strictly farther from the corresponding half-integer midpoint. The two lines are skew, so the four contacts affinely span R³. This gives (a−1)(b−1) true tetrahedral sphere contacts.

Choose a rational 0<ρ≤1, set D=4(q+1)^2, T=100m(q+1)^2/ρ and t=(T,T,T). The translated base sites and all their specified closed circumballs are contained in the closed Euclidean ball of radius D centered at t: each unshifted site and center has norm at most 2(q+1)^2, and each circumsphere radius is at most 2(q+1)^2 (directly from the displayed formula for u,v,w). Consequently their norms relative to origin zero lie in [||t||−D,||t||+D]. The translated sites define q distinct positive rays from zero. Within column A they have fixed nonzero y and z, and similarly for B fixed x and z. If a translated B point were a positive scalar multiple λ of a translated A point, comparison of z forces λ=(T+1)/T>1, while comparison of x would give T=λ(T+i)>T, impossible.

Copy the translated stock with scale factors
\[
              R_l=1+\rho l/m,\qquad 0\le l<m.
\]
All labels remain on exactly those q rays. Each copy's sites and closed designated circumballs have norms in the scaled annulus [R_l(||t||−D),R_l(||t||+D)]. The gap between successive annuli is
\[
  (R_{l+1}-R_l)\|t\|-(R_{l+1}+R_l)D
       \ge (\rho/m)T-4D>0.
\]
Thus a designated circumball contains no site of any other copy, including on its boundary. Within its own copy strict support holds by similarity. Every designated contact remains a true actual facet of the inverse-stereographic convex hull, since precisely four affine-independent physical sites lie on it, and its power is positive at the omitted pole. The hull is full-dimensional: a sphere gives homogeneous contact rank four and at least one other site has strict power, giving rank five. It may include the pole or not.

There are n=mq sites and at least m(a−1)(b−1)≥nq/16 distinct genuine tetrahedral facets (both a−1 and b−1 are at least q/4 for q≥6). The facet-count upper in proof.md is therefore best possible in order. All radii relative to the ray origin have ratio at most \((1+\rho)(1+\rho/25)/(1-\rho/25)<1+2\rho\). Taking rho a smaller dyadic rational if needed gives any prescribed relative shell width. With fixed rho the coordinates have O(log n) bit length; with dyadic rho=2^{-B}, the length is O(log n+B). No extreme geometric spacing is used.

## Why this is not a sharp independence example
The A copies all lie in the physical plane spanned by the original translated A line and zero; the B copies lie in a second such plane. Inverse stereography maps each physical plane to a 3D affine hyperplane section of S³. More generally, if a full-dimensional 4-polytope's vertices are partitioned into g groups supported in affine flats of dimension at most three, each group's induced convex hull is a at most 3D polytope, whose edge graph is planar (trivial for dimensions zero and one). An exposed original facet restricts to an exposed face or the whole hull of any group; if at least two group labels lie in it, this restriction contains an edge of that group's hull. By the four-color theorem one can take an independent graph color class of size at least one quarter of each group's labels. If g≤3, every facet has at least four labels and hence contains an edge of one group's hull; taking the union of these classes is genuinely facet-independent. If there is an extra pole outside the groups, omit it first: every facet containing it is already avoided; every remaining facet has at least four physical labels. Thus the construction here has alpha≥n/4 despite attaining the sharp F count.

The same argument shows that if every facet has at least h vertices and g≤h−1 such groups cover the stock, alpha≥N/4. In particular, forbidding simplex facets alone cannot give near-one transversal on a union of at most four affine 3-flats. This statement needs neither inscribability nor genericity. For more than h−1 groups, retain the h−1 largest groups to obtain at least that same fraction of their combined labels; any wholly selected facet must have concentrated all its labels there.

The companion replay checks designated four-site supports literally, including all physical outsider powers, homogeneous S³ signs, exact contact determinants, two-plane membership and distinct q ray addresses. It samples several q,m and even relative shell width 2^-80. These computations independently confirm sharp-count geometry rather than just a combinatorial list.
