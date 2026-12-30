# Fixed aspect with arbitrary rotation and size: cubic lower mechanism and sharp local obstruction

## Result and remaining gap
For any fixed nonunit physical aspect κ>1 (the exact ratio, not a bounded interval), allow arbitrary translations, rotations and more than one size. In every sufficiently small open neighborhood (within this fixed-ratio manifold) of any prescribed ellipse there is a literal realization of **every finite strict cubic incidence table**, all ellipses sharing a strict interior center and all row points in convex position. It follows that this fixed-ratio rotating family already has primal Ω(Rα(R)), dual Ω(R log(2+α(R))) and union Ω(nα(n)), by the established cubic tables in main 04-cubic and earlier lower reductions. The known previous general rotated bounded-aspect upper allows larger exponents; we do not assert matching upper for this fixed-ratio family.
The preceding one-size short-arc theorem cannot be applied here: for any fixed aspect κ>1 and any fixed representative, there are pairs with genuinely equal aspect κ, arbitrarily close to that representative in all physical parameters, whose four distinct proper intersections lie on an arbitrarily short eccentric arc. Thus even small scale and orientation uncertainty at exactly fixed aspect does not give the three-intersection cap. This is a precise local obstruction, not a larger net lower.

## 1. Exact fixed-ratio cubic patch
By a rigid change of coordinates assume the physical base ellipse E0 is centered and aligned with axes a,b where a/b=κ>1. Normalize via D=diag(a,b), mapping the unit disk to E0. For rational circle parameter p(s)=(X,Y)=((1−s²)/(1+s²),2s/(1+s²)), and cubic c=Σ c_j x^j, put
    H_t(X,Y)= t³ c0 (X²+Y²)+ t² c1 Y/2
            + t c2 (X²+Y²−X)/2 + c3 (Y−XY)/4 .
The respective four modes on p(s) begin with 1,s,s²,s³ (indeed the last two are s²/(1+s²) and s³/(1+s²)²), hence H_t(p(tx))/t³→c(x) at fixed finite abscissas. Its linear part is l·(X,Y), with
    l=(-t c2/2, t² c1/2+c3/4).
Its quadratic part is a scalar multiple of X²+Y² plus an XY term. Consequently the desired normalized infinitesimal matrix of the defining polynomial −2H_t is
    Z=[[A,B],[B,A]],  A=−2(t³ c0+t c2/2), B=c3/4 .
Such Z is exactly a tangent direction to the fixed-ratio shape orbit at a noncircle: uniform scale supplies the diagonal scalar; rotation supplies the off-diagonal. No imprecise constraint to an interval is needed.
Let P=diag(1/a²,1/b²). For u>0 small set the **physical** matrix
    Q_u=(1+uA) R_u P R_u^T,
where R_u is rotation with rational circle parameter
    z=u B/[2ab(1/a²−1/b²)] .
Its cosine and sine are the coordinates of p(z). Because a≠b this is well-defined. Its physical center is u D l. The two eigenvalues of Q_u are (1+uA)/a²,(1+uA)/b² exactly, so its aspect is exactly κ. For small u positive definite. Direct differentiation gives
    D Q_u D = I+u Z+O(u²).
For each row (x_i,y_i), use normalized P_i=(1+u t³ y_i)p(tx_i), actual point D P_i. The physical signed quadratic F_u(D P_i), divided by 2u t³, tends at fixed t as u→0 to y_i−H_t(p(tx_i))/t³. Choose t small and then u small to match all finite strict signs at once. Every column approaches E0 and strictly contains its center; once row abscissas are distinct (perturb before embedding if necessary), strict convex position persists from the circular base points. Thus the stated exact fixed-ratio patch holds. With rational a,b and rational table it gives genuine rational sites and shape matrices, with no numerical angle or area approximation.
For the lower asymptotics the monograph main 04-cubic supplies finite strict primal and dual incidence lower tables and strict winner-change lower for whole-line cubics. Its original patch can be replaced by this one, with all replication completed before geomtrizing, or by large physical translations after it. Common interior center turns strict singleton query rows into true cyclic radial winners just as in the earlier packet. The ordinary fixed-ratio κ=1 case is intentionally excluded; there is no rotational shape direction and all these are disks.

## 2. Four intersections cluster despite exact same aspect
Again use physical E1 aligned with ratio κ (take a=κ,b=1 without loss by uniform scale), normalize it to unit disk by D=diag(κ,1). Pick B>1 close to one and an angle φ with
    cos(2φ)= ((κ²+1)/(κ²−1)) (sqrt(B)−1)/(sqrt(B)+1).
This is possible with φ approaching π/4 as B→1. Define relative centered matrix S=R_φ diag(B²,B) R_φ^T in normalized coordinates; physical second Q2=D^-1 S D^-1. Its determinant is B³/κ². Compute physical trace:
    tr(Q2)=(1+κ^-2)(B²+B)/2
      +(κ^-2−1)(B²−B)cos(2φ)/2
      =(1+κ^-2) B^(3/2).
Hence tr(Q2)/sqrt(det Q2)=κ+1/κ, exactly the same as for the physical base. For 2×2 SPD this is equivalent to the ordered eigenvalue ratio (and thus physical aspect) being fixed; its eigenvalues are B^(3/2)/κ² and B^(3/2). In the relative eigen-coordinates x,y, translate the second so d=(B²−B,0) in its true quadratic
    (x,y)^T diag(B²,B)(x,y)−2d·(x,y)+d^T diag(B²,B)^(-1)d−1 .
The signed restriction to the unit circle then equals (B²−B)(1−x)². This is precisely a fourth-order contact at x=1.

Now multiply S by factor s<1 tending to one, retaining its relative eigenvectors. The physical ratio is unchanged. In relative eigen-coordinates a=s B², b=sB. For s sufficiently near one we have a≥b≥1 and a>b² (since s<1) and a²>b. By the exact pair criterion's constructive branch choose rational if available d_x>0 satisfying
    a(a−b)(b−1)/b < d_x² < (a−sqrt(a))²,
and d_y=0. The actual unit-circle restriction is
    F_s(x)=(a−b)x²−2d_x x+b−1+d_x²/a.
It has exactly two distinct roots in (−1,1), each yielding two circle points (±y), all proper crossings. As s→1 both the lower and upper bound on d_x² converge to (B²−B)², so d_x→B²−B. The polynomials converge to (B²−B)(1−x)². Both x roots therefore converge to 1: every limit of a root within [−1,1] is the unique limiting root. All four eccentric angles approach the same normalized direction φ. Also as B→1 the relative matrix tends to I and center R_φ(d_x/a,0) tends to zero. Thus for any prescribed tiny parameter neighborhood around E1, choose B sufficiently close to one first, then s sufficiently close to one to cluster all four distinct proper crossings within any requested arc. The exact physical aspect κ is retained throughout; applying rigid/global similarity returns the result to every congruent-ratio reference. This counterexample concerns the absence of a uniform local three cap, not a claim that any given fixed pair realizes arbitrarily tiny four roots without moving its relative scale.

For rational controls choose φ by rational unit-circle parameter with positive cos2φ near zero. If κ is rational, A=(κ²+1)/(κ²−1) is rational, and let sqrt(B)=(A+cos2φ)/(A−cos2φ), rational, giving exactly the required relation. Choose rational s,d_x via strict inequalities and use actual physical Q2 rational. The construction thus supports exact arithmetic physical witnesses without invoking approximate intersections. This differs from the earlier unequal-area example in that both actual physical aspects are identically κ.

## 3. Independent replay
The exact Python replay verifies nine arbitrarily-close true fixed-aspect four-crossing pairs at three aspect ratios, checking both conic roots and exact equality of the two physical aspect invariants, with normalized centered matrices and center displacement quantitatively close to the base. It also independently realizes twelve strict cubic incidence banks on actual fixed-ratio matrices with rational rotations and scales, at aspect ratios ranging from 101/100 to 5. It checks 154 actual fixed-ratio SPD matrices and 2094 literal inside/outside comparisons, not just tangent jets. It uses fractions and SymPy's exact Sturm root-counting only for the four-intersection controls.
