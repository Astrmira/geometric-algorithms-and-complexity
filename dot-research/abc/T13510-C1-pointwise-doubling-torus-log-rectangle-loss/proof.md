# 257. Pointwise doubling suffices for the projected-product strong-net theorem, but even a singular pointwise-doubling law can have logarithmic inner-rectangle loss

This packet extends the genuine ordinary R³ ball theorem of 256 and gives a sharp obstruction to replacing its uniform proxy hypothesis by a universal constant. The obstruction concerns approximation of an individual range by a product rectangle, not a lower bound for strong nets. In fact the law constructed below satisfies the extended sublogarithmic strong-net theorem.

## 1. Arbitrary pointwise-doubling marginals

Retain the geometric setting of 256: a product of two unit-circle laws nu_1,nu_2, embedded into an orthogonal circle product in S³ with positive component radii a,b and a²+b²=1, then mapped by any fixed spherical Möbius map and stereographic projection whose pole avoids the transformed compact support.

Define a point x in the support of a probability nu to be pointwise doubling if

    limsup_(r↓0) nu(B_closed(x,2r))/nu(B_closed(x,r)) < infinity.

Unlike uniform doubling, the constant and the permitted maximum radius may depend on x. No nonatomic hypothesis. If both marginals are pointwise doubling almost everywhere, then for actual ordinary balls, simultaneously open and closed:

(a) The population strong-net cost T_mu(1/R)=o(R ln R).
(b) For a single iid prefix sequence of labelled physical observations, almost surely

    lim_(R0→∞) limsup_(N→∞)
      sup_(1<=k<=N, N/k>=R0) tau_k(X_N)/[(N/k) ln(N/k)] = 0.

In addition, for general marginals let theta_i=nu_i({pointwise doubling points}) and p=1-theta_1 theta_2. The same population leading limsup and the iid joint leading limsup are bounded by C p, for an absolute constant C from the standard VC epsilon-net theorem for ordinary 3D balls. In particular a nonuniform constant is allowed on every good component. No assertion that p>0 is sufficient for hard leading log is made.

### Proof

For one marginal define

    E_D={x∈supp(nu): nu(B_closed(x,2r))<=D nu(B_closed(x,r))
                         for every positive rational r}.

This is Borel: the integral of the measurable indicator of a closed ball with center x is a measurable function of x. Passing through rational r_n decreasing to r, continuity of measure from above proves the inequality for every real r>0. The sets increase with integer D. Their union is precisely the pointwise doubling set. Indeed if the limsup is finite, all sufficiently small radii have a finite common bound; for larger radii the denominator is bounded below by the positive mass of a fixed sufficiently small support-centered ball. Conversely membership in E_D implies the limsup bound.

Fix any epsilon>0. For each coordinate choose an integer D_i and compact G_i⊂E_(D_i) with nu_i(G_i)>=max(0,theta_i-epsilon); inner regularity of Borel probabilities on compact circles gives this. Let G=G_1 x G_2 and p_G=1-nu_1(G_1)nu_2(G_2), so p_G approaches p as epsilon decreases, using a countable choice sequence.

In the geometric argument of 256, when treating only hits from G use the same cap formula and half-circle branches, but take the nearest branch anchor x_i among the compact good support G_i, rather than the whole K_i. Use the same farthest displacement u_i among good branch points whose cost increment is at most the branch surplus. Then every good hit of the branch pair lies in O=O_1 x O_2, the same closed chord balls at x_i. The inner chord balls of radius /16 still lie in the actual physical cap, even for points outside G; their containment used only the cosine inequality, not membership in the good core. The comparison nu_i(I_i)>=D_i^-4 nu_i(O_i) uses the ORIGINAL marginal at center x_i∈E_(D_i); it does not confuse doubling of a restricted measure with doubling of the original full-support law. Constant-cost and zero-radius branches retain their previous conventions. Thus every good part of a true range has at most four local outer groups and the corresponding true inner rectangles, with uniform coordinate ratios in the original cyclic rank coordinates.

For population threshold 1/R, if the good mass is at least 1/(2R), one group has at least 1/(8R) and the digital rank net of 256 with its size increased by a fixed factor hits it using O_(G,D)(R) support points. Otherwise the bad part has mass >=1/(2R). If p_G>0, apply the standard bounded-VC strong-net theorem to the actual ball ranges of the restricted bad probability mu|_(G^c)/p_G, at threshold (2p_G R)^-1. This gives O(p_G R[1+ln(2+p_G R)]) points from original support. If p_G=0 or 2p_G R<1 the second case is absent. The finite VC estimate is valid for the union of open and closed ball traces: both can be obtained by monotone radius perturbations on finite sets, so a single uniform shatter bound and the usual measure epsilon-net theorem apply. The strong-net size normalized by R ln R has limsup at most C p_G. Taking epsilon→0 gives (a) and the stated general coefficient.

For empirical prefixes use the same actual full uniform rank sample from 256. Whenever a k-heavy ball contains at least k/2 good labels, its good group has at least k/8 hits. The two repair sets of 256, on the dyadic prefix window [M,2M], are unchanged except that the overfull threshold is now K/72 in place of K/36 (reduce the absolute small alpha if desired). Small outer groups are covered by at most nine cells; a good group of size at least K/8 has at least K/72 labels in one. Large outer groups still have the dyadic inner D of area >=a0 alpha K/M, where the whole D lies in the actual ball, not only its good labels. Use the full rank samples in both repair sets, including all labels outside G. Their expectation bounds and dyadic Markov/Borel–Cantelli argument hold without any conditioning on G. Thus for k>=2 delta ln M, uniformly over all such good-heavy traces, the net has size

    O_(G,D)(R[1+ln ln(3+R)]) + o(R[1+ln(2+R)]),

with little-o uniform as N→∞ for fixed delta,G,D. If a ball has fewer than k/2 good labels, use the bounded-VC strong net of the actual bad substock X_N^bad at threshold ceil(k/2). By the strong law, n_bad/N→p_G almost surely. This part has size O((n_bad/k)[1+ln(2+n_bad/k)]) when n_bad>=ceil(k/2); otherwise it is unnecessary. Its normalized joint limsup as R0→∞ is at most C p_G. For small k<2 delta ln M the all-label net again bounds the normalized size by asymptotically 2 delta. Take delta→0 and epsilon→0 along countable sequences, so all coupled-prefix assertions hold on one event of probability one. This proves (b) and the general bound with p. It also handles repeated labels and atomic marginals exactly as in 256.

This proof does not assert that every one-dimensional probability is pointwise doubling.

## 2. A fixed singular marginal with a logarithmic rectangle-approximation loss

The converse problem is subtler than detecting where the constant-proportion inner proxy fails. We construct one fixed singular, nonatomic circle law which is pointwise doubling almost everywhere, yet for a sequence of actual physical balls B_j of mass p_j→0,

    p_j / sup{mu(I x J): (I x J)∩supp(mu) subset B_j}
         = Theta(ln(1/p_j)).                                  (1)

The notation I x J here is in the latent circle coordinates; after physical projection it is the actual image of a Cartesian product of circle arcs. The upper bound on an admissible product's mass will in fact hold for arbitrary measurable coordinate factors, not only arcs. Thus this falsifies any assertion that all pointwise-doubling product caps admit a uniform constant mass fraction inner rectangle. A finite fixed number of such product rectangles still cannot capture a fixed fraction on these balls.

### A continuous CDF model

Use scalar cost s∈[0,1]. Define g on (0,1] by

    g(2^-j)=1-2^j, j=0,1,2,...,

and affine interpolation between these consecutive knots. Extend g=0 for s>=1. The piecewise affine slope on [2^-(j+1),2^-j] is 2^(2j+1), decreasing as s increases. Thus g is increasing and concave, g(s)→-infinity as s↓0. Define F(s)=2^g(s) for s>0, F(s)=0 for s<=0. This is a continuous CDF supported on [0,1] (with no mass at 0 or 1).

For j>=1 put

    L_j=2^j, a_j=2^-(j+1), b_j=2^-j, T_j=a_j+b_j,
    U_j=2^(2-3 L_j).

For a_j<=s<=b_j, T_j-s lies in the same interval on which g is affine. Hence

    g(s)+g(T_j-s)=2-3L_j,
    F(s)F(T_j-s)=U_j.                                        (2)

For any positive u,v with u+v<= T_j, concavity and monotonicity imply

    F(u)F(v) <= 2^[2g(T_j/2)]=U_j.                            (3)

So for the range s+t<=T_j under the independent F law, the largest supported Cartesian subrange has mass at most U_j. Yet the distribution increment dF on [a_j,b_j] has logarithmic derivative (ln 2)g', and (2) yields probability at least

    integral_(a_j)^(b_j) F(T_j-s)dF(s) = (ln 2)L_j U_j.

The construction below retains this logarithmic loss while making the law singular and (nonuniformly) pointwise doubling.

### Singular replacement on every logarithmic unit interval

Subdivide [a_j,b_j] for every j>=0 into exactly L_j=2^j equal subintervals [s_l,s_(l+1)], l=0,...,L_j-1; g increases by exactly one on each. Assign each such interval probability F(s_(l+1))-F(s_l), carried by the affine image of the fair middle-thirds Cantor measure within the closed subinterval. All assignments are fixed, independent of any query, and sum to one by telescoping (F(0)=0,F(1)=1). The countably many endpoint overlaps have no atom. Their compact support union, including its limit point 0, is a subset of [0,1].

Let Ftilde be its CDF. At every subdivision endpoint Ftilde=F exactly; on each subinterval the CDF is between its endpoint values. Accordingly, for all real s,

    F(s)/2 <= Ftilde(s) <= 2 F(s).                           (4)

The measure is singular because its entire mass lies in a countable union of affine Cantor null sets. It is nonatomic. Almost every point belongs to the interior of one subinterval (endpoints countable null). At sufficiently small radii about such a point, all other subintervals are excluded; the remaining law is a fixed positive scalar times a rescaled fair Cantor measure, which is doubling on its support. Thus the full law is pointwise doubling almost everywhere, not uniformly so.

Within the j-th logarithmic ramp the complement T_j-s_l is another subdivision endpoint. The disjoint product strips

    s in (s_l,s_(l+1)),   t<=T_j-s_(l+1)

are entirely inside the cost range s+t<=T_j (also the strict version by excluding endpoints, which are null). Their probabilities, using (2) and exact endpoint CDF values, are

    [F(s_(l+1))-F(s_l)] F(T_j-s_(l+1)) = U_j/2

for every l. Under the independent singular law the range mass p_j therefore satisfies

    p_j >= (L_j/2) U_j.                                    (5)

Every admissible product of positive mass has scalar coordinate suprema u,v with u+v<=T_j, since the range condition holds for all pairs in the supported product; limits give the inequality even if an endpoint is excluded. Its mass is at most Ftilde(u)Ftilde(v)<=4 U_j by (3),(4). Conversely the lower-left product of coordinate intervals up to T_j/2 has mass at least U_j/4, and the strict convention can approach this by continuity of Ftilde. Thus the supremal supported product mass M_j is between U_j/4 and 4 U_j.

To compare L_j with ln(1/p_j), note p_j<=Ftilde(T_j)^2<=4 F(T_j)^2. The knot interpolation gives g(T_j)=1-(3/4)L_j for j>=1. Hence

    (3/2)L_j ln2 - 4 ln2 <= ln(1/p_j)
                              <= 3 L_j ln2 - ln(2 L_j),

using (5) at the upper end. Both sides are of order L_j as j→∞. Together with (5) and M_j<=4U_j this proves the logarithmic lower ratio in (1).

For completeness the upper logarithmic ratio is also universal for this particular separable scalar model. For any atomless independent scalar laws X,Y and fixed threshold T, denote A=sup_s F_X(s)F_Y(T-s), allowing limits at endpoints. Then

    Pr(X+Y<=T)
      = E F_Y(T-X) <= E min(1,A/F_X(X))
      = A[1+ln(1/A)],

because the continuous-CDF transform F_X(X) is uniform on [0,1] even when the support has gaps. Here A=M_j lies between U_j/4 and 4U_j. This proves the matching Theta bound in (1). No weak approximation or replacement of negative traces by positive mass is used.

### Genuine ordinary 3D balls, not slabs, shells, or latent quadratic surrogates

Map the singular scalar law to the circle by theta=arccos(1-s), so theta∈[0,pi/2] and s=1-cos theta. This is a continuous strictly increasing bijection; locally bi-Lipschitz for s>0, hence the image is still singular and pointwise doubling at almost every point (the exceptional endpoint has zero mass). Take independent copies of this same angular law for both coordinates of the orthogonal torus T(theta,phi)=(a cos theta,a sin theta,b cos phi,b sin phi) with, for example, rational a=3/5,b=4/5. Its support avoids the north pole on S³. Project from that pole to R³.

On S³ use the cap

    z_1/a+z_3/b >= 2-T_j.

On the torus this is exactly (1-cos theta)+(1-cos phi)<=T_j. Let eta_j=2-T_j>0 and v=(1/a,0,1/b) in R³. The corresponding actual Euclidean ball has center c_j=v/eta_j and squared radius

    r_j²=||v||²/eta_j² - 1 >0,

because inverse stereographic coordinates give 2v dot x >= eta_j(1+||x||²) and ||v||²=a^-2+b^-2>=4 while eta_j<2. The open version is the strict inequality, with the same population probability by independence and atomlessness. This is a single physical ball, with no approximation. Its coordinate product approximation loss is exactly (1).

Each such ball contains the support corner with s=t=0, and the ranges are nested as j varies. Thus this family by itself has a one-point population strong net, and for any finite sample its nonempty nested subfamily also has a one-label net. The individual logarithmic inner-box loss is emphatically not a logarithmic strong-net lower bound. The actual whole-law strong-net leading coefficient is zero by section 1. This exhibits why a vanishing measure tail of locally bad anchors can obstruct a uniform proxy without forcing geometric hitting hardness.

## 3. Scope

The population and iid extensions in section 1 use the 256 local-rank repair theorem as a proved input; the compact-good-core transfer is independent. The singular example has full one-sided ball validity and fixed law (no depth-dependent physical remapping). Its purpose is to sharpen the structural distinction between global inner-box comparability, almost-everywhere local regularity, and global hitting complexity. It does not settle whether every product of arbitrary compact circle laws, including marginals not pointwise doubling on positive mass, has zero normalized strong-net coefficient. Nor does it settle the broader arbitrary analytic data-map conjecture or unrestricted C1/C2.

Native controls verify the exact dyadic CDF endpoint identities and all unit-ramp strip masses, the concavity bounds on finite rational probes, and physical projected rational sphere signs independently. They are finite controls; the claims hold from the proofs above.
