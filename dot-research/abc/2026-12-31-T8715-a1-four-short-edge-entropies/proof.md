# A1: four distinct uniform short-edge entropy laws for normalized two-label decisions

## Statement and model

This result is a local coding theorem for an actual **two-label** normalized score model, with one given unit anchor. It separates loss objectives that are often conflated in approximate nearest-neighbor design. It is not a claim about end-to-end HNSW recall or storage of a full production graph.

Fix d≥2 and two unit directions p,n∈S^{d−1}, with a=p·n∈[0,1]. Fix 0<R≤1/16 and use the normal cap chart

       m(u)=sqrt(1−||u||²)n+u,   u∈n^⊥, ||u||≤R.

Restrict the admissible normal directions to p·m(u)>0, and let the actual two labels have unit vectors p (known anchor) and y(m)=R_m p=p−2(p·m)m. The strict sign ensures y(m)≠p and fixes the orientation of the secant; the actual edge length is ℓ(m)=2p·m. The base edge length when a>0 is 2a. The degenerate parameter a=0 is allowed: the base normal would leave p fixed, but the domain is the **strict positive half cap**, so every actual stock in the problem still has two distinct unit vectors.

For a finite shared code, its input is any admissible m. The decoder gets only the code and the known p,n,R. Let B_V(δ) be optimal bits for reconstructing y(m) within Euclidean error δ uniformly over this cap. Let B_D(δ) be optimal bits for a label decision function on unit query sphere whose disagreement probability with the true top1 winner under uniform query is ≤δ for every m. Let B_W(ε) and B_E(ε) be optimal bits for respectively worst-unit-query and uniform-average additive score regret ≤ε for every m. The label decoder may be an arbitrary function of a query for its code, not necessarily a physical representative's decision boundary. Bits means ceil(log₂ minimal number of distinct codewords); the arbitrary output for a vector code need not be a unit vector.

Then uniformly in a∈[0,1], 0<R≤1/16 and all positive δ,ε,

       B_V(δ) = log₂(1+R/δ)
                       +(d−2) log₂(1+(a+R)R/δ)+O_d(1),

       B_D(δ) = (d−1) log₂(1+R/δ)+O_d(1),

       B_W(ε) = (d−1) log₂(1+(a+R)R/ε)+O_d(1),

       B_E(ε) = (d−1) log₂(1+R sqrt(c_d(a+R)/ε))+O_d(1),

where c_d=E_{q∼uniform S^{d−1}}|q·n|>0 is dimension-specific. Every O_d(1) constant is independent of edge length, anchor position, R and accuracy tolerance. The four asymptotics use their respective tolerances; a probability of label disagreement is not itself a vector error or additive score regret.

Consequences:
- Full endpoint precision has one hard angular mode at scale R and d−2 soft modes at scale (a+R)R. Thus the linear short-edge saving aR saturates at a nonlinear floor R² when a≪R. This holds uniformly down to the duplicate-anchor boundary a=0, rather than a fixed-stock derivative with uncontrolled conditioning.
- Exact-type decision disagreement has no length-based soft coordinate: the normalized two-label ordering still depends on its full direction. This is a concrete obstruction to treating short-edge approximate-vector compression as rank-preserving compression.
- Additive regret discounts small score gaps; worst-query and mean-query metrics differ by a full angular power. Neither is Recall@k.

The map y(m)=R_m p and its exact direction-score geometry follow from standard reflection geometry. The uniform four-task coding comparison here uses explicit local estimates and arbitrary-decoder packing, not an assumed physical-representative decoder for the lower bounds.

## 1. Uniform local endpoint geometry

Write p=a n+b w, b=sqrt(1−a²), with w unit in n^⊥; if b=0 choose any unit w in n^⊥. Decompose u=t w+z, z⊥n,w; z-space has dimension d−2 (zero when d=2). Let F(u)=y(m(u)).

Throughout ||u||≤R, the chart derivative Dm has norm≤2, second derivative norm≤2, and p·m(u)≤a+R (absolute value ≤a+R). These follow directly from

       Dm(u)[h] = h−(u·h)/sqrt(1−||u||²) n,

       D²m(u)[h,k]
          =−[(h·k)/sqrt(1−||u||²)
              +(u·h)(u·k)/(1−||u||²)^(3/2)] n.

For z-tangent directions h⊥n,w we additionally have |p·Dm[h]|≤2aR||h||. Differentiate F=p−2(p·m)m:

       DF(u)[h]=−2[(p·Dm[h])m+(p·m) Dm[h]].

Hence the derivative along the t-axis has uniformly bounded norm, and the derivative on z-directions has operator norm≤C(a+R), for an absolute C. The full second derivative has uniform operator bound (e.g. 32 by the product rule and the displayed chart estimates). Integrating along segments in the full convex u-ball gives a uniform metric upper, for all u,u' in that ball,

       ||F(u)−F(u')|| ≤ C(|t−t'|+(a+R)||z−z'||).

This holds even if the segment passes through p·m=0, since F itself extends smoothly there. No sign-domain convexity is needed.

For a matching lower, choose chart center u₀=t₀w as follows. If b≥1/2, put t₀=R/2; then p·m(u₀)=a sqrt(1−R²/4)+b R/2≥c₀(a+R). If b<1/2, put t₀=0, so a>sqrt(3)/2 and the same bound holds. Choose an absolute sufficiently small κ>0 (for example a constant smaller than 1/512); the whole ball ||u−u₀||≤κR remains inside ||u||≤R and has p·m(u)≥c₁(a+R)>0, uniformly including at a=0. Thus this is a genuine admissible positive subcap, not an argument crossing a duplicate-stock locus.

At its center the derivative has orthogonal t,z images. For δm tangent to m, the two terms in DF are orthogonal, so

       ||DF[δm]||²=4[(p·δm)²+(p·m)²||δm||²].

The t tangent lies in span(n,w), and p lies there. As m also lies there, (p·δm)²=(1−(p·m)²)||δm||², giving t singular value 2/sqrt(1−t₀²) between 2 and an absolute constant. Along z the chart derivative is identity, p·δm=0, so all d−2 z singular values equal 2(p·m(u₀))=Θ(a+R). If p and m are parallel, the t value and all other values are still the indicated common 2 scale. The derivative images on the two subspaces are orthogonal (plane versus its perpendicular).

On this center ball the derivative changes by at most 32κR. Its center minimum singular value is at least c₂(a+R)≥c₂R. Choose κ small enough so that the derivative difference is at most half this minimum. Integrating along the segment between any two u,u' in the subball then yields

       ||F(u)−F(u')|| ≥ (1/2)||DF(u₀)(u−u')||
                        ≥ c sqrt((t−t')²+(a+R)²||z−z'||²).

This step uses the actual derivative anisotropy, not a first-order approximation without error control. All constants are absolute; the ball is of radius Θ(R) independent of a, even as a→0.

## 2. Vector entropy from the anisotropic chart

Cover the entire chart by product cells of t diameter O(δ) and z diameter O(δ/(a+R)). Choose an actual admissible representative in every occupied cell; each output F(representative) is within δ after choosing the hidden constants small enough. The number of cells is at most C_d(1+R/δ)(1+(a+R)R/δ)^{d−2} by a Euclidean grid in fixed dimension.

For the lower, the above positive subball contains an axis-aligned box of side Θ_d(R) in all d−1 coordinates. Take coordinate grids separated in the t-direction by a sufficiently large constant times δ, and in z by the same constant times δ/(a+R), taking only one coordinate value when a spacing exceeds the side length. The bilipschitz lower ensures that any two distinct grid points have images separated by >2δ. It gives at least c_d' (1+R/δ)(1+(a+R)R/δ)^{d−2} images. Any arbitrary reconstruction output can be within δ of at most one such image by the triangle inequality; it need not be another physical endpoint for this lower proof. Taking logs establishes B_V including the large-δ regimes.

## 3. Score winner signs and uniform query disagreement entropy

The anchor score minus the second label score for a unit query q is

       q·(p−y(m))=2(p·m) q·m=ℓ(m) q·m.

Because p·m>0, the winner label is exactly the sign of q·m, independent of ℓ. For two unit normals m,m' whose angle is θ, their sign decision functions disagree on a fraction θ/π of the uniform sphere. Proof: orthogonally project a uniform query onto their span (if angles nonzero), whose planar direction is uniform by rotational invariance; the two opposite differing-sign sectors total angular width 2θ. The projection-zero event is measure zero for d≥2. Identical normals give zero directly.

Within the chart, angle between m(u),m(u') is comparable by absolute constants to ||u−u'||: lower bound follows from orthogonal projection onto n^⊥; upper from the bounded chart derivative and the standard chord/angle relation. This holds uniformly for the full cap. Covering its u-ball at scale Θ(δ) by actual sign representatives proves the upper size O_d((1+R/δ)^{d−1}); the positive subball packs that many normals up to fixed dimension constants. If two packed normals' label maps differ on more than 2δ, no arbitrary shared label decoder can be within δ disagreement of both by the triangle inequality of disagreement probability. Thus decoder-output freedom does not change the order. This proves the B_D law, with no dependence on a beyond nonempty sign region.

## 4. Worst-query additive regret entropy

For the physical representative decoder m', when its sign differs from m, the true regret is ℓ(m)|q·m|. Since both normals are in this small cap, their angle θ<π/2. On sign disagreement,

       |q·m|≤sin θ.

Indeed write m'=cosθ m+sinθ v, v unit perpendicular m. If q·m=s>0, q·m'≤0 implies cosθ s≤sinθ sqrt(1−s²), and the negative-sign case is identical. Ties can be assigned arbitrarily; the same weak inequality applies. Consequently representative regret is at most 2(a+R) sinθ≤C(a+R)||u−u'||. A Euclidean cap cover at precision Θ(ε/(a+R)) yields the claimed upper.

For the arbitrary-decoder lower take two distinct normals m_1,m_2 in the positive subball from Section 1, where p·m_i≥c₁(a+R). Put q=(m_1−m_2)/||m_1−m_2||. Its true sign scores satisfy

       q·m_1=||m_1−m_2||/2>0,
       q·m_2=−||m_1−m_2||/2<0.

Thus the true winners are opposite, and their respective positive score gaps are (p·m_i)||m_1−m_2||≥c₁(a+R)||m_1−m_2||. If the two normals are separated by >ε/[c₁(a+R)], this one query forces any shared label decision to incur regret >ε on at least one of the two actual stocks. An arbitrary decoder therefore cannot cover two such packed normals. Use the positive subball grid at scale Θ(ε/(a+R)) and angular comparability to obtain the matching lower. No physical representative assumption entered the lower.

## 5. Uniform-average additive regret entropy

Here write its arbitrary label decision function as s(q)∈{−1,+1}, with +1 selecting the anchor. Its true loss at m is

       loss_m(q;s)=(ℓ(m)/2)(|q·m|−s(q) q·m).

For uniform unit q, rotational symmetry shows E|q·m|=c_d and E[q sign(q·m')]=c_d m'. To see the second identity, its expectation is parallel to m' since every rotation fixing m' preserves the law, and its dot with m' equals E|q·m'|. Thus the exact average regret of physical sign decoder m' is

       E loss_m(q;sign(q·m'))=(ℓ(m)c_d/2)(1−cosθ)
                             =(ℓ(m)c_d/4)||m−m'||².

Since ℓ(m)≤2(a+R), a cap cover at angular precision Θ(sqrt(ε/[c_d(a+R)])) yields the upper.

For the lower use two arbitrary true normals m_1,m_2 in the positive subball, with ℓ_i=ℓ(m_i) comparable to a+R. For any common decision s(q), sum of its two true expected losses is minimized pointwise by s(q)=sign(q·(ℓ_1 m_1+ℓ_2 m_2)). Consequently every shared decoder has sum expected regret at least

       (c_d/2)[ℓ_1+ℓ_2−||ℓ_1m_1+ℓ_2m_2||].

This identity is valid for arbitrary query-dependent decision functions (randomization cannot lower the pointwise minimum). The bracket equals

       ℓ_1ℓ_2 ||m_1−m_2||²
           /[ℓ_1+ℓ_2+||ℓ_1m_1+ℓ_2m_2||]

       ≥ [ℓ_1ℓ_2/(2(ℓ_1+ℓ_2))] ||m_1−m_2||²
       ≥ c (a+R)||m_1−m_2||².

If the normals are separated by a sufficiently large multiple of sqrt(ε/[c_d(a+R)]), this sum exceeds 2ε, impossible for a common decoder guaranteeing each ≤ε. Packing the positive subball at that scale gives the claimed lower. This establishes the fourth law using a genuinely expected loss objective and not a shortcut from worst-query regret.

## 6. Independent exact controls of the actual geometry

The native verifier generates 90 actual rational unit-anchor/cap banks in dimensions 2–7, three cap scales, and several anchor projections from a=0 to a=1. The normal samples are exact rational stereographic unit directions checked to lie in the cap; the lower samples are inside explicit positive subcaps. There are 18 zero-anchor-projection half-cap and 18 full anchor-projection antipodal-reference banks.

It independently checks exact squared endpoint metric comparisons on 56,250 sample pairs, including 17,100 lower-subcap pairs; 55,708 nonidentical direction pairs check true chord projections and exact opposite-query sign identities; 16,956 positive-subcap pairs verify the competing worst-regret and expected-regret lower algebra. The mean-regret algebra checks the rational squared bound for the expression involving ||ℓ_1m_1+ℓ_2m_2||; the integration identity itself is proved by rotational symmetry above.

Fifteen extra actual a=0 phase-scale controls (dimensions 3,4,6 and R=1/16,...,1/4096) independently compare a hard angular perturbation and a soft angular perturbation of a true positive normal. Hard endpoint squared distortion per squared direction change tends to 4, while soft endpoint distortion per squared direction change is Θ(R²) with bounded positive normalized ratio. These controls use actual distinct endpoints even at vanishing base projection. Total 392,237 exact rational assertions. The general uniform inequalities, packing and decision/regret identities above, not these finite samples, prove the entropy laws.

## 7. Relation to graph-level A1

The short-edge result is deliberately local to one exact anchor and a known normal cap; graph coding must account for anchor uncertainty, chart metadata, multiple labels, physical storage, and actual query traversal. Nevertheless it cleanly separates which target permits which form of precision discount. The previous reflection-graph reconstruction certificate may exploit vector distortion; the lazy exact recheck model can then repair ambiguous decisions. One must not directly convert the R² or aR vector soft modes to exact ranking savings, since the decision entropy has no such modes even in this two-label setting.
