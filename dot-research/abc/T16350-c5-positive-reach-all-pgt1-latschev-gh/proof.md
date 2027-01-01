# Positive-reach chordal Latschev theorem for every finite p>1

## The theorem

Let A⊂R^D be nonempty compact of reach at least τ>0, with Euclidean chord metric. Fix 1<p<∞. There exists r_0(A,τ,p)>0 such that for every 0<r≤r_0 there is δ_0(A,τ,p,r)>0 with the following property: every nonempty totally bounded metric space X with d_GH(X,A)<δ_0 has p-VR and intrinsic p-Čech metric thickenings of homotopy type A at scale r. This holds with strict or closed scale inequalities, for all Radon probabilities and for finite-support probabilities, with the same equivalence maps in both VR and Čech.

No negative-type hypothesis on X, ambient embedding of X, or completeness is required. This generalizes the preceding explicit p2 Latschev packet (which has the stronger convenient r≤τ/20 bound). It is a full finite-p>1 chord-positive-reach case of the broad 2024 open Q4. It does not assert p=1 or the general intrinsic geodesic metric case.

## 1. Quantitative strict Jensen gaps

For p>1, let F(z)=||z||^p on Euclidean space. Its continuous gradient is p||z||^{p−2}z, extended by zero at z=0. For a,b∈R^D write B_p(a,b)=F(a+b)−F(a)−∇F(a)·b.

If p≥2, then for all a,b

  B_p(a,b) ≥ c ||b||^p,  c=p 8^{−(p−1)}>0.

Indeed for p>2 where the Hessian at0 is understood continuously (p=2 exact), Hessian is bounded below by p||z||^{p−2}I. For b≠0 integrate along a+t b with weight 1−t. On t∈[0,1/2], the set where the component along b/||b|| has absolute value less than ||b||/8 has length at most 1/4. Thus on at least length1/4 one has ||a+t b||≥||b||/8 and weight≥1/2, giving the claimed bound. b=0 is immediate.

If 1<p<2, then

  B_p(a,b) ≥ c ||b||²/(||a||+||b||)^{2−p},  c=p(p−1)/2,

with the zero/zero term interpreted as zero. One proof applies the Hessian bound p(p−1)(||z||²+ε²)^{(p−2)/2}I to the smooth regularization (||z||²+ε²)^{p/2}, integrates along the segment with weight 1−t, using ||a+t b||≤||a||+||b|| and the negative exponent, and then sends ε↓0.

For a centered random vector W with P=E||W||^p>0, linear terms vanish in expectation. For p≥2 this gives

  E||a+W||^p ≥ ||a||^p+cP.                                  (J1)

For 1<p<2, Hölder gives the lower bound
  E[||W||²/(||a||+||W||)^{2−p}]
  ≥ P^{2/p}/(E(||a||+||W||)^p)^{(2−p)/p}
  ≥ P^{2/p}/(||a||+P^{1/p})^{2−p},
where the last step uses Minkowski. Thus

  E||a+W||^p ≥ ||a||^p+c P^{2/p}/(||a||+P^{1/p})^{2−p}.       (J2)

For centered IID W,W' an analogous Hölder calculation on the product probability space, with a=W' and b=−W, and vanishing linear term conditional on W', gives

  E||W'−W||^p ≥ (1+c_V) P,                                    (J3)

where c_V=c for p≥2 and c_V=c 2^{p−2} for p<2, since (E(||W'||+||W||)^p)^{1/p}≤2P^{1/p}. When P=0 all required inequalities hold directly. These constants are only positive uniform constants, not claimed optimal.

## 2. Parameter choices and approximate coordinates

Set h=r^p, κ=2^{−p}. Define

  c_C = c κ                  for p≥2,
        c κ^{2/p}/5^{2−p}    for 1<p<2.

Both c_V and c_C are strictly positive (and the displayed conservative c_C<1). Choose small constants η∈(0,.01), ζ∈(0,1), depending only on p, satisfying

  ((1+η)/(1+c_V))^{1/p}+ζ < (1−2η)^{1/p},
  1/2+ζ < (1−2η)^{1/p},
  η<c_C/4,
  (1−c_C/2)^{1/p}+ζ < (1−2η)^{1/p}.

These simultaneous strict inequalities are possible: at η=ζ=0 all left sides are strictly less than one, and c_C>0.

Let L=diam A. Choose r_0≤τ/8 sufficiently small that for each r≤r_0,

  [M_p(r)+17r²]/τ ≤ ζ r/2,                                    (R)

where M_p(r)=9r² for p≥2 and M_p(r)=3^p L^{2−p}r^p for p<2. This is possible because p>1, with ratios tending to zero with r. Singleton L=0 causes no problem.

For a given r and X, choose δ>d_GH(X,A) so small that approximate-coordinate error constants a=6δ, b=8δ, e=14δ p(L+2δ)^{p−1} obey
  a+b≤ζr/2, e≤ηh, (6δ)^p<h.
Use exactly the finite correspondence-net and partition construction of the p2 packet, T16340: continuous f:X→conv A, paired A point within a, distance discrepancy ≤14δ, and a continuous finite-support s:A→P_fin(X) whose active f-values are within b of the input point and whose actual X-support diameter <6δ. The mean value theorem gives the indicated pth-power pair discrepancy ≤e because d_X≤L+2δ and ||f(x)−f(y)||≤L. All requirements hold for some δ_0>0.

## 3. Mean projection and uniform reach bound

Let m=∫f dμ, W=f−m, P=E||W||^p, V₂=E||W||². If μ has VR energy E_X(μ)=E d_X(x,y)^p≤h, then (J3) and the discrepancy give
  P≤(1+η)h/(1+c_V).
If μ has intrinsic Čech power F_X(μ)≤h, choose near-minimal actual centers and use Jensen plus Minkowski to get
  P^{1/p}≤2(h+e)^{1/p}<3r.
Indeed cost to f(y) is at most h+e+arbitrarily small η' h, and both ||m−f(y)|| and the Lp norm of f−f(y) are at most its pth root; let η'↓0. Thus in either family P^{1/p}<3r. For p≥2, V₂≤P^{2/p}≤9r². For p<2, ||W||≤L (f,m in conv A), so V₂≤L^{2−p}P≤3^p L^{2−p}r^p. That is V₂≤M_p(r).

The distance d=dist(m,A) is at most P^{1/p}+a≤4r<τ. Nearest p₀=π_A(m) is unique and continuous. The same rolling-normal estimate as in the p2 packet gives
  d≤(√(V₂+d²)+a)²/(2τ)+a
    ≤(V₂+d²+a²)/τ+a
    ≤(M_p(r)+17r²)/τ+a.
Here d≤4r and a≤r. By (R) and a+b≤ζr/2,
  d+b≤ζr.                                                     (D)
The actual map P_A(μ)=p₀ is continuous under weak topology for bounded X.

## 4. Exact VR-preserving homotopy

Let ν=s(p₀), and H_t=(1−t)μ+tν. For any target label y∈supp ν, Minkowski, the p-power discrepancy, and (D) give
  ∫d_X(x,y)^p dμ ≤ (P^{1/p}+d+b)^p+e
                 ≤ h [((1+η)/(1+c_V))^{1/p}+ζ]^p+ηh
                 < (1−η)h.
The target's own pair energy <h. The quadratic expansion of the p-power VR energy under mixtures (quadratic in the probability weights, whatever p) preserves the strict or closed level exactly, as each cross/target term is strictly below h and the coefficients sum to one. This joins μ to sP_A(μ) without moving the radius.

## 5. Exact intrinsic Čech-preserving homotopy

Use the same H_t and split into two cases.

If P≤κ h, choose any actual support representative y of ν. Then
  ∫d_X(x,y)^p dμ ≤ (P^{1/p}+d+b)^p+e
                  ≤ h(1/2+ζ)^p+ηh < (1−η)h.
Every target point is within 6δ of this y, so ν's cost to y is also <h. Each mixture stays admissible.

If P>κ h, choose in the strict case an actual witness y of cost <h, and in the closed case a witness of cost <(1+η')h with arbitrarily small η'>0, η'≤η. Then E||f−f(y)||^p≤(1+2η)h. Put a₀=m−f(y); Jensen gives ||a₀||≤2r, and P^{1/p}<3r by §3. Applying (J1) or (J2) gives
  E||f−f(y)||^p ≥ ||a₀||^p+c_C h.
For p<2 this uses P≥κ h and denominator (||a₀||+P^{1/p})^{2−p}≤(5r)^{2−p}; for p≥2 it is direct. Thus
  ||a₀||^p ≤ (1+2η−c_C)h < (1−c_C/2)h.
For every target x'∈supp ν,
  d_X(x',y)^p ≤ (||f(x')−p₀||+||p₀−m||+||a₀||)^p+e
              ≤ h[(1−c_C/2)^{1/p}+ζ]^p+ηh < (1−η)h.
In the strict case the original witness works throughout H_t. In the closed case at each t>0 choose η'≤η sufficiently small that (1−t)(1+η')+t(1−η)<1. Then H_t has some actual witness costing <h. Time zero satisfies the closed hypothesis by definition. This argument does not select any witness continuously; H_t uses only the continuous mean projection, so it is a genuine homotopy.

## 6. Equivalence and scope

The homotopy H_t joins identity to sP_A and preserves finite support where present. For each z∈A the mean m(s(z)) is within b<τ of z, so projecting the straight segment to it gives a homotopy from z to P_A s(z) on A. This proves the theorem and common equivalence maps.

Adams–Mémoli–Moy–Wang, *The persistent topology of optimal transport based metric thickenings*, AGT 24:1 (2024), arXiv:2109.15061, §9 Q4 (PDF p.48) asks for Latschev-type results for p-metric thickenings. The present theorem covers all finite p>1 and arbitrary nearby metrics for compact positive-reach Euclidean chordal sets. It does not cover p=1, intrinsic geodesic manifold distances, p=∞ beyond its distinct known theorem, or the whole printed open-ended Q4. The proof is self-contained apart from standard reach normal inequality, GH correspondence characterization, and elementary calculus/measure facts. No priority claim is made.
