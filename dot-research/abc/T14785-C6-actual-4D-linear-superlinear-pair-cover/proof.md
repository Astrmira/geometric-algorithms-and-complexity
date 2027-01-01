# Genuine four-polytope lower facets with superlinear pair-cover complexity

## Main theorem

There are arbitrarily large generic simplicial convex four-polytopes with N vertices and a selected linear family of Omega(N log log N) actual lower tetrahedral facets. Here linear means any two selected facets share at most one vertex. In particular, any ordinary graph on the vertex labels that contains a pair within every facet of such a four-polytope must have Omega(N log log N) edges. The same lower applies if only its marked lower facets have to be hit. The entire family of vertices can moreover be projected onto a strictly convex planar chain, in the specified label order. The construction is rational, and yields the lower asymptotic for all sufficiently large N, not just a subsequence.

The marked abstract recursive family is the same as in the earlier T14655 packet. Its former realization on the three-dimensional moment curve was proper but not necessarily coherent. The new construction realizes it as genuine *lower facets of a four-dimensional convex hull*, with a possibly nonalternating three-dimensional projection. The earlier obstruction to coherent strict first-order recursive ports with fixed moment-curve projection remains correct. We avoid that restriction by retaining only a strictly convex two-dimensional projection and using the other two coordinates independently. No inscribed realization or sublinear independence bound is asserted.

## 1. Inductive type and combinatorial family

Use a rational stock P of r points p_j=(u_j,v_j,z_j,w_j), j=1,...,r, with u strictly increasing and successive planar secant slopes sigma_j=(v_{j+1}-v_j)/(u_{j+1}-u_j) strictly increasing. Every label is therefore an exposed vertex of the planar projected stock: a linear functional theta u-v with slope theta strictly between the adjacent secant slopes singles it out, including an exterior slope at either end. For each marked four-set F, assume its first three coordinates are affinely independent and its interpolating affine height plane w=l_F(u,v,z) is strictly below every other stock label.

The base h=1 is r=4, p_j=(t,t²,t³,t⁴) for t=0,1,2,3, with its unique four-set marked. It meets the inductive properties; this four-point seed need not itself be a full-dimensional four-polytope. Every subsequent stage has at least five points and marked strict lower facets, so is full-dimensional.

At the next stage form r ordered left port groups A_p each containing r labels A_{p,q}, then a singleton L_p directly after group A_p; and r ordered right singleton groups R_q each directly before a port group D_q of r labels D_{q,p}. All left groups precede all right groups. Mark every one of the r² cross tetra
(A_{p,q}, L_p, R_q, D_{q,p}).
Inside each of the 2r port groups independently mark a copy of the old family on all its r labels. The two cross tetra for distinct (p,q) share at most one singleton anchor; their port labels differ. A local tetra and a cross tetra share at most one label, as each cross tetra uses only one label per port group. Local families are disjoint between groups and inductively linear. Accordingly the complete marked family is linear.

It remains to realize all these marked tetra simultaneously as strict actual lower faces, and preserve the inductive planar chain property.

## 2. Macro cyclic stock and adjustable port slopes

Let V(t)=(t,t²,t³,t⁴). For each j choose rational theta_j strictly in the support slope interval of p_j: theta_1<sigma_1, theta_r>sigma_{r-1}, and sigma_{j-1}<theta_j<sigma_j for 1<j<r. These theta values are strictly increasing, and theta_j u-v uniquely maximizes at p_j. Take a small positive rational epsilon, set h=epsilon² (this h is a spacing parameter, not the recursion level), and define the coarse moment-curve labels
A_p=epsilon theta_p, L_p=A_p+h,
R_q=1+epsilon theta_q, D_q=R_q+h.
For sufficiently small epsilon these are in exactly the required group order: A_p,L_p consecutive, R_q,D_q consecutive, with all left pairs before all right pairs.

Every macro tetra on V(A_p),V(L_p),V(R_q),V(D_q) is a strict lower facet of this macro stock. Indeed the affine height difference from its unique cubic interpolator, at any other macro parameter t, equals the quartic
(t-A_p)(t-L_p)(t-R_q)(t-D_q).
It is strictly positive outside the two pair intervals, and by consecutiveness no other macro label lies in either interval. Write its outward (negative last-coordinate) covector as n_{pq}, with affine support function on the curve equal to minus this quartic, up to its constant. At its extreme root T=A_p or T=D_q, write d_1,d_2,d_3 for the other roots minus T. Define
a_1=n_{pq}·V'(T)=d_1d_2d_3,
a_2=n_{pq}·V''(T)/2=-(d_1d_2+d_1d_3+d_2d_3),
a_3=n_{pq}·V'''(T)/6=d_1+d_2+d_3,
a_4=n_{pq}·e_4=-1.
In either extreme case a_2<0. Set lambda=a_1/(-a_2).

At a fixed left port group T=A_p,
lambda_{pq} = (1/h + 1/(R_q-A_p) + 1/(D_q-A_p))^{-1}.
Let c_p be that same expression for a hypothetical right pair at 1 and 1+h, still at T=A_p. At a fixed right port group T=D_q,
lambda'_{pq} = -(1/h + 1/(D_q-A_p) + 1/(D_q-L_p))^{-1}.
Let c'_q be that same expression for a hypothetical left pair at 0 and h, still at T=D_q. In both cases the reference is well-defined for small epsilon even if no such pair appears in the stock.

Write b=2h² epsilon>0. We have the two finite-uniform limits
(lambda_{pq}-c_p)/b -> theta_q,
(lambda'_{pq}-c'_q)/b -> theta_p
as epsilon tends to zero. For verification on the left, write g=1/(R_q-A_p)+1/(D_q-A_p) and g_0 for its reference. The difference is
(g_0-g)/[(1/h+g)(1/h+g_0)].
Here (g_0-g)/epsilon tends to 2theta_q by the reciprocal-difference identity, and h² times the denominator tends to 1. On the right with g'=1/(D_q-A_p)+1/(D_q-L_p), the negative reciprocal difference instead equals (g'-g'_0) divided by the analogous denominator; (g'-g'_0)/epsilon tends to 2theta_p. This proves both limits, also when a theta is zero or negative.

Choose epsilon sufficiently small that for every left p,q the normalized value (lambda_{pq}-c_p)/b is strictly in the support-slope interval of p_q, and every right normalized value is strictly in that of p_p. These are finitely many open conditions. We also require
0<c_p+b sigma_j<h,  and  -h<c'_q+b sigma_j<0
for all existing secants sigma_j. This is possible: c_p=h/(1+h g_0), so h-c_p is asymptotic to 2h², c_p is asymptotic to h, and b=o(h²); analogously -c'_q is asymptotic to h and h+c'_q is asymptotic to 2h². The sigma values are fixed finite numbers at this stage.

## 3. The local affine port implant

At every extreme macro group T (A_p or D_q), let c denote c_p or c'_q as appropriate. Replace V(T) by the following affine copy of the entire old stock:
X_j=V(T)+rho M_T(p_j),
M_T(u,v,z,w)=u V'(T)+(c u+b v)V''(T)/2+eta z V'''(T)/6+delta w e_4,
with small positive rational eta, delta, rho chosen in that order below. The four columns of this linear map are independent: the Taylor columns V', V''/2, V'''/6, e_4 form a triangular basis, and the coefficient matrix has positive diagonal 1,b,eta,delta.

For any old macro support covector n_{pq} at this port, its value on M_T(p_j) is
a_1 u_j+a_2(cu_j+bv_j)+a_3 eta z_j-delta w_j.
At eta=delta=0 this is (-a_2)b times the linear functional
[(lambda-c)/b]u_j-v_j.
By section 2 this uniquely maximizes at the designated q (left group A_p) or p (right group D_q), respectively. Therefore for all macro marked faces and same-group rivals simultaneously, these first-order port selections remain strictly unique for sufficiently small positive eta and then sufficiently small positive delta. This follows by continuity of a finite list of strict differences; no assumption on relative spacings of the actual u coordinates is needed.

The second essential fact is that local marked facets can be oriented towards an old vertex's strict supporting cone while keeping the above port choices. The outward quartic covector n_T whose support function is minus (t-T)^4 has
n_T·V'(T)=n_T·V''(T)=n_T·V'''(T)=0, n_T·e_4=-1.
It strictly singles out V(T) among all other macro vertices. For a marked old local facet F, its lower outward covector in coordinates (u,v,z,w) can be normalized to m_F=(a,b',c',-1) because its first three coordinates are affinely independent. Its transformed outward covector is M_T^{-transpose} m_F. With eta already fixed and delta tending to zero through positive values,
delta M_T^{-transpose} m_F -> n_T.
Indeed its values on the first three fixed tangent columns of M_T are delta a, delta b', delta c', tending to zero, and its value on e_4 is -1 exactly. These four conditions uniquely determine the limiting covector. Therefore choose delta sufficiently small (also preserving all port selections) so every such local transformed outward covector strictly singles out the old group vertex among all other macro points, in the sense that its dot product with V(S)-V(T) is negative for S≠T. The actual local facet remains strictly exposed inside its own affine-copy cluster automatically.

This is the point at which the third projected coordinate is independently adjustable. The proof does not require the new three-coordinate projection to be a moment curve, avoiding the earlier fixed-moment first-order obstruction.

## 4. Common rho and all actual supporting facets

Keep the singleton anchor vertices V(L_p),V(R_q) unchanged. Choose rho sufficiently small, common for all port groups.

For each marked cross tetra, its four actual vertices tend to the corresponding four distinct macro moment-curve vertices. The first-three-coordinate affine determinant stays nonzero (its limit is the nonzero macro Vandermonde). Its uniquely normalized lower plane/outward covector n_{pq}(rho) therefore varies continuously and tends to n_{pq}. Every outsider in a nonselected macro group remains strictly below this outward support plane, by the original strict macro margin. For an outsider X_j in a selected port group, compare it with that cross tetra's selected X_i in the same group. Its outward support difference is exactly
rho n_{pq}(rho)·M_T(p_j-p_i),
which is strictly negative for small rho by the strict port selection of section 3. Thus every marked cross tetra is a strict lower facet.

For a marked local tetra from a port group, its projected affine independence holds because the first-three-coordinate part of M_T is invertible on (u,v,z); the last coordinate w has no effect there. Its transformed covector (normalized if desired) is independent of the common positive scale rho. Same-group outsiders are strictly excluded by affine invariance. Outsiders in every other macro group tend to macro points V(S) strictly excluded in section 3, while the local facet value tends to its covector's value at V(T). They too are strictly excluded for sufficiently small rho. The transformed lower covector has negative last component, as its value on e_4 is -1/delta in the displayed normalization. Hence all marked local tetra are actual lower facets as well. Finitely many inequalities allow one rho for all conditions.

## 5. Strict projected convex chain persists

The first two coordinates of X_j are exactly
T+rho u_j,  T²+rho[(2T+c)u_j+bv_j].
Within the cluster the x order is strict and its successive planar secant slopes are the strictly increasing values 2T+c+b sigma_j. Between distinct adjacent macro groups the new cross-cluster secant slope tends to the old slope S+T (consecutive macro labels S<T); their x orders also persist for small rho. At a left port group A_p, every internal slope lies strictly between 2T and 2T+h by section 2. Its following old anchor is at T+h, whose old connecting slope is 2T+h; its preceding macro label, if any, is less than T, whose connecting slope is below 2T. At a right port group D_q, every internal slope lies strictly between 2T-h and 2T; the preceding old anchor is at T-h and any next macro label is bigger than T. Thus every internal slope is strictly within both adjacent macro secant bounds where present. Between consecutive singleton anchors any old consecutive slope inequality is already strict. Continuity for cross-cluster secants preserves all these finite strict inequalities for small rho. This proves the entire new projected stock is a strictly convex planar chain in order, ensuring that every label is exposed and that the induction can repeat.

We have proved every step by finitely many strict rational inequalities whose existence follows from explicit sequential limits; one may choose all epsilon, eta, delta, rho rational. A sufficiently small rational perturbation of each completed finite stock can ensure full affine general position without changing marked facethood, convex planar chain order, or the strict projected independence of marked tetra. For example add to label j a common rational perturbation parameter times (j,j²,j³,j⁴); each five-label determinant is a polynomial in that parameter with nonzero leading Vandermonde coefficient, so finitely many parameters are forbidden, and all strict inequalities persist in a neighborhood of zero. The induction itself does not need genericity beyond the marked strict projected determinants. The resulting full-dimensional hulls may therefore always be chosen simplicial.

## 6. Growth and extension to arbitrary N

For recursion index k let n_k and f_k be the number of labels and marked tetra. The base is n_1=4,f_1=1, and
n_{k+1}=2 n_k(n_k+1),
f_{k+1}=n_k²+2 n_k f_k.
Hence a_k=f_k/n_k obeys
a_{k+1}=(n_k/(n_k+1))(a_k+1/2).
The product of all n_k/(n_k+1) is strictly positive, since n_k grows at least geometrically and the sum of 1/n_k converges. Iterating gives a_k=Theta(k). Taking logarithms of the n recurrence gives log n_k=Theta(2^k) because the bounded additive term after 2log n_k is log 2+log(1+1/n_k). Consequently f_k=Theta(n_k log log n_k).

To obtain the lower bound for every sufficiently large N, take the largest n_k≤N, floor(N/n_k) disjoint copies, and any remaining singleton labels. These may be realized together as strict lower families on one actual four-dimensional stock: use a finite macro moment-curve stock with one vertex for each copy and singleton; implant each copy by the same affine flattening of section 3, taking c=0, a sufficiently small b to fit all the copy's internal projected chain slopes between its adjacent macro secant bounds, and sufficiently small eta, delta, rho. There are no imposed macro cross-port selections in this copy-only assembly. The strict support and projected chain arguments apply unchanged, and all marked families remain linear because they are label-disjoint. A finite generic perturbation again works. The copies use at least N/2 labels. Since N<n_{k+1}=2n_k(n_k+1), log log n_k=Theta(log log N) for large N. This proves the all-N statement.

Finally every ordinary pair belongs to at most one marked tetra by linearity proved in section 1. Any graph hitting all marked tetra by included pairs therefore needs at least f_k distinct edges (or the analogous count in the copy-only assembly). This is the announced superlinear actual pair-cover lower. It is a method obstruction to proving constant independent fraction using a universally O(N)-edge pair graph; it does not itself give a small maximum independent set, because a linear many-edge hypergraph may still be weakly two-colorable.

## 7. Exact finite control

The standalone check.js uses only rational BigInt arithmetic and integer fraction-free Bareiss determinants. Starting from the explicit four-point seed it deterministically halves rational scale parameters until the exact port, chain and support tests pass. The second stage has N=40 and 24 marked tetra, all 144 pairs distinct globally in this marked family. It verifies all 864 strict lower outsider determinant inequalities and all marked projected affine determinants. In addition the exact full 5-label determinant census has 658008 entries, none zero: 16045 negative and 641963 positive in increasing label order, so this actual finite bank is already simplicial without further generic perturbation. The full four-label projected determinant census has 91390 entries, none zero, with 435 negative and 90955 positive. In particular projection order is genuinely nonalternating, e.g. labels (0,1,4,5) have negative determinant. This finite mixed orientation is intentional and does not contradict the separate fixed alternating-projection coherent no-go.

The selected scales are epsilon=1/64, b=1/536870912, eta=1/68719476736, delta=1/2251799813685248, rho=1/262144. The exact rational points, full selected list, parameters and determinant summaries appear in control.json. Run node check.js and compare the complete JSON. The infinite result is the analytic induction, not extrapolation from the finite check.
