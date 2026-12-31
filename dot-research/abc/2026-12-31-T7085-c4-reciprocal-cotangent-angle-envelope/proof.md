# Exact reciprocal cotangent identity and sharp endpoint-average angular envelope

This is ordinary planar two-metric C4 geometry. It strengthens the single-chord raw displacement and earlier common-vertical slope relations. It is an exact necessary condition, not yet a new global eight-point threshold.

Normalize the two determinant-one endpoint metrics in their common geometric-mean plane as Q and Q^{-1}. Write their eigenvalues r and 1/r, r>1, and q=(r+1/r)/2, k=(r-1/r)/2 (so q²-k²=1). In the book's axis-ratio contrast convention g=r². The independent rotations used to align the distinguished vertical direction preserve angles. Given any two ordered nonparallel rays u,v in this plane with positive oriented angle δ∈(0,π), let δ+,δ−∈(0,π) be their endpoint angles. For determinant-one linear maps L± with L±ᵀL±=Q±1, oriented area det(u,v) is unchanged. Thus

cot δ+ = uᵀQv / det(u,v),     cot δ− = uᵀQ^{-1}v / det(u,v),
cot δ+ + cot δ− = (r+1/r) cot δ.                     (1)

The last equality follows from Q+Q^{-1}=tr(Q) I in dimension two. No phase, actual chord lengths or inversion of a small displacement is needed. This holds for every chord pair, not just the distinguished vertical ray. It applies to any independent positive rescaling/rotation of the endpoint frames. If the base angle is right, the positive endpoint angles sum exactly to π.

## Sharp two-sided envelope for their average

For acute δ, normalize the rays to unit vectors and write their bisector angle m in the principal-axis frame. Then

cot δ± = q cot δ ± k cos(2m)/sin δ.

Put c=cot δ>0, t=k cos(2m)/sin δ. Their sum is 2qc>0, and S=δ++δ−∈(0,π) since cot δ+ + cot δ− = sin S/(sin δ+ sin δ−). The addition formula gives

cot S = (q² c² - t² - 1)/(2qc).

Because 0≤t²≤k²(1+c²), and q²-k²=1, this gives sharp endpoints

(c²-q²)/(2qc) ≤ cot S ≤ ((qc)²-1)/(2qc).

Cot is strictly decreasing on (0,π); applying the double-angle formula gives

2 atan(tan δ/q) ≤ S ≤ 2 atan(q tan δ).                (2)

Both extrema are attained for every acute δ at a fixed r: choose the bisector at 45° to a principal axis (t=0), or along a principal axis (|t|=k/sin δ), respectively. For obtuse δ, replace both angles by their complements, equivalently apply (2) to π−δ and 2π−S. The right-angle value is S=π. Thus the average endpoint angle has a sharp distortion ratio q, not r, and (2) is stronger than simply applying a linear Lipschitz bound to S−2δ.

## Exact chart cuts

Use the existing three positively oriented direction frames, normalized by π. For a known strict ordered pair e,f let d_o=θ_{o,f}−θ_{o,e}, o=0,+,−. Relation (1) can be checked over a closed rational box for these three differences. For G11 one may use the already proved global G10.5 exclusion for a putative counterexample, hence sqrt(21/2)<r≤sqrt(11). The rational brackets L=32403/10000, U=33167/10000 satisfy L²<21/2<11<U²; therefore T=r+1/r lies in [L+1/L,U+1/U]=[1149954409/324030000,1200049889/331670000]. This **uses the prior exact G10.5 theorem**, while (1) itself does not.

Cotangent is strictly decreasing on (0,1) in normalized angle. For each closed rational [a,b] within that interval, evaluate cot at b and a by outward rational sin/cos (the replay uses Machin π bounds, 24-term Taylor and Lagrange remainder, outward 10^-12 grid). Division is allowed only with a strictly positive lower sine bound. If the interval C_+ + C_- - [T_lo,T_hi] C_0 excludes 0, the whole closed box is impossible. Each of its six boundary complements is an affine chart row; weak prefix disjunction covers all configurations outside the box (including equality). The checker independently regenerates all six literal rows. No floating point feasibility or sample is assumed.

For (2), set A=2d_0, B=d_++d_-. If A≤1 then B≤1 and both B≤F_q(A), A≤F_q(B), where F_q(x)=2 atan(q tan(πx/2))/π, x∈[0,1]. If A≥1, both statements instead use X=2−A,Y=2−B. Equality A=1 gives B=1. Use an outwarded q0≥q, which makes F_q0≥F_q pointwise. The derivative F_q0'(x)=q0(1+t²)/(1+q0²t²), t=tan(πx/2), decreases strictly, so F_q0 is concave. Therefore every tangent support F_q0(x)≤h+mx is globally valid. For rational t≥0, m is rational; h=2(atan(q0t)-m atan(t))/π is outward bounded by exact alternating arctan and π brackets, rounded upward to 10^-8. Include t=0 support and limiting x=1 support (m=1/q0,h=1−1/q0). Given either acute or reflected obtuse side and either support, the required linear inequality is Y−mX≤h (or X−mY≤h). The opposite side plus the support form a two-child weak prefix covering disjunction. This second cut needs no previous global lower theorem.

The new solver and verifier only add these two branch kinds, without changing any existing base rows or old certificate identities. A bounded numerical chooser merely proposes boxes/tangents; verification uses the above exact premises and integer leaf identities. These are necessary geometric cuts, not a claim about solver speed or G11 closure.

## Independent controls

The standalone standard-library replay uses rational nondegenerate chord differences from 16 actual eight-site stocks and rational reciprocal determinant-one forms, direct dot/cross evaluations. 6036 exact identities (1), including 2 true right angles; 6034 exact shifted cot-sum interval comparisons for (2). The sharp equality at fixed acute angle is separately checked on 32 actual rational ray pairs (symmetric about principal axis or 45°-rotated). 480 actual angle boxes are certified by strict inward endpoint cot comparisons, none improperly rejected. 500 independent-frame rational ray-angle triple boxes exclude 0 and also fail the exact rational center relation for the entire trace interval. 1215 exact rational tangent domination checks. All pass natively. The branch sources are intended as a controlled pilot relative to the unchanged G11 search; no global result is asserted.
