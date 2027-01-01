# 256. Separable spherical caps on projected orthogonal circle products: linear population nets and a full iid sublogarithmic theorem

Scope: actual ordinary balls in R^3, both open and closed conventions. This is a positive verification of one nontrivial family in the discovery-track one-sided analytic Cantor-product conjecture; it is not the unrestricted C1/C2 statement. The iid proof below is an abstract inner/outer product-rectangle transfer and covers all joint threshold scales, including the critical k comparable to log N. In particular it does not assume empirical relative approximation at those scales.

## 1. Statement

Use a circle with its usual chord metric. Let nu_1,nu_2 be arbitrary Borel probability laws on two circles of radius one, each doubling on its own compact support K_i: for x in K_i and r>0,

    nu_i(B_closed(x,2r)) <= D_i nu_i(B_closed(x,r)).

No nonatomic assumption. Let a,b>0 and a²+b²=1. Put

    T(theta,phi)=(a cos theta,a sin theta,b cos phi,b sin phi) ∈ S³.

Let F be its stereographic image in R³ from any pole outside T(K_1 x K_2). One can first apply any fixed conformal Möbius map of S³ whose transformed compact support avoids the projection pole; the resulting theorem is identical. Define mu=F_*(nu_1 x nu_2).

(a) For every R>=1, there is a strong 1/R net on supp(mu) for all ordinary balls, of size O_D(R), with D=(D_1,D_2). This includes finite weighted Cartesian products, by choosing a support point in each nonempty selected rank cell.

(b) For iid labelled samples X_N from mu, coupled as prefixes of a single sequence, almost surely

    lim_(R0→∞) limsup_(N→∞)
          sup_(1<=k<=N, N/k>=R0)
          tau_k(X_N)/[(N/k) ln(N/k)] = 0.                         (1)

Here tau_k is the smallest number of sampled labels intersecting every actual ball containing at least k sample labels; a repeated physical point has repeated labels. The same net can cover open and closed traces simultaneously. An empty supremum is zero. No bound O(R) for arbitrary empirical samples is asserted.

In fact the same proofs apply to any family on a product of two compact probability spaces admitting the cyclic rank-interval structure in section 3 and the uniform local rectangle property in section 2. For samples, a one-window expectation estimate, with R=N/k and k above a fixed constant, is

    E tau_k(X_N) <= C R [1+ln ln(3+R)]
                  + C N [1+ln(2+R)]² exp(-c k),                 (2)

where C,c>0 depend only on the local rectangle constants. The almost-sure joint statement needs a coupled-window argument, not merely (2).

## 2. Geometry: a genuine cap contains comparable inner rectangles

Write inverse stereographic projection from the last-coordinate pole as
s(x)=(2x,||x||²-1)/(1+||x||²). For an actual ball center c and radius r,

    (r²-||x-c||²)/(1+||x||²)
      = (r²-||c||²-1)/2 + c·s_(1:3) - (r²-||c||²+1)s_4/2.

Thus its trace on S³ is a cap with a fixed sign of an affine linear functional. A change of pole by orthogonal coordinates, or any spherical Möbius map, preserves generalized spheres and their two sides: the inverse image of a ball trace is such a cap, allowing either side. On T this is a separable sum of sinusoidal functions. Equivalently the range is

    f_1(theta)+f_2(phi) < H       or <= H,                      (3)
    f_i(theta)=A_i (1-cos d(theta,alpha_i)), A_i>=0,

where d∈[0,pi] is the short circular angular distance. A_i=0 makes f_i identically zero.

For A_i>0, cover the circle by the two closed half-arcs from alpha_i to its antipode; at the two common endpoints either branch may be used. In a nonempty intersection of a branch with K_i, let x_i be its nearest point to alpha_i, with distance rho_i. This exists by compactness; if the intersection is empty, discard that branch. For A_i=0 use only one branch, the entire K_i, and f_i(x_i)=0.

For a branch pair containing a hit of (3), let T0 = H - f_1(x_1)-f_2(x_2), so T0>=0 in the closed convention and T0>0 in the open convention. For a nonconstant coordinate let u_i∈[0,pi-rho_i] be the farthest angular displacement from x_i of a point of that branch support at which

    Delta_i(u)=A_i[cos rho_i-cos(rho_i+u)] <= T0.

The maximizing point exists (using <= even for the open convention); displacement 0 is feasible. Every hit in the chosen branch pair has its i-th coordinate at displacement at most u_i, since the two nonnegative cost increments sum to <=T0.

Let O_i be the full circle metric ball centered at x_i of chord radius ell_i=2 sin(u_i/2). Let I_i be the concentric chord ball of radius ell_i/16. If u_i=0 both are the singleton anchor. In constant-cost coordinates take O_i=I_i=the full circle. The entire hit group in this branch pair is contained in O=O_1 x O_2.

For y∈I_i its short angular distance to x_i is at most (pi/2)(ell_i/16)<= pi u_i/32 <u_i/8, using chord-to-arc comparison. Its distance to alpha_i is at most rho_i+u_i/8<=pi. On the interval [rho_i,rho_i+u_i] the sine is nonnegative and concave. The integral over its full length is at least half the length times its maximum (two line segments from a maximum to the endpoints prove this); the integral over the first eighth of the interval is at most one eighth the length times that maximum. Hence

    f_i(y)-f_i(x_i) <= Delta_i(u_i/8) <= Delta_i(u_i)/4 <= T0/4.

All zero-displacement and constant coordinates satisfy the same non-strict bound. The sum over the two coordinates is at most T0/2. The inner rectangle I=I_1 x I_2 is therefore contained in the *actual* range (3), strict when T0>0 in the open convention and non-strict when T0=0 in the closed convention. This proof does not approximate a curve by a halfspace or thicken a ball trace.

By four iterations of doubling, with the singleton/full-circle cases automatic,

    I_i⊂O_i,    nu_i(I_i) >= D_i^(-4) nu_i(O_i).                (4)

Thus every ball trace is covered by at most four hit groups. Each group lies in a product O of two circular intervals, and the very same ball contains an inner product I⊂O satisfying (4) coordinate by coordinate. Possible overlap at branch endpoints only helps coverage; at least one group holds one fourth of the actual mass or label count. This is the uniform local rectangle property.

## 3. Cyclic uniform ranks and the digital population net

For each circle choose a cut and an increasing generalized inverse Q_i of its angular distribution, mapping [0,1) to K_i with law nu_i under a uniform rank. At the rank zero endpoint choose the first support point. All choices can be made in the compact support. The preimage of any closed metric arc (also full circle or singleton) is a cyclic interval of ranks, possibly empty, with endpoints included or excluded as appropriate. This follows directly from monotonicity, even for marginal atoms, whose fibres are intervals. Its Lebesgue length is the arc mass. Treat [0,1) as a circle of ranks modulo one.

Consequently I_i and O_i in rank coordinates satisfy inclusion and length comparison |I_i|>=c_i|O_i| with c_i=D_i^-4. Positive-length cyclic intervals of length l contain a dyadic half-open interval D of length h in (l/8,l/4] with its closure strictly within their interiors (one may cut at a grid if full). Indeed choose the dyadic h in this range; the interval has length >=4h, so at least one whole cell and its closure lie strictly inside. This works for wrapped intervals because the dyadic cells are periodic modulo 1. Thus there is a dyadic rank rectangle D⊂I with

    |D| >= a0 |O|,  a0=c_1 c_2/64,                          (5)

and each O_i can be covered by a bounded number of cells at the single dyadic depth of D_i, within bounded cyclic index distance of D_i. More explicitly len(O_i)<=8 len(D_i)/c_i, and its cyclic interval contains D_i. Taking all cells whose cyclic index is within J_i=ceil(8/c_i)+3 of that of D_i suffices, including endpoints. Denote the product of these cell neighborhoods by W(D), so O⊂W(D) and |W(D)|<=C0 |D|. This is a deterministic rank rectangle neighborhood (possibly whole in one coordinate), with constants independent of the query and length.

For mass threshold 1/R, a heavy range has a hit group of measure >=1/(4R), hence |O|>=1/(4R) and D as above with area at least a0/(4R). Choose L so 2^L >=4R/a0 and 2^L<8R/a0 except rounding at R small. The reverse-bit digital net of 2^L rank points

    ((j+1/2)2^-L, (rev_L(j)+1/2)2^-L), 0<=j<2^L,

has exactly 2^(L-p-q) points in every dyadic rectangle with side depths p,q and p+q<=L: the leading p bits of j and the trailing q bits are fixed independently. It hits D. Map the net through Q_1,Q_2 and F. The result lies in supp(mu), has at most 2^L=O_D(R) points, and hits the original physical ball. The proof works for finite and atomic product laws; it is not a weak net in the ambient space.

## 4. A deterministic empirical repair scheme on one prefix window

Couple samples through iid ranks U_j uniformly distributed on [0,1)^2 and map to physical points. With probability one no sample rank coordinate is a dyadic boundary; this is a countable null exception independent of the ranges. Other rank interval endpoints remain exact (a range may be chosen through a sample). Dyadic covers below include all actual labels even at nondyadic endpoints; inner cells are strictly interior.

Fix integers M>=1, K>=1 with K<=2M, and consider all prefixes M<=N<=2M and all k satisfying K<=k<2K, k<=N. We may assume K exceeds a fixed constant depending on a0 and the absolute constants; small K will be treated separately in (1). Set a small absolute alpha>0, say alpha=10^-5. Define

    L = floor(log_2(M/(4 alpha K))).
    L' = floor(log_2(M/(a0 alpha K))).

These are nonnegative for K<=2M. All dyadic rank rectangles at total depth ell have area 2^-ell, and there are (ell+1)2^ell such rectangles, summed over the possible split depths.

The first repair set Hsmall consists of all labels in prefix 2M lying in any depth-total L cell whose occupancy in prefix 2M is at least K/36. A cyclic rectangle O with |O|<=alpha K/M can be covered by at most nine such depth-total L cells all of one split. To see this, for positive side lengths choose p_i=floor(log_2(1/len O_i)), giving cell lengths >=len O_i and less than twice those lengths except length one. Their sum p_1+p_2 >=log_2(1/|O|)-2>=L. If either side is degenerate, choose its depth as large as needed (the rank preimage might be a singleton or empty); if empty there is no hit group. Reduce the nonnegative depths to sum L. Each cyclic interval of length at most its cell length intersects at most three of those cells (two suffice off endpoints), so nine covers the product. A group with >=k/4>=K/4 sample hits in such an O has at least K/36 among one covering cell. These labels in prefix N are covered by Hsmall.

The second repair set Hlarge consists of all labels in prefix 2M lying in W(D) for any dyadic rectangle D of total depth ell<=L' whose occupancy in prefix M is less than (M |D|)/2. These W(D) are the deterministic padded neighborhoods from section 3, defined for every D regardless of which query it might certify.

Consider now a heavy actual ball, with a group having >=k/4 hits and O as in section 2. If |O|<=alpha K/M, Hsmall∩prefix N hits it. Otherwise D⊂I⊂ball as in (5) has area >=a0 |O|>a0 alpha K/M, hence total depth ell<=L'. If its prefix M occupancy is below M|D|/2, O⊂W(D) and Hlarge∩prefix N contains its group hits. If not, the ball contains a genuine dyadic rectangle D with at least a0 alpha K/2 labels in prefix N.

To cover this last case choose a strong net of rank labels for all ordinary planar axis-parallel rectangles at integer threshold m=floor(a0 alpha K/2), which is >=1 and >=a0 alpha K/4 when K is above the fixed constant. The theorem of Aronov, Ezra, Sharir (SIAM J. Comput. 39(7), 2010, DOI 10.1137/090762968, primary text https://www.math.tau.ac.il/~michas/epsrect.pdf) gives size

    O( (N/m) [1+ln ln(3+N/m)] )
      = O_D( (N/k) [1+ln ln(3+N/k)] ).

The theorem is for strong nets of arbitrary finite point sets; our rank pairs are distinct almost surely. Half-open vs closed rectangles on finitely many labels can be adjusted by boundary shifts: no rank lies on a dyadic boundary and only D cells are needed. The net is a subset of prefix N, mapped to physical labels, not an externally chosen rank point. Combining it with (Hsmall union Hlarge) restricted to prefix N gives a valid actual-ball strong net for every k in the window, both conventions at once.

## 5. Expected repair size and almost-sure joint prefix control

The first repair set overcounts by summing occupancy of every qualifying cell. For each depth-total L cell of area p=2^-L we have p<=8 alpha K/M, hence X=its occupancy in prefix 2M has mean <=16 alpha K and threshold K/36. We use standard binomial Chernoff bounds. For K above an absolute constant,

    E[X 1_(X>=K/36)]
       = 2M p Pr(Bin(2M-1,p)>=ceil(K/36)-1)
       <= 2M p exp(-c_s K)

with c_s>0 absolute, since 16 alpha is much smaller than 1/36. Sum over the (L+1)2^L cells to obtain

    E|Hsmall| <= 2M (L+1) exp(-c_s K).                          (6)

For the second repair set, let D have area p at total depth ell<=L'. Thus M p>=a0 alpha K, which exceeds a fixed absolute constant for sufficiently large K. Let E_D be the event that its first M count is below M p/2. Chernoff gives Pr(E_D)<=exp(-c_1 M p). For the labels among M+1,...,2M, independence yields expected count in W(D) times 1_(E_D) <=M |W(D)| exp(-c_1 M p). For each first-prefix label, condition on that particular rank. Removing it leaves Bin(M-1,p) for D, and E_D implies this leave-one-out count is below M p/2 regardless of the conditioned rank. For M p>=4 and M sufficiently large the probability is <=exp(-c_2 M p), for an absolute c_2>0 (one may use mean (M-1)p and a fixed multiplicative gap after excluding small M). Therefore the contribution of all first M labels is again at most M |W(D)| exp(-c_2 M p). No independence between overlapping D or W(D) is required. Since |W(D)|<=C0 p, we obtain

    E[ |W(D)∩prefix(2M)| 1_(E_D) ] <= C M p exp(-c M p).

Sum over ell=0,...,L' and all split depths:

    E|Hlarge| <= C M (L'+1)² exp(-c a0 alpha K).                 (7)

In particular L,L'=O_D(1+ln(2+M/K)). From (6),(7),

    E (|Hsmall|+|Hlarge|)
      <= C_D M [1+ln(2+M/K)]² exp(-c_D K).                     (8)

Taking M=N,K=k proves the asserted one-window expectation estimate (2), combined with the rectangle net and ordinary rounding. For each dyadic M=2^j choose every dyadic K=2^i<=2M with K>=delta ln M, for a fixed delta>0. Define Rw=M/K (possibly between 1/2 and 1 in the largest bin). Normalize repair by

    A_w = (M/K) [1+ln(2+M/K)].

By (8) the expectation of the normalized repair is bounded by

    C_D K [1+ln(2+M/K)] exp(-c_D K).

For K>=delta ln M, this is <=C_D(1+j) exp(-c_D delta ln M/2) for sufficiently large j; the factor K is absorbed in half the exponential. Markov with threshold M^(-c_D delta/4), followed by a union bound over O(j) dyadic K, gives a summable failure probability over j. Borel–Cantelli proves that almost surely, eventually for all these windows, repair/A_w->0 uniformly.

For arbitrary N large choose M=2^floor(log_2 N) and K=2^floor(log_2 k). Then M<=N<2M, K<=k<2K, and M/K lies between (N/k)/2 and 2(N/k). For k>=2 delta ln M, the dyadic K satisfies K>=delta ln M. The constructed net gives

    tau_k(X_N) <= C_D R [1+ln ln(3+R)] + o(R [1+ln(2+R)]),

uniformly over such k, where R=N/k and the little-o tends to zero with N for this fixed delta. Dividing by R ln R at R>=R0>1 and letting first N and then R0 tend to infinity gives zero in this regime.

For k<2 delta ln M, use all N labels. Its normalized size is k/ln(N/k). The maximum over this regime is at most

    2 delta ln M / (ln M - ln(2 delta ln M)) -> 2 delta.

Apply the almost-sure conclusions simultaneously for a countable sequence delta decreasing to zero, establishing (1). This explicitly includes k near ln N and all slowly or rapidly growing R. It imposes no smoothness or nonatomic requirement on the marginal laws, and never infers empirical regularity by simply replacing population mass with label count.

## 6. Relation to the geometric open problem and earlier results

The separation in section 2 is specific to separable spherical caps, but the rank-transfer proof is independent of the geometric source. It gives a reusable criterion for empirical sublogarithmic strong nets: every range is covered by a fixed number of groups, each inside an outer product rectangle, with a true inner rectangle contained in the same range and coordinatewise comparable, local within the outer rectangle. The proof requires neither a uniform global density nor a minimum scale of clearance. It also applies to known orthogonal-product distance models whenever this same geometric property has been established, including older independent product-population bounds; those population ingredients are not claimed as new if already in the project. The new application here is to genuine R³ ball traces on stereographic orthogonal circle products, and the new empirical transfer manages the sparse critical windows explicitly.

In particular take both marginals to be the fair deleted-digit base-b Cantor law mapped to small circle arcs; the circle parametrizations are analytic and have bounded derivative and inverse derivative on those arcs, so these measures are doubling. A simple proof: the b-adic cylinders of a fixed level have equal masses, controlled separation and diameters, and a ball at a radius between consecutive levels centered on support contains the entire sufficiently deep cylinder through its center while meeting only a bounded number of shallower cylinders. Bilipschitz change of coordinate changes the doubling constant by a fixed number of iterations. Hence this verifies both the one-sided projected-torus population and iid predictions for a truly nonplanar analytic embedding of the product. The earlier full logarithmic shell constructions can operate on nonumbilic analytic patches but use two simultaneous spherical boundaries; neither their existence nor this one-sided result resolves arbitrary analytic embeddings or free C1/C2. No claim about a common full-dimensional hard stock is made.

Exact controls are independent of the proof: rational stereographic points and actual ball powers, branch selection/inner cone verification by exact chord squares, circular rank interval and digital cell controls. All empirical probability conclusions rest on the preceding proof, not on simulated convergence.
