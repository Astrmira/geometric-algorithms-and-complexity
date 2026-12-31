# A5: exact asymptotic first-saving thresholds at gaps 2, 3, 4

Take c dominant equal-radius simplicial parts of size M=K+h, one smaller part of size K, and the prescribed sharp margin of the earlier A5 results. Write d0=1+c(M-1) for the forced old rigid dimension. If c_min(K,h) is the least c admitting total dimension at most d0+K-2, then for each fixed h in {1,2,3,4},

    lim_{K→∞} c_min(K,h) h²/K = α_h = h+4+2 sqrt(2h+4).

The previous h=1 theorem is reproduced; this packet adds h=2,3,4. In particular the unscaled c_min/K constants for h=2,3,4 are respectively (6+4 sqrt2)/4, (7+2 sqrt10)/9, (8+4 sqrt3)/16. We neither assert a finite-K exact threshold nor all gaps h≥5. The upper construction below actually works for every fixed positive h.

## 1. Genuine Euclidean upper construction, arbitrary fixed h

Set δ=1/(2M-1), a=(M-1)δ, b=Mδ. Each dominant part has vectors sqrt(b)e+f_j with a regular contrast M-simplex f_j in its own (M-1)-dimensional orthogonal subspace: ||f_j||²=a, f_j·f_l=-δ for j≠l, sum f_j=0. Separate parts have disjoint contrast spaces, so their cross dots are b. This realizes the prescribed sharp full table (same-part dot ≤a, different-part dot ≥b). For each smaller point choose coordinates y=(sqrt(b)+s)e+W+z, with free z orthogonal to old rigid span. In any old part the projections W·f_j must be ≥-sqrt(b)s. Partition the M labels into sets of sizes r=floor(M/2) and r'=M−r. For the first special contrast take projections sqrt(b)s (r'/r) on the first set and -sqrt(b)s elsewhere; for the second swap the sets and use the reciprocal ratio on its positive set. Both projection arrays sum to zero and meet all lower constraints. Since sum f_j f_j^T=b I on its span, their squared norms are M(r'/r)s² and M(r/r')s², while their inner product is exactly -M s². In half of the c old parts exchange the two assigned projection arrays; take c even, which changes asymptotic c by at most one. Both total W norms are then cM κ_M s² with κ_M=(r'/r+r/r')/2→1, and their pair product is -cM s².

Use two special smaller labels with equal s>0 and free vector sqrt(Z)g, where g is a unit direction. They choose the balanced complementary W just described in every old part. Their norm constraint and mutual dot constraint are exactly

    Z ≤ a-2sqrt(b)s-[1+cM κ_M]s²,
    Z ≤ -δ-2sqrt(b)s+(cM-1)s².

Other K-2 labels have s=W=0 and free vectors with common g-coordinate -t, t=(δ+sqrt(b)s)/sqrt(Z), and a regular (K-2)-vertex simplex in g-perpendicular free dimension K-3. Give that simplex squared norm a−t². Then each full norm equals one and their mutual free dots are at most −δ iff

    t² ≤ (h+2)δ/(K-2),
    equivalently Z ≥ (K-2)δ(1+sqrt(b)s/δ)²/(h+2).

The two-special to other-small dots are exactly a, and all cross-to-old inequalities hold. We choose Z equal to the first displayed upper bound to ensure the two special full norms are exactly one. Total free dimension K−2.

Fix any α>α_h and choose even integers c(K) with c h²/K→α. Initially take θ=sqrt(8/α)<θ_h=4(sqrt((h+2)/2)-1)/h; the normalized upper bounds on Z/(Kδ) both tend to 1/2 (the first tends to 1-α θ²/16, the second to α θ²/16). The normalized lower bound tends to (1+hθ/4)²/(h+2), strictly less than 1/2 since θ<θ_h. Increase θ by a sufficiently small fixed positive amount, keeping θ<θ_h, so that the first limiting upper bound remains strictly above the lower bound, and now is strictly below the second upper bound. Set s=hδθ/(4sqrt(b)) and Z exactly equal to the first finite upper bound. All exact finite inequalities, with unit norms, hold for every sufficiently large K. This proves limsup≤α_h.

## 2. General finite necessary conditions and limit

The rigid-coordinate inequalities and actual common-barycenter deficit derivation are the same as in the h=1 previous packets, with ||zbar||²≤hδ/K−2sqrt(b)S/K. Here S=sum s_i. Saving at least one free dimension implies an affine dependence of the K free vectors; disjoint probability supports P,N have common free barycenter z*, squared norm Z. Let their s means u≤v, p=u/S, q=v/S, θ=2sqrt(b)S/(hδ), and let ν be maximum N weight. The compact domain is

    θ∈[0,1], 0≤p≤q, p+q≤1, 0≤ν≤1, q≤ν(1−p).

Use α=c h²/K, A=α θ²/4, ρ=M/K=1+h/K. The sum-square probability cap is N2≤g(ν)=min(ν,ν²+(1−ν)²), and the common barycenter argument gives Z/(Kδ)≤min(Apq,ρ g/(1+g))=z. The actual cross deficit D* satisfies

    D*/(Kδ) ≥ Apq−Z/(Kδ)−e_K,
    e_K=(1+h/2+h²/4)/K.

Indeed the exact discarded terms 1/K, hθ(p+q)/(2K), uv/(Kδ)≤h²/(4MK) are bounded by e_K. Set d=max(0,Apq−z−e_K). The same sum of row deficits over disjoint supports gives the two finite necessary inequalities, now with explicit errors:

    F1=Aq(1−q+p)−hθp/2−2d+sqrt(hz(1−θ)) >1,

    F2=A[q−(q−p)X]−hθq/2+ρ(1−ν)+e_K−d+sqrt(hz(1−θ)) >1,

    X=max(0,[q−(1−ν)(1−p)]/(2ν−1)) for ν>1/2, otherwise 0.

In F1 sum every label's dot with z*, using N on P and P elsewhere, subtracting both disjoint support deficits. In F2 use N as comparator except its maximum-weight label, for which use P; diagonal corrections elsewhere sum to ≤b(1−ν), and subtract P's unweighted deficit. The positive single-label correction and replacing cM−1 by cM cost at most hθ(q−p)/(2K)+h²/(4MK)≤e_K. The final Cauchy term uses the true mean-norm bound above. Both upper expressions increase with z, so its relaxed cap is legitimate. The earlier monotonicity in A (q(1−q+p)−2pq≥0 and q−(q−p)X−pq≥0 using X≤1−p) is unchanged.

For fixed h, as K→∞ only vanishing e_K and ρ−1 are discarded. F1 is continuous; F2 is upper semicontinuous at ν=1/2 because X there is defined as zero and X≥0. If saving were possible for arbitrarily large K at α<α_h, a convergent subsequence in compact parameters would require both limiting F1,F2≥1. The rest excludes this.

## 3. Exact limiting continuum inequalities

At α=α_h define ζ=sqrt((h+2)/2)−1, k=h/(4ζ)=(ζ+2)/2, θ_h=4ζ/h, α_h=8k², h(1−θ_h)=2ζ². In the limiting F1,F2 take ρ=1, e_K=0, so d=Apq−z. The tuple p=q=1/2, ν=1, θ=θ_h gives A=2, z=1/2, F1=F2=1.

Exterior domains are covered by exact fixed-point rational interval arithmetic at scale 2^40, using α_upper computed by exact integer square-root enclosure of sqrt(2h+4), plus the identical outward formulas in the previous h=1 proof. No floating arithmetic is used to accept a box. Postpone only p≥.4, ν≥.9, |θ−θ_h|≤.1; use rational lower and upper θ_h enclosures obtained by integer roots. For h=2,3,4 the full exterior audits close respectively 158409, 438801, 989253 nodes.

The local normalized proof is a direct generalization that tracks the h coefficient rather than reusing h=1 estimates. Set p=1/2−a0, q=1/2+b0, θ=θ_h+Δ, ν=1−ε, d0'=a0−b0, ξ=1/2−z. Then

    ξ=max( ε(1−ε)/[2(1−ε+ε²)], A[(a0−b0)/2+a0 b0]−kΔ−α_hΔ²/16 ),
    X−q=ε(1/2+2b0−a0)/(1−2ε)≥0.

The exact AM-GM loss identity is

    sqrt(h z(1−θ)) = ζ z+k(1−θ)−L,
    2L ≥ (kΔ−ζξ)²/[ζ−ζξ−kΔ].

The limiting expressions simplify exactly using d=Apq−z. Subtracting 1 gives

    F1−1 = A q d0' + hθ a0/2 − (2+ζ)ξ − (h/4+k)Δ − L,
    F2−1 = −hΔ/4 + α_hΔ²/16 − A b0² − hθ b0/2 + ε
            −(1+ζ)ξ − A(a0+b0)(X−q) − L.

For their sum, use A d0'/2≤ξ+kΔ+α_hΔ²/16−A a0 b0; separate (1+2ζ)A d0'/2 and use hθ/2−ζA=−hΔ/2−ζα_hΔ²/4. All linear Δ terms cancel since 2ζk=h/2, leaving

    F1+F2−2 ≤ ε−2ξ +(1+ζ)k²Δ²−h d0'Δ/2−2A b0²−2ζ A a0 b0
               −A(a0+b0)(X−q)−ζα_h d0'Δ²/4−2L.

Finally ε−2ξ≤ε³/(1−ε+ε²). Define r=max(a0,|Δ|,ε)≤1/10 and for r>0 normalized D=Δ/r,E=ε/r,P=a0/r,Q=b0/r,T=P−Q, Ξ=ξ/r. Then D∈[-1,1], E,P∈[0,1], |Q|≤P and some D=±1,E=1 or P=1. Exactly as in the preceding proof, substitute

    θ=θ_h+rD, A=α_hθ²/4,q=1/2+rQ,
    Ξ=max(E(1−rE)/[2(1−rE+r²E²)], A T/2−kD+r(A P Q−α_h D²/16)),
    J=A(P+Q) E(1/2+r(2Q−P))/(1−2rE).

The normalized individual upper bounds and combined bound are

    L1=A q T+hθP/2−(2+ζ)Ξ−(h/4+k)D,
    L2=−hD/4+α_h rD²/16−A rQ²−hθQ/2+E−(1+ζ)Ξ−rJ,
    Lsum=rE³/(1−rE+r²E²)+(1+ζ)k²D²−h T D/2−2A Q²−2ζ A P Q−J
          −ζα_h r T D²/4−(kD−ζΞ)²/[ζ−r(ζΞ+kD)].

Each rational interval box in the four normalized cases is closed when any upper bound L1,L2,Lsum is strictly negative. The local script uses outward fixed-point arithmetic at denominator 2^44, explicitly rejecting any possible nonpositive denominator, and exact integer-root ζ enclosure. It certifies the entire r∈[0,.1] normalized domain, including the continuous extension to r=0, in respectively 2790,13504,39440 nodes for h=2,3,4. At r=0 the original tuple is handled exactly as equality, not by normalizing. No unresolved leaf remains.

Consequently min(F1,F2)<1 except at the one equality tuple, for h=1,2,3,4 at α=α_h. For α<α_h monotonicity in α preserves strict exclusion at every other tuple and at equality both expressions strictly decrease (A<2,z=A/4<1/2). The compact subsequence argument gives liminf≥α_h and the genuine Euclidean construction gives limsup≤α_h.

The fixed h scope matters: the two limiting inequalities by themselves fail to close the domain for some h≥5. Additional deficit/capped-support estimates, not brute extrapolation, are required there.

Reproduction also checks the actual unit-norm upper construction by exact rational squared coordinates for 128 finite parameter banks: h=1,...,32, K∈{10000,10001,1000000,1000001}, 64 even and 64 odd M, 672 exact assertions. These controls verify the contrast projection sums and Gram values as well as the exact physical norm/pair/simplex margins. The limiting lower proof uses the full exterior and normalized local audits, not these sample constructions.
