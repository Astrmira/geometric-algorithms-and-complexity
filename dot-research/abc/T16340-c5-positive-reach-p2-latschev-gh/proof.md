# A positive-reach chordal Latschev theorem for arbitrary nearby metrics, p=2

## Exact theorem

Let A⊂R^D be a nonempty compact set of reach at least τ>0, with its ambient Euclidean chord metric. Fix 0<r≤τ/20 and let h=r². There exists δ_0(A,r)>0 such that if X is any nonempty totally bounded metric space with d_GH(X,A)<δ_0, then both actual p=2 generalized metric thickenings of X (VR and intrinsic Čech) have homotopy type A at scale r, in both strict and closed conventions. This holds for all Radon probabilities on X and for the finite-support subspaces. The continuous maps and homotopies below work in both families and both support conventions. X need not embed in Euclidean space, have negative type, or be complete.

This is a Latschev-type Gromov–Hausdorff perturbation statement, not the earlier exact negative-type/Hilbert offset theorem (which does not assume positive reach but does require its metric embedding). It covers the chord-metric positive-reach subcase of the open-ended Q4 of Adams–Mémoli–Moy–Wang 2024; no general intrinsic Riemannian-geodesic or all-p claim is made here.

## 1. Continuous approximate Euclidean coordinates and finite section

Choose δ>d_GH(X,A), sufficiently small as specified below. There exists a correspondence between X and A of distortion <2δ. Choose a finite δ-net {a_i} in A with paired representatives x_i∈X. For every x∈X, select some paired a∈A only for the pointwise estimate; then x is within 3δ of at least one x_i. Thus X has a finite open cover by balls B_X(x_i,4δ). Use a continuous partition of unity {φ_i} subordinate to this cover, and define the bounded continuous map

  f(x)=∑_i φ_i(x) a_i∈R^D.

For every x paired to a, whenever φ_i(x)>0 the correspondence gives ||a_i−a||<6δ. So ||f(x)−a||≤6δ. This implication holds for each actual paired a, with no continuous selection or integration of a pairing needed. For any x,y, paired a,a', the distortion bound and triangle yield

  | d_X(x,y)−||f(x)−f(y)|| | ≤14δ.

Write a=6δ and b=8δ for the ensuing error constants (letters a,b from now on are scalar bounds, not net labels). The coordinate image lies in conv A and therefore has diameter ≤L=diam A, while diam X ≤L+2δ. In particular the squared distance error is bounded uniformly by

  e=14δ(2L+2δ).

Choose δ_0 sufficiently small that for all δ≤δ_0 (and δ>d_GH),

  a≤r/1000, b≤r/1000, e≤h/1000.

For example any positive δ_0 satisfying these scalar inequalities works.

Next cover A by open balls B(a_i,2δ), and choose a continuous subordinate partition of unity {λ_i} on A. Define

  s(z)=∑_i λ_i(z) δ_{x_i}.

It is a continuous finite-support probability section. Every support representative of s(z) has ||f(x_i)−z||≤b since x_i pairs to a_i and ||a_i−z||<2δ. Any two such support representatives have d_X(x_i,x_j)<6δ using the correspondence. Thus s(z) is in both thickenings, even strict, and has very small VR energy.

## 2. Mean and projection: uniform normal distance

For a probability μ, let m=∫f dμ and V=∫||f−m||² dμ. These are continuous in the weak topology, because f is bounded continuous. The Euclidean identity ∫∫||f(x)−f(y)||² dμdμ=2V holds. Define E_X(μ)=∫∫d_X² and F_X(μ)=inf_y ∫d_X(x,y)² dμ(x). For VR-admitted μ, V≤(h+e)/2. For Čech-admitted μ, any sequence of approximate witnesses with costs approaching F_X gives V≤h+e via the exact identity

  ∫||f(x)−f(y)||² dμ(x)=V+||m−f(y)||².

For either case V≤1.001h. Since f(x) is a-close to A for every x, dist(m,A)≤√V+a (take the infimum over x of ||m−f(x)||). This is <1.002r<τ. Thus the nearest projection p=π_A(m) is uniquely defined and continuous here.

Put d=||m−p||. If d>0, n=(m−p)/d is a proximal unit normal at p. The positive-reach rolling normal inequality says for any z∈A,

  n·(z−p) ≤ ||z−p||²/(2τ).

For each x choose any paired z∈A (no measurability needed) and use ||f(x)−z||≤a to deduce the pointwise inequality

  n·(f(x)−p) ≤ (||f(x)−p||+a)²/(2τ)+a.

Integrate it, using ∫||f−p||²=V+d² and Cauchy–Schwarz. This gives

  d≤(√(V+d²)+a)²/(2τ)+a.

The same inequality is trivial at d=0. From V≤1.001h and initial d≤√1.001 r +.001r<1.002r, one has √(V+d²)+a<1.419r. Since r≤τ/20,

  d < (1.419²/40 + .001)r < r/16.

These bounds are uniform over all admitted measures in both conventions.

Write P(μ)=π_A(∫f dμ); it is a continuous map from any of the four thickening variants to A.

## 3. VR homotopy stays at the exact scale

Fix VR-admitted μ and set ν=s(P(μ)). For any y∈supp ν, ||f(y)−p||≤b. The cross energy satisfies

  ∫d_X(x,y)² dμ(x) ≤ V+||m−f(y)||²+e
     ≤ (h+e)/2+(d+b)²+e
     < .51 h.

Hence the integrated cross energy E_X(μ,ν)<.51h. Also E_X(ν)≤(6δ)²<h. Under linear mixing μ_t=(1−t)μ+tν, the quadratic expansion is

  E_X(μ_t)=(1−t)²E_X(μ)+2t(1−t)E_X(μ,ν)+t² E_X(ν).

These nonnegative coefficients sum to one. Therefore every μ_t stays in the same strict VR sublevel if E_X(μ)<h, and in the same closed sublevel if E_X(μ)≤h. For positive t it is strictly below h. This is exact preservation, not a scale shift.

## 4. Intrinsic Čech homotopy stays at the exact scale

Fix Čech-admitted μ, and use the same p=P(μ), ν=s(p), and homotopy.

Case V<h/2. Choose any support representative y of ν. Then

  ∫d_X(x,y)² dμ(x) ≤V+(d+b)²+e < .51h.

Also every representative of ν has distance <6δ from y, so its expected squared cost to y is <h. Linear mixing thus stays admissible with this fixed actual center.

Case V≥h/2. In the strict convention choose any witness y∈X with ∫d_X(x,y)²dμ<h. In the closed convention choose a witness with cost <h+ηh for arbitrarily small η>0, possible even when an infimum is not attained. Require η≤.001. The squared-distance comparison gives

  ||m−f(y)||² ≤ h+ηh+e−V ≤ .502h,

with η=0 in the strict case. For every x'∈supp ν,

  d_X(x',y)² ≤ (||f(x')−p||+||p−m||+||m−f(y)||)²+e
           ≤ (b+d+√.502 r)²+e < .61h.

Therefore ν has expected cost to y less than .61h. In the strict case both endpoint costs at the fixed witness are <h, so every mixture does also. In the closed case, for each t>0 choose η>0 sufficiently small that (1−t)(1+η)+.61t<1 (at t=1 any such η works). Then μ_t has some actual witness of cost <h. Time zero already belongs by hypothesis. No continuous selection of witnesses is used or needed; the homotopy formula depends only on μ through m and its projection p.

Thus the exact same continuous homotopy μ→s(P(μ)) preserves the intrinsic Čech strict and closed spaces.

## 5. Homotopy equivalence

The map s:A→P_fin(X) lands in both spaces. The homotopies of §§3–4 show sP≃id on each thickening, with finite support preserved if the starting μ has finite support. The other composite is homotopic to id_A as well: for z∈A, m(s(z)) is within b of z by the support estimate. The ambient straight segment z→m(s(z)) stays within b<τ of A; projecting it by π_A gives a continuous homotopy in A from z to P(s(z)). This completes the proof.

For the original printed question 4, see Adams–Mémoli–Moy–Wang, *The persistent topology of optimal transport based metric thickenings*, Algebraic & Geometric Topology 24:1 (2024), arXiv:2109.15061, §9 PDF p.48. The theorem here is a full positive-reach chord-metric p=2 Latschev-type case with arbitrary nearby totally bounded metric spaces, not only nearby Euclidean point clouds. The original Latschev theorem for ordinary strict abstract VR of compact Riemannian manifolds and recent transfer to finite-dimensional Polish ∞ metric thickenings are different settings. We do not claim this proves every intended version of Q4 or establishes priority.
