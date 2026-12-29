# Quantitative complex-valency nets with only O(d²) real-projection intervals

This strengthens the preceding complex-valency thickness criterion. It uses the source 05-rates.tex singleton-word rate theorem rather than summing over a logarithmically large Whitney cover. Fix algebraic degree d≥2, 0<λ<3 and the original critical m=6−2λ²/3. For a law g on an interval I of length L≤1 satisfying the original derivative bounds, suppose its graph extends holomorphically to the disk centered at the midpoint of I of radius (1/2+κ)L, where κ>0 may vary with the instance. Then, in the original strong primal and dual models,
   P=O_{d,λ}(R[1+α(X)]),
   D=O_{d,λ}(R ln(2+α(X))),
   X=min{R,1+ln_+(1/κ)}.                                  (1)

If instead the graph is known only to lie on a degree≤d irreducible complex polynomial P(s,y), let Σ contain the complex zeros of its y-leading coefficient and Res_y(P,P_y). Whenever δ=dist(I,Σ)>0, the same bounds hold globally with
   X=min{R,1+ln_+(L/δ)}.                                  (2)
For fixed d the proof needs only a bounded number of shape intervals, not log(L/δ) intervals. Constants are uniform in actual coefficients. These are upper bounds; no matching lower bound from the complex distance alone is asserted. At δ=0 this discriminant-separation criterion says nothing, even if a particular branch analytically extends past irrelevant discriminant points.

## 1. Quantitative middle-half fraction from complex valency

As proved in the preceding theorem, the real nonnegative actual curvature deficit h is either constant or p-valent on any disk of holomorphic graph extension, with p≤3d(d−1), by its numerator identity and Bézout. This bound excludes the branch-constant case separately. We use again Biernacki's estimate quoted precisely in Batenkov–Yomdin, arXiv:1411.7629v1, Theorem 2.1: after normalizing max_{0≤j≤p}|a_j|=1 on the unit disk, the remaining Taylor coefficients of a p-valent analytic function satisfy |a_k|≤C_p k^{2p}.

Set r=1/(1+2κ). For κ≥1/2 the previous fixed-thickness theorem already proves uniform positive middle fraction, by restricting to a disk of radius the interval's full length. Thus take 0<κ<1/2, so r∈(1/2,1). The normalized analytic series f, real nonnegative on [−r,r], has a uniform positive integral over [−1/4,1/4], by the same compactness proof: otherwise a sequence with its first p+1 coefficients normalized has a nonzero analytic limit which is nonnegative and identically zero on this interval, impossible. This argument uses uniform convergence on a fixed compact subdisk, not near the moving endpoints.

On the *full* real interval, the coefficient estimate gives
   sup_{|x|≤r}|f(x)| ≤ C'_p (1−r)^{−(2p+1)}.
Indeed for integer q=2p, k^q≤q! binom(k+q,q) and the associated series sums to q!/(1−r)^{q+1}. The finite first coefficients are harmless. Since the middle-half [−r/2,r/2] contains [−1/4,1/4], the real middle-fraction ratio consequently obeys
   ∫_{−r/2}^{r/2} f / ∫_{−r}^{r} f ≥ c_p (1−r)^{2p+1}
                                         ≥ c'_p κ^{2p+1}.  (3)
Constant positive f has middle ratio 1/2, and the identically zero deficit has the source's balanced-weight convention.

Every subinterval of I inherits the same relative disk margin by the triangle inequality for its midpoint and length. Hence (3) holds at all required shape-secants. The exponential A',E weights of the monograph are bounded between positive constants under the slope budgets after a harmless common shape normalization. Its secant endpoint weights are consequently at least η≥c_{d,λ} min(1,κ)^{2p+1}. 

## 2. Use the original quantitative coloring theorem

In 05-rates.tex, §"Three visits at one end" and §"Cost of the singleton word", the general rate argument assumes both secant weights at least η. It gives singleton-word factor
   Φ(n)=1+α(min{n,1+ln(1/η)})
and strong costs P=O_λ(R Φ(R)) and D=O_λ(R[1+ln Φ(R)]).
Substitution of (3) gives exactly (1), because p is fixed by d and multiplying the argument of α by a fixed constant changes it by at most a fixed additive constant. This use is of the source's general quantitative weight premise, not merely its separate Lipschitz-curvature sufficient example.

## 3. Finite discriminant set: project to real axis, do not use a long Whitney cover

The exceptional set Σ is finite for the irreducible relation, with |Σ|=O(d²), by the usual resultant degree bound (positive y-degree after selecting the graph factor). On every simply connected disk avoiding Σ the algebraic graph root continues as a single holomorphic graph: roots remain finite, distinct and locally analytic, and monodromy is trivial on the disk.

Cut I at the distinct real projections Re(σ) of σ∈Σ lying inside I. There are at most |Σ|+1 nontrivial intervals. For any one J=[u,v] of length l, and any exceptional point σ, its real projection is outside the interior of J. If c is the midpoint and a the horizontal distance of Re(σ) from the nearer endpoint of J, then
   |σ−c|²=(l/2+a)²+(Im σ)²
           ≥ l²/4+a²+(Im σ)² ≥ l²/4+δ²,
because every endpoint is in I. This holds also for a projection exactly at an endpoint. Thus the disk D(c,sqrt(l²/4+δ²/2)) avoids Σ strictly. In particular it contains the disk of radius (1/2+κ₀)l with
   κ₀=(1/4) min{1,(δ/L)²}>0.
For example κ₀+κ₀²≤(5/16)min{1,(δ/L)²}≤δ²/(2l²), verifying the radius inequality. The actual real graph branch extends to this disk and matches its real restriction by uniqueness.

Use (1) on these O(d²) pieces, with ln_+(1/κ₀)=O(1+ln_+(L/δ)). For primal sum O(d²) strong nets at the original threshold. For dual divide the absolute depth threshold among the finitely many shape parts and sum as in the preceding theorem. If there are K parts (bounded in d), any relative reciprocal threshold R_i is at most KR, and α(KR) differs from α(R) by at most an additive constant depending only on K. This proves (2).

If Σ is empty there is no need to split and the graph branch extends to any finite disk, hence (1) gives uniform linear. The projection partition is a significant improvement over the coarse Whitney count: a singularity close to the interior no longer forces logarithmically many linear subproblems. Its influence enters through the actual p-valent mass ratio and inverse Ackermann rate.

## 4. Exact finite controls

The companion pure Fraction checker independently validates the real-projection splitting inequalities and strict complex disk exclusions for several rational complex exceptional sets, including distances as small as 2^(−64). It checks the polynomial-series bound k^q≤q! binom(k+q,q) for q=2p through the cubic valency bound p=18. The analytic p-valency and compactness argument is as above; these checks verify the quantitative conversion and geometric partition, not a numerical estimate of Biernacki's universal constants.
