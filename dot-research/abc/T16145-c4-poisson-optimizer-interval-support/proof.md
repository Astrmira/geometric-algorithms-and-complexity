# The Poisson sum/max optimizer cannot be discrete: finite rate, full interval support, and no marks above one third

## 1. The problem and sharp structural conclusions

Recall the large-arity derivative pressure from the preceding packet:
  D_P=inf_Λ E F(S,M),  F(S,M)=max(S,1−M),
where Λ is an arbitrary nonnegative intensity measure on (0,1] of finite first moment, S is the sum of all marks of its Poisson point process, and M is the largest mark (zero in the empty configuration). This is a pure probability variational problem derived as the large-d limit of the moderate-spread singleton geometry's upper scalar pressure. The present conclusions are about this Poisson problem; they do not assert a new actual geometric lower in d≥4.

**Theorem.**
1. D_P is attained. Every minimizing intensity has finite total mass λ=Λ((0,1])>0, and satisfies the exact balance
   Pr(S+M≥1)=e^(−λ).
2. Every minimizing intensity has support equal to (0,b] in the relative topology of (0,1], for some 0<b≤1/3. In particular every nonempty open subinterval of (0,b] has positive intensity, the support accumulates at zero, and no finitely supported intensity is optimal. This statement concerns support, not yet absolute continuity or a numerical formula for b or the law.
3. The former conjecture that a pure one-third mark intensity is globally optimal is false. Indeed every one-atom intensity is strictly suboptimal. We give an analytic negative-second-variation proof and two independently strict finite rational intensity witnesses below.

The fact that all optimal intensities have finite total rate but infinite connected support is a stronger structural conclusion than just disproving the one-third numerical prediction. The endpoint b and exact optimal measure remain open. No outside novelty claim.

## 2. Existence of optimizer, and variational insertion conditions

The zero measure gives loss one; a nonzero one-mark intensity at 1/2 already gives a value <1 (see §5), so D_P<1. For any minimizing sequence Λ_n, its first moment ∫zΛ_n=E S_n≤E F_n is uniformly bounded. Consider the weighted finite measures ρ_n(dz)=zΛ_n(dz) on [0,1]. Extract a weakly convergent subsequence ρ_n⇒ρ by compactness. Let a=ρ({0}) and Λ(dz)=ρ(dz)/z for z>0. This new Λ has finite first moment.

For t≥0 and x>0 a continuity point of ρ, the joint Laplace/max transform of the n-th Poisson process is
  E[e^(−tS_n) 1_{M_n≤x}]
  = exp[−Λ_n((x,1])−∫_(0,x](1−e^(−tz))Λ_n(dz)].
The exponent is an integral against ρ_n of a bounded function taking value t at zero, value (1−e^(−tz))/z on (0,x], and 1/z above x. Its only possible discontinuity is at x, so weak convergence gives the transform of (a+S,M) for the Poisson process of Λ. The argument is the same exact Laplace/maximum convergence used in the previous large-arity proof; the transforms determine joint weak convergence (including any atom of M=0 by positive-threshold continuity), and S_n have bounded mean while M_n≤1. Moreover
  E S_n² = (∫zΛ_n)^2 + ∫z²Λ_n ≤ const,
so F_n≤S_n+1 are uniformly integrable. Their expected losses converge to E max(a+S,1−M). Dropping a≥0 can only decrease the loss. Therefore Λ attains the infimum.

For any intensity Λ of finite first moment define its insertion function for a mark u>0:
  D(u)=E[F(S+u,max(M,u))−F(S,M)].
Each integrand is bounded in absolute value by u, because each argument of the maximum changes by at most u. It is also 1-Lipschitz in u, since both S+u and 1−max(M,u) are 1-Lipschitz functions of u. Thus D is continuous and well-defined.

Adding an independent Poisson process with intensity ε δ_u gives derivative at ε=0+ exactly D(u), by expanding its zero/one/multiple count probabilities; the multiple-count contribution divided by ε tends to zero by the mark-size bound. More generally a finite perturbing measure μ has derivative ∫D(u)μ(du), by conditioning on its zero/one/multiple additions and the same Lipschitz bound. If μ≤Λ and is finite, thinning to Λ−ε μ is permitted, and the right derivative of its loss at ε=0 is −∫D(u)μ(du). To verify the latter, couple Λ as Λ−ε μ plus independent ε μ; use the addition expansion conditional on the thinned process. The insertion expectation there differs from D by o(1) uniformly in u, since the thinned and original configurations differ with probability O(ε μ((0,1])) under the coupling and insertion differences are bounded by u≤1. This proof allows Λ itself to have infinite mass near zero.

Optimality therefore implies
  D(u)≥0 for every u∈(0,1], and D(u)=0 for every u in the support of Λ.       (1)
Indeed positive insertion is nonimproving. Conversely any subset of positive Λ-mass where D>0 contains a finite positive-mass subset bounded away from zero, whose infinitesimal thinning would improve the objective. Hence D=0 Λ-almost everywhere, and continuity extends it to every point of the relative support.

We may restrict all optimal marks to u≤1/2. If a configuration contains any mark >1/2, then F=S; replacing every such mark by 1/2 strictly lowers S and the new F is still the sum because its largest mark is 1/2. On configurations without such marks nothing changes. A positive intensity above 1/2 gives a strict expected improvement under this pushforward, so no optimizer has such mass.

## 3. Finite rate and a universal empty-versus-saturated balance

For any fixed configuration with M>0 and sufficiently small u<M, insertion does not change its maximal mark. Its normalized insertion increment divided by u tends to 1 if S≥1−M (including equality) and zero otherwise. On the empty configuration it tends to −1, because F(0,0)=1 and F(u,u)=1−u for 0<u<1/2. The increment is in [−u,u], so dominated convergence gives the exact limit
  lim_(u↓0) D(u)/u = Pr(S+M≥1)−Pr(empty).              (2)

If a nonzero Λ has infinite total mass, its process is nonempty almost surely. Also Pr(S+M≥1)>0: there exists some positive mark threshold x with Λ([x,1])>0 and finite, and sufficiently many Poisson marks in that interval have positive probability and sum ≥1. Thus (2)>0 and D(u)>0 for all sufficiently small positive u. Infinite mass forces support arbitrarily close to zero, contradicting (1). Every optimizer consequently has finite rate λ. Its empty probability is P0=e^(-λ), and it is nonzero since the zero law is not optimal.

If the support accumulates at zero, (1) along such support points and (2) immediately give
  P_sat:=Pr(S+M≥1)=P0.                              (3)
Suppose instead its minimum mark is a>0. Since the support is closed away from zero and lies in (0,1/2], this minimum belongs to the support. All nonempty configurations have M≥a. At insertion u=a their maximum cannot change. Put slack L=1−S−M. The insertion expectation is exactly
  D(a)=a(P_sat−P0)+E[(a−L) 1_{0<L<a,,nonempty}].
Equation (2) together with D(u)≥0 gives P_sat−P0≥0. The last displayed right side is nonnegative, and D(a)=0 by (1). Hence (3) again, and additionally
  Pr(0<1−S−M<a, nonempty)=0.                        (4)
This is an exact open-slack exclusion. We will show that the positive-minimum alternative is impossible.

## 4. A convexity lemma for gaps in the support

Let (c,d) be an open interval containing no support points, with both c,d in the support. For almost every Poisson configuration its M is outside (c,d); it may equal an endpoint. On [c,d] the post-insertion loss as a function of u is either max(S+u,1−M) (if M≥d) or max(S+u,1−u) (if M≤c). Both are convex on this interval. Subtracting the fixed baseline F(S,M) and averaging preserves convexity, so D restricted to [c,d] is convex. Since D(c)=D(d)=0 and D≥0, it follows that D is identically zero on [c,d].

Furthermore, no actual configuration type of positive probability can cause a strict upward kink inside this gap. More formally, if for some u∈(c,d) a positive-probability set of configurations has its post-insertion max-of-affine-functions kink strictly between c and d, then their value at this u (or at any common interior point between the two endpoints) is strictly below the corresponding chord. The chord difference is nonnegative for all configurations and strictly positive on that set, so D(u)<0, a contradiction. The strictness holds for every interior u when the kink is strictly between the endpoints: a two-branch convex piecewise-linear function differs strictly from its secant throughout the interior. This argument also works with a non-atomic distribution of kink positions inside the gap.

A useful robust way to generate such a kink is a fixed finite configuration of marks lying at support values, for which the kink location and all order inequalities lie strictly inside the required range. Each support value has positive intensity in every neighborhood; a small enough product neighborhood preserves the strict conditions. A Poisson process of finite total rate has positive probability to consist of exactly those counts in the neighborhoods (and no marks elsewhere). This justifies using support points even before they are proved to be atoms.

## 5. Positive minimum is impossible

We first extract finite arithmetic structure from (4). Suppose the minimum support mark is a>0. If 1/a is not an integer, let n=floor(1/a)−1≥1. A configuration of n marks equal to a has S+M=(n+1)a<1 and positive slack <a, forbidden by (4). Though the exact support point might not yet be an atom, the strict violation persists in a small neighborhood of all these marks, giving positive probability as in §4. Thus a=1/N for an integer N≥2.

For any support mark b≥a, b≤1/2, if (1−2b)/a is not an integer then take one mark b and floor((1−2b)/a) marks a. Its S+M=2b+ja yields strict forbidden slack in (0,a). The same neighborhood argument rules this out. Thus 2b/a is an integer. For b≤1/3, considering two b marks and floor((1−3b)/a) marks a gives additionally 3b/a integer, hence b/a integer. We have proved:
  a=1/N, support ⊂ {j a/2: 2≤j≤N},
  and every support b≤1/3 is an integer multiple of a.                     (5)
In particular the support is finite and all its points are actual positive-rate atoms.

### 5.1. Rule out every N≥5 with at least two support marks

Now 1.5a<1/3 for N≥5. By (5), if there is any second support point b>a, its smallest possible value is at least 2a or above 1/3; in either case b>1.5a. The support gap (a,b) contains u=1.5a. Consider the positive-probability configuration consisting solely of N−3 copies of the atom a. It has S=(N−3)a=1−3a and M=a. For u∈[a,b] its post-insertion loss is max(S+u,1−u), with strict upward kink at u=(1−S)/2=1.5a inside the gap. This contradicts §4.

It remains to exclude the cases where the support has just one point or N=2,3,4. We do so without a numerical optimizer.

### 5.2. Every single-mark law is strictly suboptimal

For a one-atom intensity λ δ_u with u∈(0,1/2], its loss conditional on J~Poisson(λ) is 1 if J=0 and max(Ju,1−u) otherwise. For each fixed λ its expectation is continuous piecewise-affine in u between consecutive reciprocal integers 1/(k+1), 1/k (only finitely many active thresholds away from zero). This follows directly because each nonzero J contribution changes branch only at u=1/(J+1); the tail sum linear in u is absolutely convergent. Thus any nonreciprocal u for fixed λ has one adjacent reciprocal endpoint with no higher value. It suffices to show all reciprocal pure laws cannot be global minima.

At u=1/2, loss equals λ/2+e^(-λ), whose minimum occurs at λ=ln 2 and equals (1+ln 2)/2. It is >5/6 because ln 2>2/3 (e.g. integrate 1/t on [1,2], or use its positive atanh expansion). Meanwhile the intensity λ=1, mark 1/3 gives 1/3+4/(3e)<5/6, as e>8/3. So the endpoint 1/2 is suboptimal.

Take a=1/(k+1), integer k≥2. At its unique optimal pure intensity λ, inserting any u∈(0,a] changes loss by −u on the empty event; by u when J≥k (baseline S≥1−a); and by zero for 1≤J≤k−1 (the slack to the constant branch is at least a). The derivative of pure loss w.r.t. λ is thus a(Pr(J≥k)−P0); its unique minimum is characterized by
  Pr(J≥k)=P0,
  Σ_(j=k)^∞ λ^j/j! =1.                            (6)
Monotonicity of this sum from zero to infinity proves uniqueness. Write P_{k−1}=Pr(J=k−1). We have P_{k−1}>P0. Indeed set λ0=((k−1)!)^(1/(k−1)); then λ0≤k/2 by AM–GM on 1,...,k−1. Therefore
  Σ_(j=k)^∞ λ0^j/j! ≤ (λ0/k)/(1−λ0/(k+1))
                           ≤ (k+1)/(k+2)<1.
Equation (6) gives λ>λ0 and thus P_{k−1}/P0=λ^(k−1)/(k−1)!>1.

At this pure optimum every infinitesimal insertion of u≤a has zero first derivative. Its second insertion difference kernel for u,v∈(0,a] is exactly
  K(u,v)=P0 min(u,v)+P_{k−1}(u+v−a)_+.               (7)
For the empty configuration adding two such marks still has loss 1−max(u,v), because a≤1/3, and the second difference is min(u,v). For J=k−1 the existing maximum is a and baseline slack exactly a; the two individual insertions do not change loss but the combined one gives (u+v−a)_+. For smaller nonempty J the slack is ≥2a, and for J≥k the loss is linear. These exhaust the cases.

Vary the intensity by ε η with η=δ_(a/2)−(1/2)δ_a. For small ε≥0 this is feasible. Expectations of F for finitely many positive mark types are analytic functions of their rates near the starting parameters, even with a zero new rate: the absolutely convergent Poisson series has coefficients controlled by 1+sum of counts, and termwise first and second differentiation is justified by locally uniform convergence. Its linear and quadratic terms are the insertion difference and the twice-insertion difference kernel, by differentiating Poisson count probabilities (the second mixed difference is F(Π+u+v)−F(Π+u)−F(Π+v)+F(Π)). This also covers the signed variation because the rate of the existing atom remains positive.

The first derivative is zero. The second derivative along η is
  ∫∫ K(u,v)η(du)η(dv) = (a/4)(P0−P_{k−1}) <0.       (8)
For instance the min kernel has quadratic form a/4, while the reflected hinge has form −a/4, by direct evaluation at u,v=a/2,a. Equivalently represent min by the product of two upper tails, and (u+v−a)_+ by their reflected product; the signed tail is +1/2 below a/2 and −1/2 above, making the second form negative. Taylor's formula then proves an actual smaller loss for all sufficiently small positive ε. Therefore no pure reciprocal k≥2 law is globally optimal, even imposing its own optimized rate. Together with the fixed-rate piecewise-affine reduction and the 1/2 comparison, every single-mark law is strictly beaten by some other feasible law.

### 5.3. Eliminate the remaining finite sets N=2,3,4

For N=2 the only support mark in (5) is 1/2, already rejected. At N=3 the support can only contain 1/3 and 1/2. At N=4 it can only contain 1/4,3/8,1/2: no half-integer mark below 1/3 is allowed by (5). Any case with just one point is rejected.

If one of these finite sets with minimum at least 1/4 contains 1/2 and a smaller mark, then (3) and stationarity at 1/2 contradict each other. Insertion of 1/2 on an empty configuration changes loss by −1/2, on a saturated nonempty configuration by +1/2, and on an unsaturated nonempty configuration by 1/2−L with L=1−S−M>0. This last quantity is nonnegative because S+M≥2a≥1/2. It is strictly positive in some positive-probability configuration: for min 1/3 a single such mark has L=1/3<1/2, and for min 1/4 two such marks have L=1/4. Thus (3) cancels the empty and saturated contributions and leaves D(1/2)>0, contradicting (1).

The only remaining case is support exactly {1/4,3/8}. Denote the positive rates by x,y, respectively, and P0=e^(-(x+y)). All unsaturated nonempty configurations are:
  one 1/4: slack 1/2; probability P0 x;
  two 1/4: slack 1/4; probability P0 x²/2;
  one 3/8: slack 1/4; probability P0 y.
Every other nonempty configuration has S+M≥1. Equation (3) therefore implies
  e^(x+y)=2+x+x²/2+y.
Insertion of 3/8 into the three listed unsaturated configurations changes loss respectively by −1/8,+1/8,+1/8, while its empty and saturated contributions cancel by (3). Stationarity at 3/8 gives
  y=x−x²/2,  e^(2x−x²/2)=2+2x,  0<x<2.             (9)
The unique possible x in this interval lies in (.801,.802). For uniqueness, the log difference h(x)=2x−x²/2−ln(2+2x) has derivative (1+x−x²)/(1+x), positive up to the golden-ratio root and negative after. It starts negative at zero, and h(2)>0 since e²>6. Thus it has exactly one zero in (0,2). The strict rational bracket .801,.802 follows by the elementary Taylor bounds for the exponential documented in the native checker. No other rate solution is discarded.

The actual expected loss for this support equals
  x/4+3y/8 + P0[1+x/2+x²/8+y/4]
   =5x/8−3x²/16 +(1+3x/4)/(2+2x).
For .801<x<.802 the first part is increasing and the second decreasing, so it is bounded below by evaluating the first at .801 and the second at .802. That explicit rational lower is >.824. The two-mark counterexample in §8 below gives <.822. Hence even this sole remaining stationary finite-support candidate cannot be a global optimum.

The positive-minimum alternative has now been excluded for every N, proving that every optimizer has support accumulating at zero.

## 6. The entire support interval is filled

Let b=sup support, which is positive and belongs to the relative support since we already excluded the zero law and marks >1/2. Suppose an interior point of (0,b) does not belong to the support. Its complement is relatively open; since support accumulates at zero and contains b, it lies in a support gap (c,d) with 0<c<d≤b and endpoints in the support.

Choose an arbitrarily small support mark z<c. Since z can be arbitrarily small, we can take it so there is an integer n≥1 with
  (1−n z)/2 ∈ (c,d).
Indeed the interval (1−2d,1−2c) is nonempty and nonnegative, and a sufficiently fine positive z-grid hits its interior (if lower endpoint zero, choose a positive grid point). Consider a configuration of n marks in narrow neighborhoods of z and no other marks. It has positive probability since the total rate is finite and z is a support point. For sufficiently narrow neighborhoods its M<c, and S remains such that the kink (1−S)/2 lies strictly in (c,d). All these configurations have strict interior upward kink in their loss upon insertion. This contradicts the gap convexity lemma §4. Thus there are no gaps, and the support is exactly (0,b] in the relative topology.

The insertion function consequently vanishes throughout that interval. This does not imply the intensity is Lebesgue-absolutely-continuous, only that every subinterval has positive mass.

## 7. Upper endpoint cannot exceed one third

We show for any configuration that its insertion loss is a convex function of u on the entire interval (1/3,1/2). On either side of u=M, it is a max of two affine functions as in §4. The only possible change in convexity is at u=M, where the maximum-mark constraint switches. If M≤1/3 or M≥1/2 the switch is outside the interval. If 1/3<M<1/2, then S≥M gives S+2M>1. In a neighborhood of u=M on both sides, the increasing affine term S+u strictly dominates the other branch, so the loss is locally the same linear function and there is no downward kink. Thus convexity holds on every compact subinterval of (1/3,1/2), including if a switch occurs inside it.

If b>1/3, take any nonempty closed interval [c,d] strictly inside (1/3,b) (so d<1/2 can always be ensured). D vanishes at its endpoints and everywhere inside by §6. But the same small-mark construction of §6 produces, with positive probability, configurations with M<c and kink (1−S)/2 strictly between c and d, as support accumulates at zero. All configurations give convex insertion loss on this interval and those configurations give strict secant deficit. Therefore D<0 somewhere (indeed throughout the interior), impossible by (1). We conclude b≤1/3.

This completes the theorem's existence, finite-rate, balance and full-interval support parts. The upper endpoint might be 1/3 or smaller; no proof of equality is claimed here.

## 8. Explicit rational counterexamples to the old one-third conjecture

The pure 1/3 intensity is minimized at the unique positive λ satisfying exp(λ)=λ+2, with value
  v_3=λ/3+(1+λ/3)/(λ+2).
The expression on the right is strictly increasing in λ>0 (its derivative is 1/3−1/[3(λ+2)^2]>0). Using the rational bound λ>1.146192 proved by Taylor exponential enclosure, the checker certifies a simple rational lower v_3>.821345.

For a two-mark law Λ=(3/20) δ_(1/6)+(107/100) δ_(1/3), put μ=3/20, λ'=107/100. Independent Poisson small/large counts show its expected loss exactly
  λ'/3+μ/6 + e^(-(λ'+μ))[
    1+Σ_(j=1)^4 (5−j) μ^j/(6 j!) + λ'(1/3+μ/6)].
Indeed the only unsaturated cases with a large mark contain exactly one large mark and zero or one small marks. With no large mark, the positive slack is 1 for no marks and (5−j)/6 for j=1,...,4 small marks. The displayed exact expression is <.821334 by rational Taylor enclosure, strictly below the stated lower on v_3 and in particular <.822 used in §5.3.

A stronger four-mark rational witness uses intensity 1/10 at 1/12, 1/20 at 1/6, 1/10 at 1/4 and 51/50 at 1/3. Its total rate is 127/100, its mean sum 229/600, and the exact nonnegative slack expectation has numerator
  H=227244596610921067/145152000000000000
times e^(-127/100). Thus its expected loss is 229/600+ e^(-127/100)H<.821327, also certified by Taylor enclosure. The finite algebra for H is direct: with marks j/12, the generating series exp(Σ_(i≤j) λ_i t^i) enumerates unnormalized count weights with max mark at most j/12. Subtract the series up to previous mark to restrict to max exactly j/12, and sum coefficients at total sum s/12 with positive deficit (12−s−j)/12. Only finitely many polynomial coefficients s+j<12 occur. The empty case contributes one. The standard-library verifier implements this literal finite sum with rational fractions.

These counterexamples and the negative Hessian §5.2 refute the old Poisson one-third conjecture; we preserve the historical statement as such rather than quietly weakening it. The new theorem in fact excludes every finite-atom solution, not just pure one-mark ones. A natural deeper question is the actual interval endpoint and regularity of the optimal finite intensity. Its support is now precisely determined up to the endpoint b, but no measure density, exact value, or uniqueness has been proved.

## 9. Exact controls

The native checker uses only the Python standard library. It verifies:
- strict Taylor enclosures for the positive exponential involved in both rational witnesses and in the only stationary N=4 finite-support rate bracket;
- exact finite rational slack generating coefficients for both witnesses, and a strict rational lower on the N=4 candidate;
- the signed quadratic kernel identity and dominance inequalities for every tested reciprocal arity, independently of numerical λ roots;
- geometric-amplitude lattice and gap/kink exclusions on finite representative grids.
The existence, variational and continuum support arguments are analytic, not empirical consequences of these controls.
