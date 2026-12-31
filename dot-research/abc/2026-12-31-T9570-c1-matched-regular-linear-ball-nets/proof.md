# A codimension-one sphere-union atlas gives linear strong nets on matched regular supports

This is an unconditional ordinary Euclidean ball upper in any fixed dimension d≥2; the new range of interest here is d=3 with a genuinely nonintegral regularity dimension 2<s<3. It uses no bounded center/radius palette, no restricted surface chart, no input bit bound and no Fourier or normalized-power assumption. It is independent of the prior volume-entropy method (main note 67) and graph-spread method (packet 99).

## 1. Statements

Let compact S⊂R^d, supp μ⊂S, where μ is a probability. After a fixed similarity assume diameter(S)≤1. Suppose there are fixed positive A,s satisfying
\[
 d-1<s\le d,\qquad
 \mu(B(x,t))\le A t^s,\qquad
 \mathcal N(S,t)\le A t^{-s}\quad(0<t\le1).
 \tag{1}
\]
The first bound is for every ambient center x. The second is the ordinary covering number of S by ambient Euclidean balls of radius t. Thus (1) is a **match** between upper mass dimension and upper support covering exponent; no lower mass assumption is needed. The bounds extend to t≥1 in a bounded interval after a constant change.

**Theorem.** For all real R≥1,
\[
 H(\mu,R)\le C_{d,s,A}R ,
 \tag{2}
\]
where H denotes the minimum cardinality of a set of actual support points meeting every ordinary open Euclidean ball of μ-mass≥1/R. If X_i are one iid sequence from μ, then almost surely every sufficiently large prefix N simultaneously for *all* integer 1≤k≤N satisfies
\[
 \tau_k(\{X_1,\ldots,X_N\})\le C_{d,s,A}\,N/k .
 \tag{3}
\]
The constant in (3) is deterministic; only the initial exceptional prefix length is random. Here τ counts strong nets made of actual sample labels, not artificial points.

If μ is compact Ahlfors s-regular for d−1<s≤d, the bounds (1) hold: the standard maximal separated support packing and lower mass bound give the covering bound. In that case (2),(3) are both sharp in order, namely Θ(R) and Θ(N/k), respectively. This adds a linear result for genuinely fractal supports with s>2 in d=3, not merely the full-dimensional s=3 case.

**Finite deterministic variant.** At a fixed threshold k of any finite distinct stock of N points, write R=N/k and t=R^(−1/s). Use its normalized empirical measure and support in diameter≤1. The same upper τ_k≤C R already follows if (1) is imposed only at radii t≤r≤1 (and up to fixed constant factors of those radii). Thus no impossible Frostman bound below the atom spacing of a finite stock is required.

No conclusion is asserted for arbitrary doubling measures, s≤d−1, or unmatched upper support-cover and mass exponents. In particular the 86/87 high-Frostman sparse hard laws need not have the matching support-cover upper, and this theorem does not contradict them.

## 2. A geometric atlas for the union of large actual balls

This lemma is uniform in the number of balls (possibly infinitely many), their centers and their radii.

**Atlas lemma.** If 0<t≤r≤2, partition the ambient space into half-open cubes of side r/K_d, for a sufficiently large fixed dimensional K_d. Let S be any compact set and q_r the number of these cubes meeting S. Let F be any family of ordinary open balls of radius at least r. Then
\[
 S\cap\bigcup_{B\in F} B
 \ \subseteq\
   \bigcup_{i=1}^M B_i\ \cup\ \bigcup_{\ell=1}^M Q_\ell^t ,
 \qquad M\le C_d q_r(r/t)^{d-1}.
 \tag{4}
\]
The B_i are members of F (not enlarged, artificial or limiting balls); Q_l^t are ordinary half-open cells of one fixed ambient grid of side t. Duplicates on either list can be omitted, and harmless padding equalizes the two lengths. One may keep only grid cells meeting S. No bound on upper radii occurs in (4).

Proof. Fix one closed version of a coarse cube Q of side l=r/K_d, restricting attention to balls containing at least one point of S in its half-open version. If one of these balls contains the whole closed Q, select it and finish this cube. Otherwise every relevant ball meets the closed Q in its boundary: join one interior point in Q to a point not in the ball in that convex Q and use continuity of the power. For each such ball choose a boundary point x₀ in the closed Q. Let the inward unit normal be n=(c−x₀)/ρ for center c and radius ρ≥r. Choose one signed standard coordinate axis e with n·e≥1/√d. Assign the ball to this one of 2d orientation classes; any assignment with this property suffices.

In the oriented split x=(v,z), v∈R^(d−1), z along e, the local sphere boundary is the lower graph
\[
 f_B(v)=c_z-\sqrt{\rho^2-|v-c_v|^2}.
 \tag{5}
\]
At v₀ corresponding to x₀ the square under the root is at least ρ²/d, and c_z−z₀≥ρ/√d. For any projected v of the closed Q, |v−v₀|≤√d l. The change in |v−c_v|² is at most \(2\rho\sqrt d\,l+d l^2\), which is less than \(\rho^2/(2d)\) for a fixed sufficiently large K_d since l≤ρ/K_d. Thus the square root is positive and at least \(\rho/\sqrt{2d}\) throughout this projection. Also the other sheet \(c_z+\sqrt{\rho^2-|v-c_v|^2}\) lies above the entire vertical extent of the closed Q, since already c_z≥z₀+ρ/√d and all vertical coordinates in Q differ from z₀ by at most l. Membership in B on Q is therefore precisely z>f_B(v). The gradient norm on the full projected rectangle is at most \(\sqrt{2d}\) (increase this constant if desired), by the derivative formula and \(|v-c_v|≤\rho\). This estimate is uniform even if ρ is arbitrarily large. As f_B(v₀)=z₀ within Q, all these graphs are uniformly bounded on its projection by its vertical origin plus O_d(l).

In one nonempty orientation class let \(f(v)=\inf_B f_B(v)\). The uniform bound makes it a finite function, and the uniform Lipschitz bounds imply it is Lipschitz with the same bound. Partition the projected coarse cube by a (d−1)-dimensional grid of side t (with clipped edge rectangles, or a single cell when t≥l). In each nonempty projected cell choose an actual point v_* in it and an actual member B_* of the orientation class with
\(f_{B_*}(v_*)\le f(v_*)+t\).
This is possible by the definition of infimum, regardless of whether it is attained. For every v in that cell,
\[
 f(v)\le f_{B_*}(v)\le f(v)+C_d t.
 \tag{6}
\]
Also both graphs differ from f(v_*) there by bounded multiples of t on the appropriate sides. Any x in the union of the original balls of this class and in Q has z>f(v). If it is not inside its selected B_*, then z≤f_{B_*}(v), hence lies in a vertical strip around the constant reference height f(v_*) of thickness O_d(t). Such a strip over one projected cell is covered by at most C_d cells of the fixed full ambient t-grid, since the signed coordinate axes used for the projection are coordinate axes of that grid up to permutation/sign. This covering includes half-open cell boundaries and projected edge clipping; each coordinate interval of length O_d(t) meets O_d(1) such cells. No translated fine grid per ball is needed. The number of projected cells is \(O_d((1+l/t)^{d-1})=O_d((r/t)^{d-1})\) since r≥t. Sum over the 2d orientation classes and q_r coarse cubes, adding at most one selected whole-cover ball per relevant cube from the earlier case. This proves (4).

Observe that the strip is around the **lower envelope of real sphere sheets**, not around each original sphere separately. It is this shared codimension-one strip that makes the number independent of how many balls were supplied. Exact open membership and strict approximation in (6) leave all possible equality issues within the strip.

## 3. Small-mass union estimate and deterministic linear strong nets

Under (1), every grid of side u has at most C u^(−s) occupied cells (for u≤2), since each radius-u support covering ball meets O_d(1) grid cells. Every fine t-cell has mass at most C t^s by the ambient mass estimate. Thus if all members of F have mass≤η, use (4) with t=η^(1/s) and t≤r≤2:
\[
 \mu\!\left(\bigcup_{B\in F}B\right)
 \le C r^{d-1-s}t^{-(d-1)}(\eta+t^s)
 \le C(t/r)^{s-d+1}.
 \tag{7}
\]
Here the union of open balls is open and measurable even for an arbitrary family. Only genuine original balls of individually small mass were used for the covering. Equation (7) is the new geometric mechanism; put α=s−d+1>0.

Take η=1/R and t=R^(−1/s). A single fixed Euclidean sphere has μ-mass zero, since covering it by O_ρ(h^(−(d−1))) h-balls and applying (1) bounds its mass by O_ρ(h^α)→0. Atoms also have zero mass. Therefore for any heavy ordinary ball, shrinking its radius at its own fixed center continuously down to zero mass yields an ordinary open ball of mass exactly η and contained in the original. It suffices to hit all balls of exact mass η.

Partition these exact-mass balls by radius:
- small radii ρ<t;
- dyadic bands r_j=2^j t≤ρ<2r_j for j=0,...,J−1, where J is the first integer with r_J≥1;
- one terminal band ρ≥r_J, with 1≤r_J<2 (when t=1 take J=0).

For each middle band let U_j be the union of its balls, intersected with the support when appropriate. Applying (7) to this family gives
\[
 \mu(U_j)\le C2^{-\alpha j}
 \tag{8}
\]
for all middle bands and the terminal one j=J. Note that the terminal uses only the lower radius r_J and not any upper radius.

We use the usual bounded-VC strong-net theorem on restrictions of the ordinary ball class. In dimension d there is a constant C_d such that a probability space restricted to a measurable set of mass w≥η has a set of actual support points of size at most \(C_d(w/\eta)(1+\ln(w/\eta))\) hitting every ball trace in that restriction of mass≥η. For a finite nonempty restriction the analogous statement is \(C_d(m/k)(1+\ln(m/k))\) when m≥k. When the restriction has smaller mass/count, no points are needed. In the measure case conditional iid sampling in the actual restricted set may be used, so the chosen points are in that set and in the original support. The VC dimension of Euclidean balls is bounded by d+2 by lifting, and all open ranges are measurable; this standard theorem applies equally to ball traces on a restricted set.

For band j<J take the coarse grid of side r_j/K_d. Around each occupied coarse cell Q form a fixed block T_Q of that cell and all the surrounding cells within sup-norm index distance L_d=ceil(5K_d)+2. Each block has diameter O_d(r_j), each point belongs to at most (2L_d+1)^d blocks, and their mass is at most C r_j^s. Every ball of this band containing a support point in Q has its entire support trace in T_Q: the distance between any two points of that ball is <4r_j. In each T_Q restrict further to U_j; take a local VC strong net of threshold η for this intersection. For w_Q=μ(T_Q∩U_j) the local cost when w_Q≥η is at most
\[
 C_d R w_Q(1+\ln(Rw_Q))
 \le C R w_Q(1+j)
\]
because \(Rw_Q\le C Rr_j^s=C2^{sj}\). (Use zero local cost when w_Q<η.) The resulting union hits every exact-mass ball in this band because it is itself among the defining balls of U_j and its whole support trace is in one block. Bounded block overlap gives sum of all w_Q≤C_d μ(U_j). Thus the band cost is at most
\[
 CR(1+j)2^{-\alpha j}.
 \tag{9}
\]
The small-radius family is handled by exactly these blocks at scale t with the full support rather than U_j; R μ(T_Q)≤C, so its total cost is ≤CR. For the terminal large-radius family j=J take just the whole compact support as one block, restricted to U_J; any exact-mass trace is inside, and the same bound (9) follows since \(R\le2^{sJ}\). This covers genuinely unbounded radii and centers.

The sum \(\sum_{j\ge0}(1+j)2^{-\alpha j}\) is finite precisely for α>0. Adding the small-radius cost proves (2).

For the finite deterministic variant, first reduce any k-heavy ball on the finite stock to a real ball whose trace is exactly k and is a subset of the original trace. To see this, shrink the original radius a sufficiently small amount preserving all its inside signs and making outsiders strictly outside. Perturb its center by a sufficiently small amount avoiding the finitely many pair-equidistance planes while retaining its strict signs, then choose a radius between the k-th and (k+1)-st distances if more than k points are present. For k equal to the original trace size one may keep that trace. No physical containment of the smaller ball in the original is needed because the trace is a subset. The atlas works with normalized counts and all these exact-k traces, regardless of sphere boundary atoms elsewhere. The subsequent argument uses the mass/cover bounds only at t and larger radii (up to constant factors), and now all local nets consist of actual labels. This proves the stated deterministic variant.

## 4. Random data: simultaneous actual small-ball unions without relative approximation

A naive use of a relative approximation for μ would only cover k≥C ln N; a separate argument is needed below that threshold, and also for arbitrarily slow divergent N/k. We work directly on the finite actual traces.

Fix N≥2, integer k∈[1,N], R=N/k and t=R^(−1/s). The geometry, grids and their occupied cells (meaning meeting the deterministic support S) are fixed from N,k, not from sample outcome. The iid stock points are distinct almost surely by atomlessness. Use the exact-k trace reduction and the same radius bands as in Section 3; denote \(V_j=P_N\cap U_j\) where now U_j is the union of all actual radius-band balls with **exactly k sample labels**, and \(u_j=|V_j|\). It is not claimed that those balls have small true μ-mass. Rather apply atlas (4) to this realized family. It shows that V_j is covered by at most
\[
 M_j=C R\,2^{-\alpha j}
 \tag{10}
\]
balls each with exactly k actual labels, plus at most M_j of the *fixed* t-grid cells meeting S. Integer ceilings can be absorbed in the constant: for j≤J, \(R2^{-\alpha j}\) is bounded below by a fixed positive constant and in fact is of order at least \(R^{(d-1)/s}\); d≥2. The number of all such grid cells is at most C R, and the true probability of each is at most C/R. Thus the representatives together contain at most \(C k R2^{-\alpha j}\) sample labels deterministically, while the strip cells can be treated by an occupancy bound uniform in all subsets.

Specifically take \(m=\min(q,\lceil C R2^{-\alpha j}\rceil)\) where q≤C'R is the total number of candidate t-cells, with C large enough for (10). Any set of at most m such cells can be padded to m. There are at most \(\binom{q}{m}\le \exp(m\ln(eq/m))\) choices. The logarithm of this bound is at most \(C''(1+j)R2^{-\alpha j}\): when m=q this follows from m≤ceil M_j, otherwise use q≤C'R and m≈C R2^{-αj}. For any fixed m cells the actual occupancy Z is binomial with mean at most C k m, and its exponential moment \(\mathbb E e^Z\le \exp((e-1)C k m)\). Markov followed by a union bound gives, for any fixed desired D, a constant C_D such that, with failure probability at most N^(−D), every such choice has at most
\[
 C_D\big[(k+1+j)R2^{-\alpha j}+\ln N\big]
\]
actual labels. Combining with the representative balls proves
\[
 u_j\le C_D\big[(k+1+j)R2^{-\alpha j}+\ln N\big]
 \tag{11}
\]
simultaneously for every possible realized family at that band on the occupancy event. It is crucial that we used an event uniform over strip cell choices, not a binomial concentration estimate for adaptively chosen balls. This argument includes the terminal j=J, with arbitrarily large query radii.

## 5. Random local entropy residual, valid even for k much smaller than ln N

Using a maximum cell occupancy ≤C(k2^{sj}+\ln N) would put an unnecessary loglog N into the small-band sum. Instead only pay the summed convex excess of the actual local block occupancies relative to their expected scale.

At fixed N,k,j, use the deterministic coarse blocks T_Q from Section 3 (and the one whole-support block at terminal; use index j=0 also for the small-radius family). The number \(b_j\) of blocks is at most \(C R 2^{-sj}\), except the terminal one with \(b_J=1\), still bounded by that expression after a fixed constant change. Every block has true mass \(\le C r_j^s\) by (1), or ≤1 for the terminal. Write \(m_Q\) for its actual sample occupancy, and define
\[
 K_j=C_0 k\,2^{sj}\quad(K_j\ge1)
 \tag{12}
\]
with C₀ sufficiently large, independently of N,k,j. For the small-radius family use K₀=C₀ k. The following bound holds with failure probability at most \(C_d N^{-D}+C_d e^{-cN}\), with constants uniform in N,k,j:
\[
 \sum_{T_Q} m_Q\ln_+(m_Q/K_j)\le C_D(b_j+\ln N).
 \tag{13}
\]
We set 0 ln_+(0)=0. The proof also treats high occupancy at every individual label count, without excluding duplicate cell occupancy.

To prove (13), couple the N iid labels to an auxiliary independent Poisson(2N) number of labels from an iid sequence. With probability ≥1−e^(−cN) that Poisson sample contains all N prefix labels. A family of these fixed half-open blocks can be divided into a fixed number of colors so that blocks in each color are disjoint: use coordinate index classes modulo a fixed integer larger than \(2L_d+1\). The one terminal block needs just one color. In each color the Poisson counts W_Q are independent Poisson variables of means \(\lambda_Q=2N\mu(T_Q)\le K_j/e^3\), by the choice of C₀ and the bound on the physical block radius. This inequality holds for the terminal since \(2N=2kR\le2k2^{sJ}\).

For a Poisson variable W of mean λ≤K/e³, K≥1, and integer b>K the elementary factorial bound \(b!\ge(b/e)^b\) implies
\[
 \Pr(W=b)\le(e\lambda/b)^b
 \le\exp[-b(\ln(b/K)+2)] .
\]
Consequently
\[
 \mathbb E\exp\{\tfrac12 W\ln_+(W/K)\}
 \le 1+\sum_{b>K}\exp[-b(\tfrac12\ln(b/K)+2)]
 \le 1+C e^{-cK}.
 \tag{14}
\]
This is a true exponential-moment bound for the convex residual; it is much stronger than an uncontrolled bound on the mean log count. Within a color of \(b'\) blocks multiply the independent moments, use \(\ln(1+x)\le x\), and Markov to bound the probability their residual sum exceeds \(C_D(b'+\ln N)\) by N^(−D), increasing the constant. A union bound over the fixed colors gives this for the sum over all blocks. The function \(m\mapsto m\ln_+(m/K)\) is nondecreasing for m≥0, so it bounds the original N-sample residual under the coupling. This proves (13) for that original prefix in distribution, with the additional Poisson lower-tail failure. No permanent independence of the local counts in the original multinomial sample is assumed.

Intersect all events (11),(13) for all integer k≤N and all O(1+ln R) bands of each k, including the small-radius family. Choose D≥6. The total failure probability over the N-prefix is summable in N by a finite union bound, hence Borel–Cantelli gives (11),(13) for all sufficiently large N and all k,j on one iid sequence. These events involve only counts in finitely many fixed grids, their fixed local blocks and all small subsets of their cells; no measurability assertion about an uncountable adaptive family is needed for the probability bounds. Their geometric consequences apply pointwise to every actual open-ball family.

## 6. Sum of the actual empirical local nets

On the simultaneous event just proved, let \(u_Q=|T_Q\cap V_j|\le m_Q\). A local VC net at count k on this label set has cost, when u_Q≥k, at most
\[
 {C_d\over k}u_Q(1+\ln(u_Q/k))
 \le {C\over k}
 \left[(1+j)u_Q +m_Q\ln_+(m_Q/K_j)\right].
 \tag{15}
\]
Indeed \(\ln(K_j/k)=O(1+j)\), and in the residual term use \(u_Q\le m_Q\) and monotonicity of x ln_+(x/K_j). If u_Q<k use zero net with the same upper bound. The local nets hit every actual exact-k band trace because the trace is contained in a block and in V_j. Bounded block overlap gives \(\sum_Q u_Q\le C_d u_j\). Thus by (11),(13) the total paid at this band is at most
\[
 {C\over k}\left[(1+j)\big((k+1+j)R2^{-\alpha j}+\ln N\big)
                     + R2^{-sj}+\ln N\right].
 \tag{16}
\]
For the terminal use the one-block restriction, same formula; for small radii use the full actual stock in boxes at scale t, so total u_Q≤C_d N and (13) with j=0 gives O(R+\ln N/k). These nets consist exclusively of actual sample labels.

The sum of the first terms in (16) over all bands is O(R), uniformly for k≥1, since
\[
 \sum_{j\ge0}(1+j)(1+(1+j)/k)2^{-\alpha j}<C_{d,s}.
\]
Likewise sum of \(R2^{-sj}/k\) is O(R). The remaining total is
\(O((\ln N/k)(1+\ln R)^2)=O(R)\)
uniformly, because kR=N and \((\ln N)(1+\ln R)^2/N\) is bounded for all N≥2 (indeed tends to zero uniformly since R≤N). This is valid even for k=1 and for R growing arbitrarily slowly. Therefore the union of all local nets costs ≤CR and hits every k-heavy ball via the exact-k trace reduction. This proves (3) on the single almost-sure all-event, with the same deterministic constants, not separate per-threshold probabilities.

## 7. Sharp lower for Ahlfors regular laws

If in addition μ(B(x,t))≥a t^s for all x in its support and sufficiently small t, choose a fixed C₁ such that a C₁^s≥8. For large R put r=C₁ R^(−1/s). Take a maximal support set of mutual distances ≥2r (a finite such set exists by compactness); its open r-balls are pairwise disjoint, and its closed 2r-balls cover the support by maximality. Using the upper mass bound on 3r-balls, their number is at least cR. Every one of the actual pairwise disjoint r-balls has mass≥8/R. Hence any strong 1/R-net uses ≥cR points. Bounded R costs only an adjustment of c, using a heavy ball containing the support.

For iid N-prefix with R=N/k, use this deterministic packing for each large R. Each disjoint ball has actual expected label count at least 8k. If R≥C_2 ln N, Poissonize with mean N/2 (auxiliary sample then contained in N prefix except with probability e^(−cN)). The Poisson counts in the disjoint balls are independent and have means ≥4k. Each therefore has a fixed positive probability of having at least k labels, uniformly k≥1 by Chernoff. Chernoff for their independent success indicators shows that at least c'R of these actual balls are k-heavy except with probability e^(−c''R)+e^(−cN), at most N^(−5) for large enough fixed C₂. The number of packed balls is at most R/8 because they are disjoint with mass≥8/R, so no arbitrarily large family is used. If R<C₂ ln N but still above the fixed large-R cutoff, then k≥N/(C₂ ln N), and direct binomial Chernoff plus union over at most R ball counts makes them all k-heavy except with probability at most N^(−5) for large N. This family of disjoint balls forces at least as many chosen actual labels. Union over all k,N and Borel–Cantelli as before gives the almost-sure eventual lower for every prefix and threshold. Bounded R again uses the trivial lower 1. This proves the order sharpness for Ahlfors regular laws without any assumptions on a specific construction sequence.

## 8. Provenance and scope

The proof is a physical radius-band localization coupled with a shared Lipschitz envelope for an entire low-mass query family. The point is not ordinary metric covering nets (which do not hit arbitrary heavy range traces) or assuming query centers lie in the support. The auxiliary grid only pays for the residual complement of actual member balls; final hitting points are always chosen from the support or the actual finite labels. The small-radius and unbounded terminal cases are both included. The geometric exponent s−(d−1)>0 is essential to this summation; no result at codimension one is inferred.

Main at commit 30ca744ce3251170cdd352cbbcd6df7faa92c2836cbc3391988700bebf6b69ff explicitly has volume entropy upper in notes/67_entropy_ball_nets.md (blob 240c1df1db88d5876c83d66832fd2a936b0efb23518396152f219cb58123066b), spread upper in notes/68_spread_ball_nets.md (blob db7d2b3991de00017fa6f0d01724879ce7c6781dd94b8e16f11ba4e284863320), and random density/precision statements in paper/geometric-transversals/chapters/11-random-blocks.tex (blob de24fb4ae88d7f699d669e60d5ef37e0316d4169f7e3667acabb56246374ddf4). Those supply related ambient full-dimensional estimates; no matching s-Frostman / s-cover linear all-radius statement for fractal s>d−1 was found in those directly checked sources or the main geometry-frontiers index. Public searches for strong epsilon-nets plus Ahlfors/Frostman/doubling measures encountered ordinary metric epsilon-nets and the general range-space Alexander-capacity framework (Kupavskii–Zhivotovskiy, "When are epsilon-nets small?", https://arxiv.org/abs/1711.10414), not an identified existing matched fractal-regularity result with the same conclusions. This limited search does not certify literature novelty universally. The elementary VC theorem, Poissonization and Lipschitz graph operations are standard; the specific atlas and summable mass-radius localization are derived here. Free C1/C2/C3 and the unmatched/Frostman-only situation remain open.
