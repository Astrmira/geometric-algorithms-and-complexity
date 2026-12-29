# Full robust strong-net phase for variable aspect, arbitrary scales, and a prescribed angle arc

Fix δ∈(0,1), R≥2, K≥1, and a nonempty prescribed arc of major-axis directions of width β∈[0,π] modulo π (a fixed single direction if β=0). Let F(K,β) contain all translated planar ellipses with arbitrary positive semiaxes a≥b, aspect η=a/b≤K, and major direction in this arc. The inner fixed-relative-margin incidence is as in the previous theorem: enough stock points/ellipses on the (1−δ)-homothets, hit the ordinary ellipses. The joint sharp result is
  Pδ(F(K,β),R) ≍δ R log(2+ min{ln K,ln R} + min{Kβ,R}),
  Dδ(F(K,β),R) ≍δ R log(2+ min{K,R}).                       (1)
Constants are uniform over K,R,β and depend only on δ. This is for the full stated aspect/scale/rotation class; not every arbitrary prescribed shape subset need attain this lower. In particular if K=1 the family is circles and both sides linear; if β=0 the primal exhibits the original robust rectangle-like double logarithm and the dual full logarithm in the unrestricted aspect limit. With β>0 fixed, the primal also reaches the full logarithmic regime when K≳R/β.

Two previously established results are used:
(A) The exact robust coarse-width classification of prescribed coaxial actual semiaxes pairs, c4-robust-prescribed-shape-coarse-width-theorem.md. This gives, after logarithm bin quantization, primal Θδ(R log(2+min(w,1+ln R))), dual Θδ(R min(w,1+ln R)).
(B) The exact robust fixed normalized aspect K and free scale/angle arc result, c4-robust-free-scale-rotated-ellipse-aspect-phase-theorem.md, with both sides Θδ(R log(2+min(Kβ,R))). Its lower is already achieved by congruent ellipses and imports the explicit finite line-grid lower of Hoshen–Samotij arXiv:2608.11457v1 via actual strict physical incidence transfers.

## 1. Two lower bounds

Restrict F to a fixed major direction within the prescribed arc. The actual semiaxis family S={(a,b):1≤a/b≤K} has coarse coordinate bin width wδ(S) ≍δ 1+ln K: in base c=1+δ/4, each rounded bin difference i−j lies in an integer interval of length ≤2+ln K/ln c; each fixed difference is a coordinatewise chain. Conversely the actual pairs (a,b)=(c^i,c^{−i}), i=0,...,floor(ln K/(2ln c)), have bin pairs (i,−i), a genuine antichain (including K=1). Their ratios are≤K. Thus (A) gives the coaxial primal lower Ωδ(R log(2+min(ln K,ln R))) and the dual Ωδ(R log(2+min(K,R))), the latter already matching (1).

Restrict also to the maximum single aspect η=K with free angle arc. The prior (B) yields primal Ωδ(R log(2+min(Kβ,R))). The maximum of these two logarithmic terms differs from the displayed combined log by at most fixed constant factors. Both lower bounds use actual permitted physical families, not the simultaneous union of two unrelated range spaces. The dual bound needs only the first.

## 2. Primal upper by splitting angularly invisible and angularly resolved aspects

Use reference θ0 an endpoint of the angle arc. Set τ=δ/64. Let η=a/b. The normalized determinant-one linear shape matrix is Aη=diag(√η,1/√η), and write s=√(ab) for its actual common scale. The norm in orientation θ is qηθ(z)=||Aη^{-1}R_{−θ}z||₂.

### Low aspects: ηβ≤τ

For every unit z, comparing qηθ to qηθ0 gives multiplicative factor at most 1+ηβ≤1+τ in either direction, by the conjugated rotation estimate. Replace E={qηθ(x−c)≤s} by the fixed-direction ellipse W={qηθ0(x−c)≤s/(1+τ)}. W lies in E. Every point of the inner (1−δ)-homothet of E lies in the inner (1−δ/2)-homothet of W, since
      (1+τ)²(1−δ) ≤ 1−δ/2.
Indeed (1+δ/64)²≤1+δ/16, so the left is at most (1+δ/16)(1−δ)≤1−15δ/16. The same strict norm comparisons handle open conventions. Thus every low-aspect heavy query transfers to a coaxial robust query at margin δ/2, which still has aspect≤K. Apply (A) to the larger coaxial family at that margin. This uses
               Oδ(R log(2+min(ln K,ln R)))
points and services the whole low-aspect part irrespective of its actual size scales. For β=0 there is no remaining part.

### High aspects: ηβ>τ

If nonempty and β>0, put η0=max(1,τ/β). Cover [η0,K] by multiplicative bins with representative η_j and log-spacing at most τ/2, using geometric progression (shortening last bin if needed). For the jth bin take angular representatives across width β with spacing at most τ/(2η_j). Their number is O(1+η_jβ/τ). Every actual normalized norm in this bin is within a factor 1+δ/16 in both directions of its corresponding representative normalized norm: the diagonal shape ratio has norm at most exp(τ/4) and inverse norm same, while the conjugated angular difference at the representative has norm and inverse norm ≤1+τ/2. Multiplying yields at most exp(τ/4)(1+τ/2)<1+δ/16. This comparison does not change actual common scale s.

The total number J of representatives is Oδ(1+Kβ). To check this uniformly, geometric-series summation bounds Ση_jβ by Oδ(Kβ). The number of aspect bins is Oδ(1+ln(K/η0)). If η0=τ/β, this is Oδ(1+ln(Kβ/τ))=Oδ(1+Kβ) in the nonempty case. If η0=1 then β≥τ, and ln K≤ln(Kβ/τ) yields the same bound. Thus no factor ln K remains at unexpectedly tiny β.

Use the primal dyadic minimal-heavy-cell proof from (B) in each of these J charts. That proof assumes precisely a multiplicative 1+δ/16 bound on normalized norm in both directions and arbitrary actual scale s, not equality of the aspect. The robust inner sites lie in Oδ(1) dyadic cells at the designated scale, all contained in the original ellipse. Each chart has ≤CδR inclusion-minimal heavy cells, for a canonical total Oδ(RJ). Sampling with probability Oδ(R log(2+J)/N) and repair gives a high-aspect net Oδ(R log(2+Kβ)); the bounded VC upper caps it at O(R log(2+R)). Thus use Oδ(R log(2+min(Kβ,R))) points. The union of the low and high nets services every robust-heavy original ellipse. The sum is within a factor two of the desired combined bound.

## 3. Dual upper by shape-independent Euclidean grid

No angular discretization is needed for this side. For every actual scale s=√(ab) and aspect η≤K, its Euclidean inradius is b=s/√η≥s/√K, area πs². Choose for this ellipse a dyadic grid side length h between δs/(16√K) and δs/(8√K). Every cell meeting the inner (1−δ)-homothet has closure strictly inside the original, by the inradius bound; assign all cells whose closures it contains in its interior. Their number is at most πs²/h²≤256πK/δ². Therefore each label is a union of Oδ(K) dyadic cells at its own particular level, covering its entire robust inner ellipse and contained in its ordinary ellipse.

Apply the finite witness-pair and DFS interval-cover lemma proved in (B): the dataset labels become at most Q=Oδ(K) consecutive intervals on one finite query ordering; total membership changes ≤2QN. Greedy blocks with capped changes have canonical heavy intersections and yield O(R log(2+Q)) strong selections. With the finite-VC cap O(R log(2+R)), this is the desired dual upper in (1). No assumptions about rotation distribution, correlations between scales, or chosen directions beyond the class description enter the dual argument.

## 4. Checks and scope

The newly split metric covering upper is checked with rational determinant-one ellipse metric matrices; strict Loewner bounds verify every actual normalized metric against its selected chart. The preceding free-scale upper replay independently verifies the dyadic argument that consumes these charts, and the congruent physical lower and coarse-width physical lower replays verify the two lower transfers. We do not claim a zero-margin analogue. In particular bounded K,β gives a uniform linear robust strong net for fixed δ, not necessarily a linear ordinary strong net at δ=0.
