# Universal thin correction for centrally symmetric convex bodies with a centered finite-type cap

The long-thin periodic piercing correction depends only on the local axial support geometry, not on the remainder of the convex body, under a precise centered-cap condition.

Let C be any compact centrally symmetric convex body in the plane, origin in its interior, normalized so its vertical support is exactly |y|≤1 and its only support points on y=±1 are (0,±1). Suppose in a neighborhood of x=0 its actual upper boundary graph is
                      f(x)=1−λ |x|^p+o(|x|^p),          (1)
with finite p≥1 and λ>0; central symmetry supplies the corresponding lower graph. No smoothness or definability away from these two cap points is required. Write C_K=diag(K,1) C. For all translations and rotations of b C_K with fixed area V_C s, s=K b², define δ_{m,C}(K)=inf sρ for periodic stocks with exactly m distinct motif residues. For a fixed stock let
         R_{C,K}(P)=max_{c,U unit} min_{q∈P} γ_C(U·(q−c)/K, N·(q−c)),
where γ_C is the true Minkowski gauge of C and N perpendicular to U. Then δ_{m,C}(K)/K=inf m R_{C,K}²/A as usual.

**Theorem.** For every fixed integer m≥1, the actual optimized coefficient is universal:
                δ_{m,C}(K)/K = c_m + pλ a_{m,p} K^(−p)+o(K^(−p)),      (2)
where c_m is the previous maximal-empty-strip coefficient and a_{m,p}>0 is the exact optimized finite-p superellipse coefficient (known to exist for every real p≥1). In particular only p and λ in (1) matter for the first correction, however irregular other portions of C are.

More strongly on any fixed compact family of reduced period shapes with bounded motif number and the usual lower G≥h/m, let D={pλ|x|^p+|y|^p≤1}, a horizontally scaled p-ball. Uniformly over actual stocks in that family,
                  R_{C,K}(P)^p−R_{D,K}(P)^p=o(K^(−p)).               (3)
For a fixed stock, this gives the exact two-row variational coefficient of the preceding p-ball theorem multiplied by pλ:
        R_{C,K}(P)^p=(G/2)^p+pλ Λ_p(P) K^(−p)+o_P(K^(−p)).
The exponent p=1 is included using a separate true cusp argument. A centered flat supporting face instead yields the exact strip plateau when it contains an interval around x=0 at y=1, as noted at the end. The centered-support hypothesis cannot be dropped without changing even the leading coefficient.

## 1. Uniform local cap expansion and actual geometric baseline

For bounded tangential T and |N| in a compact positive interval ([a_-,a_+]), let b=γ_C(T/K,N). As K→∞, uniformly in these values, b→|N| (continuity and normalized vertical radius) and the normalized boundary point is near the centered top or bottom. The radial boundary equation with b gives
     b−|N|= λ |T|^p/(b^(p−1) K^p)+o(K^(−p)).
This follows directly from (1) at x=T/(K b), with central symmetry for negative N; upper/lower graphs describe the actual radial boundary there. The remainder is uniform because x→0 uniformly and b stays bounded away from zero. Hence
           γ_C(T/K,N)^p = |N|^p + pλ |T|^p/K^p + o(K^(−p)).          (4)
The comparison body D has exactly the same leading cap law (1), and its gauge power is exactly the first two terms on the right. Thus (4) gives a uniform local comparison on bounded tangential, positively bounded normal components. The essential issue is to prove that true maximizing queries of either body may use just such actual sites; a formal local expansion alone would not do so.

Within a compact family of reduced periods normalized shortest length one (we may take 0≤u≤1/2, sqrt3/2≤h≤20 for the eventual optimizer), put a=G/2. Then a is uniformly between a positive a_-=1/(4m) and a_+=10. For some ε>0 and positive constants λ_-,λ_+, the actual upper and lower caps imply for |x|<ε:
  C contains the vertical segment |y|≤1−λ_+|x|^p;
  every (x,y)∈C has |y|≤1−λ_-|x|^p.
On the compact region of C with |x|≥ε the maximum |y| is at most 1−γ for some γ>0 by uniqueness of centered support. These are direct consequences of (1) and central symmetry.

Apply the actual sign-directed row lemma: for every center/angle an actual site has |N|≤a and displacement bounded by a constant on the compact family. The cap inclusion then yields an actual gauge≤a+B/K^p for uniformly large K. Explicitly if |T|≤D₀ choose b=a+B/K^p with B>λ_+D₀^p/a_-^(p−1); for large K the normalized x lies within ε and b−a≥λ_+ |T|^p/(b^(p−1)K^p), so the actual point is strictly in b C_K. This gives the uniform upper. The strip baseline R≥a follows since C_K lies in |N|≤b.

We also need a strict uniform lower correction of order K^(−p). At an actual maximum strip of primitive length l≤m and row spacing s=h/l, choose its midline tangent phase in the largest gap of the ≤3m actual nearby-row phases as before. Then every site has |N|≥a; those with |N|≤a+s/2 have |T|≥l/(6m)≥1/(6m), others have strictly greater normal. If at this query a site's gauge b stays within some fixed ε₀>0 of a, choose ε₀ uniformly small (using a_->0 and the cap separation γ) so that b<a+s/2, b≤11, and |N|/b≥a/(a+ε₀)>1−γ. Thus it lies in the near-cap range and in the prescribed row band. Membership implies
               b−a≥ b−|N|≥ λ_- |T|^p/(b^(p−1)K^p)
                    ≥ λ_- (1/(6m))^p/(11^(p−1)K^p).
If b≥a+ε₀ the same type of lower is immediate for large K. Consequently the true R has
                    a+c/K^p ≤ R_{C,K}(P) ≤ a+B/K^p                  (5)
with uniform c>0, B finite on the compact family. The same holds for D. All these bounds are true body containment tests, not replacements by bounding ellipses.

## 2. True maximizing-query localization

Fix an arbitrary optimal test center/angle for either C or D (maxima exist by periodic compactness and coercivity for fixed K). Use the fixed Dirichlet approximation Q from the earlier finite-window theorem: the approximating short primitive period has length 1≤l≤L, |sinθ|l<G/16, cosθ>3/4, nearest actual row normal distance d₀≤a, and a sign-directed actual site of displacement≤D₀. All constants uniform on the compact family. Choose its tangent magnitude between l and 2l with the canceling sign.

If d₀≤a/2 the actual normal magnitude is≤a/2, so the cap inclusion gives gauge≤a/2+B'/K^p<a for large K, impossible for a true maximizing query. Otherwise the normal cancellation does not reverse sign and gives actual normal≤a−s with
                    s=a−d₀+l|sinθ|.
Here a−s≥3a/8, uniformly positive. The same cap inclusion, now with base radius a−s and bounded tangent D₀, gives gauge≤a−s+B'/K^p. Consequently the baseline at a maximizing query implies
                   a−d₀=O(K^−p),  |sinθ|=O(K^−p).                 (6)
These facts depend only on a genuine row witness and apply uniformly, even if many projected rows are about to coalesce.

For p=1, the terms in (6) alone would not rule out large tangential displacement, so use the additional positive lower in (5). First note the global convex consequence of the centered cusp (1):
                             C⊂{|y|+λ|x|≤1}.                      (7)
Indeed concavity of the upper boundary graph gives every right secant slope≤f'_+(0)=−λ, and every left slope≥f'_−(0)=λ, so f(x)≤1−λ|x| throughout its horizontal projection interval. Central symmetry gives the lower boundary as well. The comparison body D is exactly this diamond. Thus for every point globally γ_C(x,y)≥|y|+λ|x|.

At a maximizing query take instead the closer sign-compatible point on the same actual nearest row (0≤|t|≤l). Its normal magnitude stays uniformly positive because d₀>a/2, cosθ>3/4 and the angular cancellation is small; its tangent is bounded. For p=1, the uniform local expansion gives gauge |N|+λ|T|/K+o(K^−1). The sign-directed geometry thus bounds this real candidate by
              a + l max(0, λ/K−|sinθ|)
                    + λ a|sinθ|/K + o(K^−1).
Multiplying the excess by K and using (5)–(6), the final two terms tend uniformly to zero. Since l≤L, a fixed positive lower c forces
                          K|sinθ| ≤ λ−η                              (8)
for some uniform η>0 (e.g. any smaller positive than both c/(2L) and λ/4). This is the cusp analogue of the diamond angle exclusion; a purely local linear coercivity argument without (7)–(8) would be insufficient.

## 3. Uniform actual winner bounds at either body's maximizing queries

At a maximizing query of either C or D, consider both models' actual site minima. For either model the sign-directed point gives candidate gauge≤a+B/K^p. Since each actual body is bounded, any potential winning site has actual normal |N|≤11 and tangent |T|=O(K) uniformly (horizontal support width bounded at this scale). Thus its displacement is O(K). In the approximating period coordinates (t,y), all actual sites have |y|≥d₀, and the actual normal relation and (6) imply |y|=O(1).

For p>1, moreover |N|≥a−O(1/K^(p−1)) uniformly using the O(K) displacement. Because the candidate gauge b≤a+B/K^p, its normalized absolute vertical component tends uniformly to one. By the centered-support uniqueness noted in Section 1 its normalized horizontal component must tend to zero uniformly. The cap lower in Section 1 therefore applies and gives for an actual candidate
                    b≥|N|+λ_- |T|^p/(11^(p−1) K^p).
In approximating coordinates (6) and bounded |y| give
       K^p(|N|−a)≥−C(1+|t|),
and |T|≥c'|t|−C'' from the small angle. Consequently
                  K^p(b−a)≥c'''|t|^p−C''''(1+|t|).
The candidate upper is bounded, and p>1 forces |t| bounded, uniformly in the two models and actual stock. This makes N close to a at the sharper O(K^−p) rate.

For p=1, use the global diamond lower (7) and the angle exclusion (8). The same triangle inequalities give for either model
  K(b−a) ≥ K(|y|cosθ−a) − λ |y||sinθ|
                         + |t|(λ cosθ−K|sinθ|)
            ≥ −C+(η/2)|t|
for all sufficiently large K, using (6), bounded |y|, and cosθ→1. Thus |t| is also uniformly bounded in the cusp case, and normal is a+O(K^−1). Crucially this bound holds for winners of **both** models at either model's maximizing query; it is not a fixed-stock row separation assumption. Body C may have no definable description, which is immaterial here.

At each such query, all actual minimizing sites of either model are now in the uniform range of (4). Evaluate the C-minimizer in the D gauge and the D-minimizer in the C gauge: the two true minima of gauge powers differ by o(K^−p) uniformly. Taking a maximizing query of C and a maximizing query of D in turn proves both inequalities for their actual global worst radii, hence (3). This argument does not require a uniform finite-site representation at low-value queries, or any compactness of a space of convex bodies.

## 4. Transfer to actual optimized periodic density

The two normalized rates at fixed stock differ by o(K^−p) uniformly on compact reduced shapes, since converting the positive bounded power radii to squared radii has uniformly bounded derivative on the pertinent compact interval. For any fixed m, the upper (5) applied to a true strip-minimizing stock (h<16) gives mδ_{m,C}/K≤m c_m+O(K^−p)<5 for all large K; the strip baseline rules out h>20 from a better optimizer, as before. The same holds for D. Thus both actual infima may be compared in that same compact stock family, with uniform little-o error, without presuming that a strip optimizer remains an actual finite-K optimizer.

Now diag(K,1) D is exactly the unit p-ball stretched horizontally by K'=K/(pλ)^(1/p). Its physical area reference is V_D=V_p/(pλ)^(1/p), so the normalized rate m b²/h agrees exactly with the p-ball rate δ_{m,p}(K')/K'. Combining (3) with the proven δ_{m,p}(K')/K'=c_m+a_{m,p} (K')^(−p)+o((K')^(−p)) gives (2). For a fixed stock the same reasoning uses Λ_p(P) instead of the optimized coefficient, proving the corresponding fixed-stock power formula. This universality requires only the symmetric local asymptotic (1), not convex-body definability, polynomial degree, global smoothness, or uniqueness of the optimal motif. In particular the exponent and coefficient depend on the actual cap germ in these normalized coordinates.

For comparison, if C has a flat horizontal top segment containing (0,1) in its relative interior (rather than the unique top assumed above), central symmetry and convexity imply [-ε,ε]×[-1,1]⊂C for some ε>0. At the actual strip minimizer, the bounded sign-directed witness gives |N|≤G/2 and |T|<D. For K≥2D/(ε G), the body with b=G/2 already contains that actual site at every angle/center; the strip lower gives exact closed-cover plateau c_m, and open infimum c_m by enlarging radius. Thus flat caps are qualitatively different, not just a very high finite exponent.

## 5. Necessary centering: an exact off-center counterexample

The hypothesis that the extremal support points have x=0 is not cosmetic. Let C_α be the sheared Euclidean unit disk
                       (x−α y)²+y²≤1
for some real α≠0. Its vertical support is still ±1 and its boundary is smooth; however the top is (α,1), not (0,1). The stretched body C_{α,K} is the image of the disk by the matrix [[K,Kα],[0,1]], with determinant K. Its exact singular semiaxis ratio is
 K_eff = λ_max / K,
       λ_max=(tr+sqrt(tr²−4K²))/2,
       tr=K²(1+α²)+1.
This follows from the actual positive quadratic form's two eigenvalues and area determinant; rotations include all orientations of this real ellipse. Here K_eff/K→1+α². The normalized area reference is still π, and δ for this family equals the existing ellipse δ_{m,2}(K_eff). Therefore its optimized rate tends to
                      δ_{m,C_α}(K)/K→(1+α²)c_m,
not c_m. Even its leading coefficient changes. This is a genuine physical counterexample to dropping centering; we do not generalize the normalized finite-type formula to arbitrary off-center support shapes.

## 6. Actual controls

The replay constructs centrally symmetric convex bodies that share the same p,λ cap coefficient but differ away from the cap, directly tests their literal gauge powers/inequalities at original rational physical query points, and verifies numerical/interval convergence to the same effective p-ball local coefficient in a fixed actual stock. It also retains exact p=1 cusp and p=2 off-center controls. The universal theorem above is analytic and does not rely on a finite model of the arbitrary boundary.
