# Global medial-focal inverse and higher-order ridge obstructions

Packet 309 proved an actual local second-order focal necessity on C² carriers satisfying uniform counting regularity above a sampling scale. This packet adds an important global condition: the limiting sphere is an EMPTY sphere of the entire fixed carrier, not an arbitrary sphere with a local focal coincidence. Hence any retained limit hit is a degenerate GLOBAL nearest-point minimum. In dimension three the focal condition occurs on signed curvature ridges, and the true fourth-order transverse-minimized distance form must be nonnegative.

The ordinary differential geometry of ridges and distance-function singularities is classical. The new content here is its derivation as a necessary mechanism for an entire residual hard strong-net family of actual finite Euclidean balls under the stated regularity and threshold conditions.

## 1. Setup and global small mass of missed ranges

Use the exact premises of packet 309: fixed compact boundaryless C² embedded M subset R^d of dimension s>=1; distinct P_N subset M; uniform local counts (1) there at every center in M and every radius from epsilon_N to fixed r0; parameters k,m,p with m/k ->0, p m ->infinity, m/(N epsilon_N^s) ->infinity. Use the combined strong guard S_N of size O_d(pN) from 308.

Let Q_N be ANY sequence of actual missed ordinary balls or halfspaces with H_N=Q_N intersect P_N and |H_N|>=k. The global metric version of 307 in 308, by taking one fixed metric neighborhood containing the entire compact stock region M, gives

    |H_N| < C_d p^(-1)[1+ln(1+pN)].                                 (1)

Since pN>=p m tends to infinity, this implies |H_N|/N ->0, uniformly over all missed queries. The finite sample scale epsilon_N tends to zero by the regularity premise and m<=N.

By 309, all but o(1) of each query's actual hit mass is made of retained hits x at which rho=rho_m^H(x)>0 satisfies rho->0, and its normalized restricted quadratic power coefficients (3)/(6) of that packet converge uniformly to a=0,b=0 and the set of positive-semidefinite singular matrices. For balls it also gives rho/r ->0, |c-x|/r ->1 and excludes query radii tending to zero. We use these exact results, not an assumption of uniform hit density on M.

## 2. Finite limiting sphere: a truly empty global nearest-point sphere

Suppose along a subsequence that Q_N is a ball B(c_N,r_N) with bounded radii. Passing to a further subsequence r_N -> r_* gives r_*>0 by 309. There is at least one hit in M in every ball, so boundedness of M and radii implies boundedness of c_N. Pass further to c_N -> c_*. The actual power functions

    F_N(z)=|z-c_N|²-r_N²

converge uniformly on M to F_*(z)=|z-c_*|²-r_*².

If some y in M had F_*(y)<0, continuity would give a fixed positive radius eta<=r0 such that every point of M in its closed eta-neighborhood has strictly negative limiting power, separated by a fixed margin from zero. Uniform convergence would put all stock labels in that neighborhood inside Q_N for large N, even for open balls. Since eta>=epsilon_N eventually, the regularity lower count is at least c_- N eta^s, contradicting (1). Thus F_*>=0 on all M.

Any convergent sequence of actual query hits has a contact limit x_* in M satisfying F_*(x_*)<=0, hence equality. In particular contacts exist and

    r_* = dist(c_*,M),     open B(c_*,r_*) is disjoint from M.         (2)

This is an exact global empty-sphere statement about the fixed carrier, not about a tangent plane or the stock alone.

For any convergent sequence of RETAINED hits x_N -> x_*, 309 further implies c_*-x_* is normal to M, and the true tangent quadratic coefficient of the restricted limiting distance power,

    J_* = I - (c_*-x_*) dot II_{x_*},                                (3)

is positive semidefinite and singular. Indeed 309 used J_N=(I-(c_N-x_N) dot II_{x_N})/(1+|c_N-x_N|), so by continuity of C² tangent charts its limit differs from (3) only by the positive scalar 1+r_*. The linear coefficient vanishes also by global minimality or by 309. Thus every retained contact limit is a degenerate GLOBAL minimum of the actual squared distance to c_*. It is not merely an evolute/focal point with the sphere passing through other parts of the carrier. In particular c_* is focal at a global nearest contact, a degeneracy of the normal projection / nearest-point structure of M. We do not use a convention in which every point of a cut locus has necessarily multiple nearest points; the global contact may be unique and degenerate.

Define the fixed closed set

    Gamma(c_*,r_*) =
      {x in M: |x-c_*|=r_*, and I-(c_*-x) dot II_x is singular
                 positive semidefinite}.                            (4)

The entire physical weak limit of the normalized uniform hit laws on H_N, after any further subsequence on this bounded-center/radius regime, assigns mass 1 to Gamma. To prove it, the preceding argument applies to every subsequence of retained hits; compactness shows their maximum distance to Gamma tends to zero (otherwise extract a contrary limit). The discarded proportion is o(1). Since Gamma is closed by continuity of the quadratic forms, any weak limit of the hit laws assigns zero mass to its complement, for example by the open sets separated a positive distance from Gamma. This is a physical hit-law limit in the original compact carrier coordinates, not a hit-diameter rescaling.

## 3. Infinite spheres and halfspaces

Now suppose r_N tends to infinity. At one retained hit x_N, 309 gives |c_N-x_N|/r_N ->1; since x_N lies in bounded M, |c_N|/r_N ->1 and |c_N| tends to infinity. Define

    n_N = c_N/|c_N|,
    b_N = (|c_N|²-r_N²)/(2|c_N|),
    f_N(z)= F_N(z)/(2|c_N|)
          = |z|²/(2|c_N|) - n_N dot z + b_N.                         (5)

The offset b_N is bounded: at a retained hit 309 gives F_N(x_N)=o((1+|c_N-x_N|)rho²)=o(|c_N|), with rho->0, so f_N(x_N)->0 in (5), and x_N are bounded. After a subsequence n_N -> n_* unit and b_N -> b_*, the scaled physical powers converge uniformly on M to the nonzero affine form

    f_*(z)=b_*-n_* dot z.                                            (6)

As in section 2 the vanishing empirical query fraction (1) forces f_*>=0 everywhere on M, with contact f_*=0 at every physical limit of actual hits. Thus the limiting interior halfspace {n_* dot z>b_*} is truly empty of M and its boundary is a supporting hyperplane of the compact carrier.

For retained hit limits x_* the vector w/|w| from 309 tends to n_*, so its geometric conditions give n_* normal to M and the matrix -n_* dot II_{x_*} positive semidefinite singular. This equals twice the tangent quadratic coefficient of the restricted limiting affine power (6). The corresponding closed contact set

    Gamma(n_*,b_*) =
      {x in M: n_* dot x=b_*, and -n_* dot II_x positive semidefinite
                 singular}

again carries the whole physical weak hit-law limit. The proof is exactly the compactness and o(1)-discard argument of section 2.

For a sequence of actual halfspaces write F_N(z)=u_N dot z-a_N with unit outward u_N and admitted sign F_N<=0 or <0. At a retained hit, 309 implies F_N(x_N)=o(rho²) tends to zero, hence the offsets a_N are bounded. Pass to u_N->u_* unit and a_N->a_*. Uniform convergence, global small query mass and 309 give the same result with limiting affine supporting form u_* dot z-a_*>=0 on M, and tangent quadratic coefficient (u_* dot II)/2 PSD singular at all retained hit limits. Thus both classes fit a common globally minimizing contact mechanism.

## 4. Consequences for actual surfaces and convex bodies

For a two-dimensional C² surface in R³, a finite contact center c_* of section 2 satisfies

    c_*=x_*+a nu,    a=+r_* or -r_*,
    a kappa_i=1 for some i,
    1-a kappa_j>=0 for the other j,

where nu is a locally chosen unit normal and kappa_i are the signed principal curvatures of nu dot II. The relevant contact sphere is not just any principal focal sphere; by (2) its OPEN interior must avoid the entire surface.

For a compact C² boundary of a convex body with shape form nonsingular everywhere (equivalently strictly signed principal curvatures in the outward normal convention), infinite-radius/support-halfspace focal limits are excluded by section 3, because their signed second fundamental form would have to be singular. A finite degenerately empty sphere cannot have its center outside the body: the nearest point on a closed convex body to an exterior center is unique, on its boundary, with vector to the center an outward supporting normal. For the outward normal graph the shape form is negative semidefinite, because the convex body lies in its inward supporting halfspace; then I-a S is positive definite for a>=0. This contradicts (3). A center on the boundary would have distance zero and is ruled out. Thus the possible hard limit centers on such a surface lie in the body interior, on its structure of degenerate nearest-point focal contacts. The empty sphere may have one or several contact points, with a finite or positive-dimensional degenerate contact set.

## 5. Higher-order necessary signs at a genuine global contact

Assume now M is C³ or C⁴ as needed. Restrict the actual limiting sphere power or supporting affine form from sections 2–3 to a true local tangent graph at a retained limit contact x_*. It has a GLOBAL nonnegative minimum of value zero at u=0. Its Taylor expansion in tangent coordinates has, in the C⁴ case,

    f(u) = q_2(u)+q_3(u)+q_4(u)+o(|u|^4),                            (7)

where q_j are homogeneous degree-j forms and q_2 is PSD singular (the appropriate scale of (3), (6)). The linear term is zero by minimality. Write K=ker(q_2), a nonzero tangent linear subspace, and use its orthogonal complement L. Then for every u in K,

    q_3(u)=0.                                                        (8)

This already holds for C³: restrict to t u with t positive and negative; any nonzero cubic gives a negative sign on one side, contradicting the actual global minimum.

For C⁴, fix u in K and v in L and substitute t u+t² v in (7). The cross quadratic term vanishes by K=ker(q_2), and (8) removes the order-three term. Dividing by t⁴ and taking t to zero gives the exact inequality

    q_2(v)+D q_3(u)[v]+q_4(u) >=0,      all u in K, v in L.            (9)

The quadratic form q_2(v)=v^T J_L v on L is positive definite unless L is the zero space; the linear form D q_3(u)[v] is l(u) dot v. Minimizing over unrestricted v in L therefore gives the transverse-reduced quartic condition

    q_4(u) - (1/4) l(u)^T J_L^(-1) l(u) >=0,      all u in K.          (10)

If L is zero use q_4(u)>=0 directly. Here v is fixed before t tends to zero; varying arbitrarily over finite v is valid. This is strictly stronger in general than requiring a nonnegative raw quartic along the kernel. It is an elementary Taylor consequence of actual global empty-sphere/supporting geometry, equivalent at this order to eliminating positive transverse directions. We do not assume a nondegenerate effective quartic, nor invoke a full singularity normal-form classification.

## 6. Explicit signed principal curvature ridge and quartic obstruction in R³

At a bounded-radius nonumbilic focal contact choose tangent principal coordinates (u,v) and graph nu component g(u,v), with g(0)=Dg(0)=0 and second derivatives g_11=kappa_1, g_22=kappa_2, g_12=0. Let u be the kernel direction, so a kappa_1=1 and lambda=1-a kappa_2>0 for the signed center a. The actual limiting power restricted to this graph is exactly

    F(u,v)=u²+v²+g(u,v)²-2a g(u,v),                                  (11)

because the center is x_*+a nu and radius |a|. Its cubic along the u-axis is -(a/3) g_111 u³. Equation (8) yields

    g_111=0.                                                         (12)

With this orientation and graph coordinates, at the origin the first fundamental form is the identity and its first derivatives vanish (as Dg=0); the graph-normal normalization likewise has first derivative zero. Therefore the derivative of the shape-operator matrix there in the u-direction is the u-derivative of D²g. As kappa_1 is a simple principal curvature, the derivative of its eigenvalue there along its principal direction is exactly g_111. Thus (12) is the geometric ridge condition: the signed principal curvature whose reciprocal gives the center is stationary along its own principal direction. This is necessary here because the focal contact is a global empty-sphere minimum, not just because its Hessian has a zero eigenvalue.

For a C⁴ surface take u=t,v=beta t² in (11). Taylor expansion with (12) gives

    F(t,beta t²)/t⁴ ->
      lambda beta² - a g_112 beta
          + kappa_1²/4 - a g_1111/12.                                (13)

Indeed lambda v² contributes the first term; the mixed cubic in g is (g_112/2)u²v and contributes the second; g² has leading kappa_1² u⁴/4; the quartic pure-u contribution of -2a g is -a g_1111 u⁴/12. All remaining cross monomials have weighted degree greater than four. Because (11) is nonnegative for every point of the local graph, the quadratic in beta in (13) is nonnegative for every real beta. Minimize it to obtain

    kappa_1²/4 - a g_1111/12
             - (a² g_112²)/(4(1-a kappa_2)) >=0.                     (14)

The mixed-cubic correction is essential. This formula uses graph derivatives, not an incorrectly substituted derivative of principal curvature in arbitrary parameters. It holds at every nonumbilic bounded-radius retained contact limit.

For a supporting-plane limit, orient nu to point in the direction of the nonnegative scalar graph height F=g. At a rank-one parabolic contact choose principal coordinates with kappa_1=0 and kappa_2>0. The same argument gives g_111=0 and, substituting v=beta t²,

    g(t,beta t²)/t⁴ ->
       (kappa_2/2) beta² +(g_112/2) beta + g_1111/24.

Consequently the necessary transverse-reduced quartic inequality is

    g_1111/24 - g_112²/(8 kappa_2) >=0.                               (15)

The sign convention is chosen relative to the limiting nonnegative supporting graph form. Umbilic or rank-zero contact cases instead use the full kernel statements (8),(10); in particular the entire cubic on that kernel must vanish.

## 7. Full-log family conclusion and scope

For a full-log-hard family in the regime of 309 section 6, take m and p there with a small guard as before. The residual family still requires Omega(R ln R) actual labels. EVERY sequence selected from residual queries has the compactness subsequences above, and every associated physical weak hit-law limit is carried by its actual globally minimizing degenerate contact set. This is a uniform hard-family necessity under the regular-stock hypotheses, not just an observation about one fitted focal example. For an iid fixed compact C² surface with bounded density and thresholds in a polynomial window, the 309 regularity corollary supplies exactly these hypotheses almost surely. Higher derivative conclusions require the separately stated C³/C⁴ assumptions.

In particular if a class of smooth carriers has no globally minimizing degenerate nearest spheres or supporting contacts of the allowed type (for example a restriction on admissible radii and centers avoiding its focal nearest-contact set), a full-log-hard residual family in this regime cannot exist by the present theorem. This conditional obstruction is not a claim that every compact smooth carrier has no such contacts. Many do, and such ridge contacts alone are not shown sufficient to generate full-log hardness.

The mathematical novelty of this packet is the connection from the actual uniform finite strong-net inverse to global nearest-point focal degeneracies; the Taylor conditions themselves are direct differential geometry. No general C1/C2/C3 closure, historical priority claim, or external open-problem solution is asserted.

## 8. Independent exact control

Exact rational graph banks replay actual empty unit-sphere contacts and supporting-plane contacts, cubic sign obstruction, the true mixed-cubic transverse quartic coefficient, and both branches where a raw nonnegative quartic is insufficient or the corrected quartic is nonnegative. They also check actual finite-sphere containment / exclusion signs and growing-radius affine-form convergence. These banks are controls of the geometric identities, not claimed hard stock constructions.
