# Geodesic Latschev theorem for p-metric thickenings, every finite p>1

## Theorem (ordinary compact Riemannian target)

Let M be a nonempty compact connected smooth Riemannian manifold without boundary, with its intrinsic geodesic distance. Fix 1<p<∞. There is r_0(M,p)>0 so that for every 0<r≤r_0(M,p) there is δ_0(M,p,r)>0 with the following property:

If X is any nonempty totally bounded metric space and d_GH(X,M)<δ_0, then its actual p-Vietoris–Rips and intrinsic p-Čech metric thickenings at radius r are each homotopy equivalent to M. This holds for strict and closed threshold conventions and for all Radon or only finitely supported probabilities. The equivalences use the same maps for the two families and conventions, and preserve finite support in the probability homotopies. X can be incomplete, non-Riemannian, and need not have any negative-type property.

For a connected zero-dimensional M (a point), choose δ so diam X<r, then all probabilities are admitted and the conclusion is immediate. Below assume M has positive dimension.

This is the direct ordinary-geodesic finite-p>1 Latschev analogue. Together with the separate p=1 counterexample for arbitrary small fixed radius on a geodesic circle and the p∞ positive transfer of the ordinary Latschev theorem, it gives the classical-style answer for all finite p, and for strict VR at p=∞ (positive for p>1; negative in general at p=1). The Čech∞ and closed ∞ variants are not asserted by that transfer.

## 1. Fixed coordinate and convexity constants

We use elementary standard compact Riemannian facts:

(a) M admits a smooth embedding F:M→R^D (Whitney). Its image has some positive reach τ as a compact smooth submanifold. For constants 0<c≤C<∞,
  c d_M(a,b) ≤ ||F(a)−F(b)|| ≤ C d_M(a,b)   for all a,b∈M.
The upper bound follows from bounded derivative and path length; for the lower, the immersion derivative has positive minimum singular value uniformly on M and gives a local lower ratio in small charts, while pairs bounded away from the diagonal have a positive chord minimum by compactness and injectivity. Increasing C if needed, take C≥1.

(b) For every λ>0 sufficiently small there exists R>0 such that for every q∈M the normal chart at q is defined on the tangent ball of radius at least 3R, and for a,b∈B_M(q,R),
  (1−λ)||log_q a−log_q b|| ≤ d_M(a,b) ≤ (1+λ)||log_q a−log_q b||.
Indeed the positive injectivity radius and compactness give a uniform chart radius and metric tensor arbitrarily close to Euclidean on a small tangent ball. The upper estimate uses the straight tangent segment. A minimizing geodesic between the two points has length at most 2R by the route through q, so cannot leave B_M(q,3R) (leaving costs at least 4R from the two endpoints); the lower metric tensor bound applies along it. All log and exp maps in these domains depend smoothly on base point and tangent data.

(c) The p-power strict Jensen gaps from the preceding all-p>1 chordal packet T16350 apply in every tangent Euclidean vector space. Explicitly for centered W of p-moment P>0 and an independent copy W',
  E||W−W'||^p ≥(1+c_V)P,
and for fixed z,
  E||z+W||^p ≥ ||z||^p+c_p P                                      (p≥2),
  E||z+W||^p ≥ ||z||^p+c_p P^{2/p}/(||z||+P^{1/p})^{2−p}           (1<p<2).
Here c_p=p8^{−(p−1)} for p≥2, c_p=p(p−1)/2 for p<2, and c_V=c_p or c_p 2^{p−2} respectively. These follow by integrating the Euclidean Hessian of ||·||^p (regularized if p<2) and Hölder; the complete dimension-free proof is in that packet.

Put κ=2^{−p}. Let c_C=c_p κ for p≥2, or c_p κ^{2/p}/5^{2−p} for p<2. Choose η∈(0,.01) and ζ∈(0,1), depending only on p, so small that η<c_C/8 and each of the following three quantities is strictly less than 1−η:
  (1+η)[((1+2η)/(1+c_V))^{1/p}+ζ]^p + η,
  (1+η)(1/2+ζ)^p + η,
  (1+η)[(1−c_C/2)^{1/p}+ζ]^p + η.                              (G)
Such choices exist because at η=ζ=0 all left sides are strictly less than one. Choose λ>0 in (b) so  (1+λ)^p≤1+η and (1−λ)^{−p}≤1+η, then choose R accordingly.

Fix a local ambient cutoff radius ρ>0 with ρ/c<R/10. All these choices are independent of the eventual r and X.

## 2. Approximate coordinate maps and section from GH correspondence

Take δ>d_GH(X,M) sufficiently small, with further inequalities below. A correspondence of distortion <2δ exists. Choose a finite δ-net {a_i} in M and representatives x_i∈X paired to a_i. The balls B_X(x_i,4δ) cover X, as every point matches a point of M within δ of a_i. Choose finite continuous partition {φ_i} subordinate to these balls. Define
  f(x)=∑ φ_i(x) F(a_i).
For every matched a∈M, if φ_i(x)>0 then d_M(a_i,a)<6δ. Hence
  ||f(x)−F(a)||≤a_err:=6Cδ.
In particular for paired a,b of x,y,
  ||f(x)−f(y)||≤C d_X(x,y)+14Cδ,
and with any actual matched b for y,
  ||f(x)−F(b)||≤C d_X(x,y)+8Cδ.                               (A)
Choose similarly a partition {λ_i} on M subordinate to B_M(a_i,2δ), and define
  s(z)=∑ λ_i(z)δ_{x_i}.
This is a continuous finite-support probability map. Its support has actual diameter <6δ, so lies in both strict thickenings as soon as 6δ<r.

All maps below use this fixed f, this fixed s, and the fixed coordinate dictionaries, not a discontinuous GH matching selection. Pairings are used only for pointwise bounds.

## 3. Coarse center and tail trimming preserving the original energy

Set h=r^p, choose r>0 small below and δ≤r/8. Let μ belong to either closed or strict thickening. There exists some y∈X with ∫d_X(x,y)^p dμ(x)≤2h: for Čech use any approximate minimizer; for VR select an x sampled from μ with cost ≤2h since their μ-average is at most h. For every such y and its paired b∈M, (A) and Minkowski imply
  (∫||f(x)−F(b)||^p dμ)^{1/p}≤2Cr+8Cδ≤3Cr.
Thus the ambient mean  u=∫f dμ is within 3Cr of F(b). Take r≤τ/(6C). The projection to F(M) is unique and continuous; write q=F^{-1}(π_{F(M)}(u)). We obtain
  ||F(q)−F(b)||≤6Cr,
  (∫||f(x)−F(q)||^p dμ)^{1/p}≤9Cr.
For each original actual witness y with cost≤2h, its ambient approximate coordinate f(y) is within 6Cr+a_err≤7Cr (take δ≤r/8). These estimates do not require choosing y continuously.

Choose r_0 small enough that, for every r≤r_0, 7Cr<ρ/4 and
  (18Cr/ρ)^p≤β_0:=1/16.
Then Markov gives mass ≥1−β_0 in {||f(x)−F(q)||≤ρ/2}. Make δ sufficiently small that 14δ≤ρ/(4C). The first inequality in (A) implies for any two points whose f-image separation is at least ρ/2,
  d_X(x,y)≥ρ/(2C)−14δ≥ρ/(4C).                               (B)

Let ψ:[0,∞)→[0,1] be continuous, equal 1 up to ρ and zero beyond 2ρ. Split μ by this multiplier at distance ||f−F(q)||. Put β=∫(1−ψ)dμ≤β_0, μ_N=ψμ/(1−β), and μ_F=(1−ψ)μ/β when β>0. The near measure has at least 1−β_0 mass within ρ/2 of F(q), and its support lies within 2ρ; the far measure lies at distance ≥ρ. These support claims are relative closures in X and follow from continuous f and ψ. Continuous reweighting reduces the far fraction from β to β_t=(1−t)β, with formula
  μ_t=[(1−β_t)/(1−β)]ψμ+(1−t)(1−ψ)μ.
This covers β=0 and is jointly weak-continuous; finite supports remain finite. For continuity even though q varies, f takes values in compact conv F(M), so the moving cutoff varies uniformly as q varies.

For VR, let A_N=E_{μ_N⊗μ_N} d_X^p, B_NF=E_{μ_N⊗μ_F}d_X^p, C_F=E_{μ_F⊗μ_F}d_X^p. If β>0 then A_N≤h/(1−β_0)^2, and B_NF≥(1−β_0)(ρ/(4C))^p by (B). Choose r_0 even smaller so A_N≤B_NF/4. For variable β'≤β_0,
  Q(β')=(1−β')² A_N+2β'(1−β') B_NF+(β')² C_F,
  Q'(β')=2[(1−2β')B_NF−(1−β')A_N+β'C_F]>0.
Reducing the far fraction preserves the exact strict/closed VR sublevel. The β=0 case is identity.

For Čech, every original actual witness y of cost≤2h lies ambient within ρ/4 of F(q). Each far point therefore has f-separation at least 3ρ/4 from f(y), so costs at least (ρ/(4C))^p. The near mean cost to y is at most 2h/(1−β_0). Choose r_0 sufficiently small that the latter is strictly less than the former. The witness cost is nonincreasing under tail removal. If the original Čech bound is strict, take a strict actual witness; if closed and its infimum is not attained, use near witnesses of cost≤h+η' h with arbitrary small η'≤1 and take the infimum. At every time and at the trimmed endpoint μ_N the same original feasible or near-feasible witnesses suffice. In all cases q is fixed during the homotopy and depends continuously on the starting μ.

All requirements on r_0 so far are finitely many positive upper bounds and hold simultaneously for sufficiently small r_0(M,p).

## 4. Exact local coordinate approximation

For q∈M define a global continuous tangent-valued function L(q,a) equal to log_q a for d_M(q,a)≤R, and tapered smoothly to zero before the uniform injectivity radius. For example multiply the smooth logarithm by a continuous radial cutoff equal1 on [0,R] and 0 from some radius strictly between R and the injectivity radius onward, then extend by zero. On the diagonal it is zero. Set
  g_q(x)=∑_i φ_i(x)L(q,a_i)∈T_q M,
continuous in q,x. The integral of this function for fixed q depends continuously on q and μ in the tangent bundle (use local vector-bundle trivializations and uniform continuity of L on compact M×M).

For μ_N support, ||f(x)−F(q)||≤2ρ. Any paired a then has d_M(q,a)≤(2ρ+a_err)/c<3ρ/c if δ sufficiently small. Every active a_i has d_M(a_i,a)<6δ, so lies within 4ρ/c<R/2 of q. The same bounds hold for each original near-feasible Čech witness y (indeed its ambient gap is only ρ/4). Thus L is the genuine log on these dictionaries. Define
  m_q=∫g_q(x)dμ_N(x), z=exp_q(m_q).
The norm of every g_q support value is at most4ρ/c, hence ||m_q||≤4ρ/c<R/2 and exp is valid. The point z depends continuously on starting μ. For a target label y∈supp s(z), all its active dictionary points a_i are within8δ geodesic distance of z: y=x_j for some a_j within2δ of z, and active i are within6δ of this matched a_j. Therefore these points also lie within R of q for small δ. Consequently all matched labels and all active dictionary entries for near supports, witnesses, and target supports lie in the normal chart B_M(q,R).

For such x paired with a, local bilipschitz estimate gives
  ||g_q(x)−log_q a|| ≤ 6δ/(1−λ).
For y∈supp s(z) similarly
  ||g_q(y)−m_q|| ≤ 8δ/(1−λ)=b_loc.
Comparing any two relevant x,y via their matched manifold points and the normal coordinate discrepancy, one obtains constants K_1,K_2 depending only on M,λ (in fact explicit multiples of δ) such that
  d_X(x,y) ≤ (1+λ)||g_q(x)−g_q(y)|| + K_1δ,
  ||g_q(x)−g_q(y)|| ≤ (1−λ)^{−1}d_X(x,y)+K_2δ.
For example add 2δ distortion and twice (6δ/(1−λ)) after applying the local distance estimates. These bounds hold pointwise for every pair of the above relevant labels, not only for sampled pairs.

Taking pth powers converts additive errors into a uniform e_loc→0 as δ→0, because all distances are uniformly bounded and p>1. With choice of λ, this gives
  d_X(x,y)^p ≤ (1+η)||g_q(x)−g_q(y)||^p+e_loc,
  ||g_q(x)−g_q(y)||^p ≤ (1+η)d_X(x,y)^p+e_loc.                 (C)
Choose δ_0 sufficiently small for all earlier requirements and additionally
  e_loc≤ηh, b_loc≤ζr, (6δ)^p<h.
All chart and correspondence inequalities then hold uniformly for every μ, every possible q, and every relevant label. No distortion of large distances is used after tail trimming.

## 5. Exact scale homotopy from the trimmed measure to s(z)

Let W=g_q(x)−m_q under x∼μ_N, and P=E||W||^p. Let ν=s(z). The path is (1−u)μ_N+uν.

For VR, by trimming and (C),
  E||W−W'||^p ≤ (1+η)h+ηh=(1+2η)h,
so §1(c) yields P≤(1+2η)h/(1+c_V).
For every y∈supp ν, (C), Minkowski, and the target coordinate bound yield
  E_{μ_N} d_X(x,y)^p ≤ (1+η)(P^{1/p}+b_loc)^p+ηh
  ≤ h{(1+η)[((1+2η)/(1+c_V))^{1/p}+ζ]^p+η} < (1−η)h
by (G). The target energy is <h by its support diameter. The quadratic probability-mixture expansion preserves VR at exactly scale r, strict or closed.

For Čech, retain any original strict actual witness y, or for the closed case any original approximate witness with cost≤(1+η')h for η'≤η, by §3. Its trimmed cost is no greater. Under (C), its Euclidean pth moment cost is at most
  (1+η)(1+η')h+ηh ≤ (1+4η)h.
Set a_0=m_q−g_q(y); Jensen gives ||a_0||≤2r, and Minkowski gives P^{1/p}≤2(1+4η)^{1/p}r<3r.

If P≤κh, choose any target support representative y' of ν itself as actual center. By (C) its trimmed cost is at most
  (1+η)(P^{1/p}+b_loc)^p+ηh ≤ h{(1+η)(1/2+ζ)^p+η} < (1−η)h.
Its target cost is <h since all target points are within6δ of it, hence every mixture remains admissible.

If P>κh, apply §1(c) to the original witness in local coordinates. Since ||a_0||+P^{1/p}≤5r, in both p regimes the strict Jensen gap is at least c_C h. Thus
  ||a_0||^p ≤ (1+4η−c_C)h < (1−c_C/2)h.
For every target point y'∈supp ν, (C) gives
  d_X(y',y)^p ≤ (1+η)(||a_0||+b_loc)^p+ηh
  < (1−η)h
by the last inequality of (G). Hence the target's expected cost to the original witness has a strict uniform gap. In the strict convention the witness works throughout the mixture. In the closed convention, for each u>0 choose an original near witness with η'>0 so small that (1−u)(1+η')+u(1−η)<1; §3 preserved it through trimming, and the same uniform bound applies. Each positive-time mixture is strict-admissible, and time zero was already closed-admissible. The mixture formula never depends on these witness choices, so there is no continuity problem.

This provides the same concatenated continuous homotopy for VR and Čech, from the original μ via its trimmed μ_N to s(z). Finite supports are preserved. All weak topology operations are continuous because X is bounded, f and the cutoff are bounded, the tangent-coordinate dictionaries are finite, and the base q varies continuously in compact M.

## 6. The other composition

Define Z(μ)=z from §4. The preceding homotopy proves sZ≃id on each of the four variants. For w∈M, s(w) is supported at dictionary representatives matched to points within2δ of w. Their f-values are within8Cδ of F(w). Its ambient mean is as well, hence the projected coarse center q satisfies
  ||F(q)−F(w)||≤16Cδ, d_M(q,w)≤16Cδ/c.
For sufficiently small δ, the cutoff ψ is identically one on this support (their ambient distance to F(q) is≤24Cδ<ρ). In its genuine local chart, each support coordinate g_q differs from log_q w by at most8δ/(1−λ), by the same dictionary estimate. The tangent mean therefore has this bound as well, so
  d_M(Z(s(w)),w) ≤ (1+λ)8δ/(1−λ)
by the local upper Lipschitz estimate. Choose δ below the fixed injectivity radius divided by this constant. Then the unique short geodesic from w to Z(s(w)) varies continuously with w and gives Zs≃id_M. This proves the theorem.

## 7. External Q4 precise correspondence

Adams, Mémoli, Moy, Wang, *The persistent topology of optimal transport based metric thickenings*, AGT 24:1 (2024), arXiv:2109.15061, §9 Q4 (PDF p.48) asks whether Latschev-type theorems can be proved for p-metric thickenings. The theorem here is the ordinary fixed-small-radius Latschev setting on any compact connected smooth closed Riemannian target with intrinsic geodesic metric, all nearby totally bounded metric X, for every finite p>1, even both exact endpoint conventions. For p=1 the separate packet T16365 disproves the unqualified statement and produces arbitrarily large H1 in arbitrarily close finite metric approximations of a circle at any fixed small r, in both families/conventions. For strict p∞, use the classical Latschev theorem for abstract VR and the countable mass-cover equivalence, T16295. This last transfer directly covers VR∞; a corresponding Čech∞ Latschev theorem requires its own abstract Čech analogue or argument and is not inferred solely from VR. There is no universal closed p∞ assertion. No priority claim or claim about all possible nonclassical variants of the open-ended Q4 is made.
