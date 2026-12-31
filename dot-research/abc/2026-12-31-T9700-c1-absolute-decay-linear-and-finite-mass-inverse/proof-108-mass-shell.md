# Mass-quantile shell averaging removes the loglog penalty: linear nets under absolute decay without doubling

This replaces the shifted-grid boundary-tolerance argument of 107 by a sharper exact mass-quantile argument. The geometric layer theorem for absolutely decaying measures and the Poisson local cost argument of 107 are used unchanged. In particular no further assumption about ordinary upper doubling is made.

## 1. Statement

For every compact probability μ in fixed dimension d≥2 satisfying uniform absolute hyperplane decay
\[
 \mu(B(x,r)\cap H^{(\epsilon r)})
 \le C\epsilon^\alpha\mu(B(x,r))
\]
for all support centers x, 0<r≤r₀, affine hyperplanes H and ε>0, the true ordinary open-ball strong-net bounds improve to
\[
 H(\mu,R)\le C_\mu R\quad(R\ge1),
 \qquad
 \tau_k(P_N)\le C_\mu\,N/k
\]
almost surely for every sufficiently large prefix of one iid sequence simultaneously for all integer 1≤k≤N. The net consists of actual support points/labels; queries have arbitrary centers and radii. No Federer/doubling, Ahlfors regularity or matched support cover is required. This does not assert a lower Θ(R) for every such measure without doubling (the earlier 104 supplied that lower in the doubling case).

The theorem is a fixed-law linear upper, not a solution of the unrestricted finite C1/C2/C3 questions. It uses the convex and semiconcave boundary layer theorem of 107 Sections 2–5: in a band block of scale r (with encompassing ball mass m), the residual strip around an actual lower sphere envelope of mesh h has true mass≤C m(h/r)^κ without doubling. With mass ratio z=Rm≥1 choose \(h=r z^{-1/(2(d-1))}\). A family of exact μ-mass 1/R member balls then has local union mass ≤C m z^(-ω) and local VC net cost ≤\(CRm z^{-\omega}(1+\ln z)\) for some κ,ω>0. For actual exact-k empirical balls the atlas selects ≤C√z genuine member balls plus ≤C√z fixed grid cells of true aggregate mass≤C m z^(−κ/(2(d−1))). These local statements and the corresponding uniform all-prefix Poisson group estimates of 107 are unchanged; only their summation is sharpened here.

## 2. Reverse doubling and true mass quantiles

Directly from absolute decay by using a hyperplane through every support center, we have atomlessness, a uniform ambient upper μ(B(x,t))≤C' t^α for small t, and reverse doubling at a fixed scale multiplier:
\[
 \mu(B(x,2^{-J_0}r))\le\tfrac12\mu(B(x,r))
 \quad (x\in\operatorname{supp}\mu,\ 0<r\le r_0)
 \tag{1}
\]
for some positive integer J₀. By the convex-boundary null lemma of 107 Section 3, every ordinary sphere has zero μ-mass. Thus for any support center x the function \(r\mapsto\mu(B(x,r))\) is continuous, starts at zero, and reaches one on large r.

For any mass level p∈(0,1], define its first radius
\[
 a(x,p)=\inf\{r>0:\mu(B(x,r))\ge p\}.
\]
It is positive and finite, and by continuity \(\mu(B(x,a(x,p)))=p\). No upper bound on how quickly the local mass may grow is assumed. Write \(L=2^{2J_0}\). If \(La(x,p)\le r_0\), two uses of (1), at the larger radii \(2^{J_0}a,La\), imply
\[
 \mu(B(x,La(x,p)))\ge4p .
 \tag{2}
\]
If this condition were impossible because 4p>1, the alternative \(La>r_0\) is forced, which will just mean a fixed finite number of contributing physical radius scales. This also covers p=1. The proof uses true mass quantiles; no jump in the empirical mass counts is invoked here.

## 3. Random lattice-centered shell averaging per mass bucket

As in 107, normalize support diameter≤1 and use dyadic radii r=2^(−j), j=1,2,..., plus a terminal band of radius≥1. At each r let the coarse lattice mesh be \(\ell=r/K_d\) and its shift U_r uniform in one fundamental cell. Around each occupied coarse cell Q of this shifted grid take the fixed enlarged block containing any radius-band trace hitting Q, and a deterministic encompassing **lattice-centered** ball
\[
 D_Q=B(\xi_Q,C_d r)
\]
with center \(\xi_Q\) the geometric coarse-cell center, radius a fixed dimensional multiple of r. It is essential here that its center is fixed by the lattice shift, not chosen as an arbitrary occupied support point. Choose C_d large enough to contain all local charts, strip-grid cells and spatial enlargements in 107's layer argument. Set \(m_Q=\mu(D_Q)\) and \(z_Q=Rm_Q\). The chosen auxiliary shift does not alter actual ball geometry or support. At each fixed scale, all occupied Q are a subset of the full shifted lattice; lattice centers for unoccupied cells may be counted when bounding expectations.

Fix any support point x and an integer mass-ratio bucket v. Put \(p=2^v/R\) and focus on incidences x∈D_Q with z_Q∈[2^v,2^{v+1}), equivalently p≤m_Q<2p. If p>1 none occur. If p≤1 let a=a(x,p). Since \(D_Q\subset B(x,2C_d r)\), such an incidence implies
\[
 r\ge a/(2C_d).
 \tag{3}
\]
There are two cases.

* If La>r₀, (3) forces \(r>r_0/(2C_dL)\). There are only a fixed finite number (depending on the law and d) of such dyadic physical scales r≤1. At each, the number of D_Q containing a given x is at most a dimensional constant by lattice spacing. Hence the incidence sum in this mass bucket is uniformly bounded.
* If La≤r₀, equation (2) holds. Were x at distance at least La from the complement of D_Q, then the open ball B(x,La) would be contained in D_Q, including the equality-of-boundary-distance case. This would imply \(m_Q\ge4p\), contradicting m_Q<2p. So every incidence in this bucket requires \(x\) to be in the inner shell of D_Q of thickness La. Equivalently the lattice center lies in
\[
 C_d r-La<|\xi_Q-x|< C_d r
\]
with the lower inequality void when the thickness exceeds the ball radius. Under uniform shift U_r, the expected number of **all** lattice centers in that shell is its ambient volume divided by \((r/K_d)^d\). It is bounded by \(C'_d\min\{1,La/r\}\), by the elementary difference of ball volumes. This estimate remains valid for adaptive occupation of cells or selection by mass m_Q since we bounded all shell centers, not only those selected. Using (3), sum over admissible dyadic radii:
\[
 \sum_{\substack{r=2^{-j}\\ r\ge a/(2C_d)}}
       \min(1,La/r)\le C_{d,L}.
 \tag{4}
\]
Indeed the range a/(2C_d)≤r≤La contains only \(O(1+\ln(2C_dL))\) dyadic scales, and for r>La the remaining terms form one geometric series. If La>1 the same bound is immediate with the truncated domain r≤1. The constant is independent of a,x,p,R. No positive minimum quantile radius uniform over p is needed.

We have proved
\[
 \mathbb E_{U}\#\{(r,Q):x\in D_Q,\ 2^v\le Rm_Q<2^{v+1}\}\le C_\mu
 \tag{5}
\]
uniformly in x,R,v. This is stronger than the deterministic deep-placement bound from 107: the required proximity to the boundary is not a freely chosen tolerance δr, but exactly the first local mass scale La(x,p). Large physical scales r compared with this quantile incur a geometrically small shell probability, while those below its constant multiple are impossible or only boundedly many.

## 4. Constant mass-weight sum for all needed local costs

Let W≥0 be any weight whose dyadic envelopes \(w_v=\sup_{2^v\le z<2^{v+1}}W(z)\) are summable over all integers v. Define W(0)=0 if needed. By integrating over x and using (5), Fubini/Tonelli gives
\[
 \begin{split}
 \mathbb E_{U}\sum_{r,Q} m_Q W(Rm_Q)
 &=\int \mathbb E_{U}\sum_{r,Q:x\in D_Q}W(Rm_Q)\,d\mu(x)\\
 &\le C_\mu \sum_{v\in\mathbb Z}w_v.
 \end{split}
 \tag{6}
\]
All terms are nonnegative, so infinite physical inventories cause no interchange difficulty; for each scale compact support makes the occupied list finite. The maps from shifts to masses in D_Q are measurable by ball mass as an integral of measurable indicators, and occupation of half-open coarse cells is measurable (or, equivalently, simply sum all lattice indices and discard zero-mass D_Q; this overestimates the needed cost and avoids any occupation-measurability concern). Existence of a shift choice with sum at most a fixed multiple of (6) follows. The same bound holds for *any finite physical scale inventory*; for every N,k one may therefore fix a deterministic successful set of shifts depending only on the law, N,k before drawing labels. Independence of shifts across scales was not required, only each uniform marginal for (5). The terminal band has one block with m=1 and adds the bounded term W(R).

Use the specific weight of 107,
\[
 W(z)=z\ (0<z<1),\qquad
 W(z)=z^{-\xi}(1+\ln z)^2\ (z\ge1),\qquad
 0<\xi\le\min\{1/2,\omega,\kappa/(2(d-1))\}/2 .
\]
Its dyadic envelopes are summable. It controls all local union costs in Section 1 and all principal low/intermediate/high block terms in the empirical proof of 107. Thus those arguments can now use
\[
 \sum_{r,Q}m_Q W(Rm_Q)\le C_\mu
 \tag{7}
\]
in place of their former \(C_\mu[1+\ln\ln R]\).

## 5. Final measure and all-prefix iid consequences

For measure nets, sphere-nullity allows reduction of every heavy ball to an exact-mass ball at the same center. Assign each exact-mass radius-band member to at least one occupied coarse cell Q containing a support hit. Its whole support trace is within the local block by the radius band. The local union VC net of Section 1 costs ≤\(CRm_QW(Rm_Q)\), and empty families are skipped. Equation (7) and the separate terminal radius≥1 block give total ≤CR. True exact-mass active bands have positive lower physical radius cutoff if desired from the uniform small ambient-ball upper, or simply from the finite weight sum. Unbounded query centers/radii remain covered by the terminal atlas.

For iid, use the deterministic finite physical cutoff inventory from 107 Section 8 (uniform \(\mu(B)\le C t^\alpha\) implies minimum pair separation at least N^(−A) eventually almost surely). The case k=1 is trivial; for k≥2 every exact-k prefix ball is within the inventory. Fix the shifts satisfying (7) for each N,k before sampling. On each coarse block use the same Poisson bounds as 107: low z<a rare-overfull moment log≤C N m_Q z_Q, intermediate a≤z<1 log≤C_a N m_Q, high z≥1 adaptive actual strip count maximum with log moment ≤\(C[\sqrt z(1+\ln z)+N m_Q z^{-\kappa/(2(d-1))}]\), plus the whole-block convex log residual. The candidate fine grid and statistical block remain deterministic and fixed from the chosen shifts and z. The color classes of disjoint statistical blocks at each scale are unchanged by a lattice translation. In particular multiplying the group bounds with their comparable dyadic-z log weights and summing gives O(N) principal numerator by (7), since all these weights are controlled by W. The number of physical-scale/color/mass-ratio groups is O((1+ln N)^2) as before and total additive logarithmic terms O((1+ln N)^4)=O(N). The Poisson dominance tail, group Markov bounds, and union over all k≤N are summable in N. Thus the same Borel–Cantelli proof from 107 yields simultaneous all-prefix/all-threshold empirical local net costs O(N/k), with exact-k trace reduction and all actual labels. No relative approximation condition k≥ln N occurs.

This proves the linear upper for uniformly absolutely decaying compact laws without doubling in both settings. The geometric input was the true semiconcave envelope strip estimate; the scalar summation was made possible merely by reverse doubling, atomlessness/sphere-nullity, and a first-mass-radius random shell argument. It is important that (5) uses random **lattice center** alignment—not random selection of support centers—and that its upper bound is directly uniform per dyadic mass bucket, not a cutoff depending on a fixed physical-scale tolerance. The explicit loglog bound of 107 becomes a strict weaker precursor.
