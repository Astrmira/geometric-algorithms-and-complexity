# A5 unequal-axis strict physical counterexamples: a balanced finite-field tail family

## 1. New physical result

In the original critical equal-radius full-table complete multipartite problem, take m≥3, r≥2 largest groups each of m actual unit vectors, and a smaller group t=m−1. At the sharp angular margin γ*=1/(4m−2), put H=m/(2m−1), L=(m−1)/(2m−1). Distinct within-part unit dot products must be ≤L, and across parts ≥H. The old groups force their common axial direction √H e₀ and mutually orthogonal (m−1)-simplex blocks; the question is whether the smaller group fits in that same span, no additional dimensions.

The preceding common-axis theorem gave the exact integer threshold 4m²+1 when all smaller-group axes are the same. We now exhibit strictly better **actual unequal-axis realizations for t≥3**, not abstract moment inequalities:
* m=4,t=3,r=63, so with the new universal finite lower, 57≤r_*(4)≤63, whereas the common-axis threshold is 65.
* For m=2^k+2 and all sufficiently large k, r=4m² is sufficient with unequal axes, strictly below the common-axis integer threshold. The finite exact banks additionally verify m=6,10,18,34,66,130,258,514,1026,2050 at r=4m². The proof of eventual feasibility does not specify its onset, and the bank is not a claim for untested sizes outside this sequence.
* These are actual critical-margin stocks with zero added dimensions. The known unequal-axis m=3 pair threshold 29 is a separate earlier example. Our construction genuinely has one distinguished larger axial coordinate in a t≥3 group and illustrates why the common-axis result cannot be made an unrestricted lower.

Together with the universal second-order lower (A5-unequal-axis-near-largest-second-order-lower.md), the remaining near-largest unrestricted question is now bounded from both sides more strongly. We do not claim to determine its exact integer thresholds.

## 2. General physical design from balanced sign partitions

Write p=m−2 (number of ordinary new rows), so t=p+1. Use m old coordinate labels, reserving the first p as private (one per ordinary new row), and two remaining labels as tail columns. The special new row has probability 1/2 on each of these two tail columns and zero on the private columns, in every old block. Each ordinary row a has probability 1−b_j in its private column and b_j in exactly one of the two tail columns in block j. The chosen tail column is a binary sign assigned to that ordinary row in the block. All other entries zero. All b_j are in (0,1). These are true nonnegative polar-simplex probability coordinates for the actual old blocks, not independent candidate and target variables.

Take p=2^k. Index ordinary row labels by the binary vector space F₂^k. Enumerate its K=p−1 nonzero linear functionals ℓ_f. Each partitions the p labels into two equal halves by its bit value ℓ_f(a)∈{0,1}; assign ordinary row a to the corresponding tail column. For a≠a′, nonzero difference a−a′ is killed by exactly p/2−1 among these K nonzero functionals. Thus the fraction of functional types for which they share the same tail column is exactly
    c=(p/2−1)/(p−1)=1/2−1/[2(m−3)].

Choose the block total r and give functional f an integer multiplicity n_f≥1, all either q=floor(r/K) or q+1, with Σ_f n_f=r. Introduce one rational or real positive RMS tail amplitude b, and use in every block of functional type f the common amplitude
    b_f=b √[r/(K n_f)].
Then the average squared tail amplitude is exactly b², each functional type contributes the SAME total squared tail amplitude regardless of differing multiplicities, and the mean tail amplitude is ξb where
    ξ=[Σ_f √n_f]/√(rK) ≤1.
Consequently, for every ordinary row its mean over all blocks of squared probability-row norm is
    N=1−2ξb+2b²;
for the special row it is 1/2. Every two distinct ordinary rows have mean probability dot c b² (their private coordinates differ and the functional pair count is exact). Every ordinary-special pair has mean probability dot ξb/2. This averaging is over actual orthogonal old blocks simultaneously, so the resulting full geometric Gram is physical. Unequal n_f do not perturb any ordinary-ordinary mean product.

To explain exact physical norms and cross comparisons, write the new relative axial slack y_a=(z_a−√H)/√H>0. The actual new vector is z_a e₀ plus, in each old E_j, the true polar deviation √[m(m−1)H] y_a Σ_i β_{jai} v_{ji}, where v_{ji} are the actual unit regular-simplex directions. Their within-block dot is
    m² H y_a y_{a'}(Σ_i β_{jai}β_{ja'i}−1/m).
The old-new dot with old station i in block j is exactly
    H(1+m y_a β_{jai})≥H,
from the actual regular-simplex frame. Hence the old-new conditions always hold for the nonnegative rows, even if some comparisons attain H. For a new row with mean squared probability norm N_a, its exact unit condition is equivalent to
    (1+r m²(N_a−1/m)) y_a²+2y_a=(m−1)/m.              (2)
This has a positive root for the designs used below, with positive coefficient. Its axis is z_a=√H(1+y_a). For two new rows with mean probability dot B_aa′, their actual normalized dot product (divide by H) is
    (1+y_a)(1+y_a′)+r m² y_a y_a′(B_aa′−1/m).          (3)
Their required upper is L/H=(m−1)/m. These formulas directly arise from the actual physical frame in every block and verify all pair categories. Within old groups and between largest groups retain their rigid Gram. The axes of new rows are >√H, so no new site equals an old site, and the within-part product bound <1 makes new sites distinct.

## 3. A concrete m=4,t=3,r=63 counterexample with strict within-new comparisons

Here p=2, K=1, use the nonzero functional in all 63 old blocks, and
    β_1=(1−b,0,b,0),   β_2=(0,1−b,0,b),   β_3=(0,0,1/2,1/2),
    b=12971/100000.
Thus ξ=1,c=0. Use the same positive root y of (2) for the two ordinary rows with N=(1−b)²+b², and root y′ for the special row with N′=1/2. Both are actual algebraic axes; the independent rational interval verifier gives y≈0.03579674, y′≈0.05063726 with strict y<y′. The two ordinary rows have probability dot 0; each ordinary-special pair has probability dot b/2. Checked by exact positive radical enclosures, the normalized product slacks (L/H minus (3)) for the corresponding two categories are respectively strictly greater than 0.00003962 and 0.00004108. These strict inequalities and all old-new products above certify the genuine r=63 stock in its old span. No approximate optimization or limiting argument is needed for this counterexample. In particular it is not just the common-axis model rewritten in other coordinates.

## 4. Infinite family m=2^k+2 and r=4m²: analytic construction

Let s=1/m tend to zero on this sequence. Use a=1/(m√r)=s²/2. Let b=s B. Since m=p+2, m≡3 mod K=p−1; thus r=4m²≡36 mod K. For K>36 the number of types with n_f=q+1 is exactly 36 and q is Θ(m). Therefore ξ=1+O(s³). To see this with a uniform rigorous bound, consider the integer n_f as a uniform random variable n on the finite types. Its mean is r/K, variance ≤36/K. Taylor's theorem for √n around its mean, with second derivative magnitude at most 1/(4 q^{3/2}), gives
    0≤1−ξ≤Var(n)/(8q²)=O(m⁻³)
after dividing the concavity difference by √(mean n)≥√q. This only estimates multiplicity-balancing loss; all exact second moments above remain exact. Also c=1/2−s/[2(1−3s)].

Write ordinary relative slack y=a J, special relative slack y′=a Σ. The unit equations (2), since r m² a²=1, become
    2aJ+[a²+1−2ξb+2b²−s]J²=1−s,
    2aΣ+[a²+1/2−s]Σ²=1−s.
Enforce the ordinary-ordinary pair equality (3) rather than optimize it:
    2aJ+[a²+c b²−s]J²=−s.
Subtracting gives
    J² D=1,   D=1−2ξb+(2−c)b²,
so take J=1/√D. The remaining equation for b=sB, after multiplying by D and dividing by s²>0, is exactly
    2ξ B−[c+s(2−c)]B²−√D−s²/4=0.                 (4)
This guarantees both normalized unit and ordinary-pair equality. At s=0,ξ=1 it is 2B−B²/2−1=0; choose B₀=2−√2>0. The derivative with respect to B there is 2−B₀=√2>0. The usual real implicit function theorem gives a unique smooth (indeed real analytic) branch B=B(s,ξ) near that point, with D positive, B positive, and b=sB>0 for small positive s. Since the actual ξ differs from 1 by O(s³), the resulting B(s,ξ) differs from B(s,1) by O(s³), uniformly (bounded derivative on a neighborhood). Moreover b_f=b√[r/(K n_f)] is O(s) and lies strictly between zero and one for large m, as required in the actual probability rows.

Expanding (4) through order s² at ξ=1 yields
    B = (2−√2) + (2√2−3)s + (9−51√2/8)s² +O(s³).
For completeness, writing B=B₀+B₁s+B₂s², using c+s(2−c)=1/2+s−s²+O(s³) and
    √D=1−B₀s+(−B₁+B₀²/4)s²+O(s³),
the coefficients solve
    √2 B₁=B₀²−B₀,
    √2 B₂=B₁²/2+2B₀B₁−3B₀²/4−B₁+1/4,
which gives the stated values. Therefore
    J=1+(2−√2)s+(3/2−√2)s²+O(s³).
The special unit equation has unique positive root with smooth coefficients near s=0 (its derivative at Σ=√2 is √2); expansion gives
    Σ=√2+(√2/2)s+(7√2/8−1)s²+O(s³).
For example, the first two nonconstant coefficients follow directly by substituting in (1/2−s+s⁴/4)Σ²+s²Σ=1−s. The unequal axes are automatic for sufficiently small positive s, since J→1 and Σ→√2.

The remaining ordinary-special normalized slack in (3) is
    G=1−s −[(1+aJ)(1+aΣ)+JΣ(ξb/2−s)]
      =s[JΣ(1−ξB/2)−1]−a(J+Σ)−a²JΣ.
Substitute the expansions. The coefficients of s and s² vanish exactly, and
    G = (3−2√2)s³/4+O(s⁴)>0
for all sufficiently small positive s. One can directly check the key internal expansion
    JΣ(1−B/2)=1+(1+√2)s/2+(7−3√2)s²/4+O(s³);
the ξ−1 contribution is O(s³) inside this bracket, hence O(s⁴) in G. The coefficient (3−2√2)/4 is strictly positive by 3²>8. The special row has no other special partner. All old-new comparisons hold by §2, ordinary-ordinary equality is permitted within-part, and all ordinary-special pairs are strictly below the maximum L. Thus this is a genuine physical stock at the exact critical margin with zero added dimensions for all sufficiently large p=2^k and r=4m². It strictly beats the exact common-axis integer threshold 4m²+1.

## 5. Independent exact finite controls

The accompanying native replay uses no floating coordinates or floating signs in its assertions. It independently computes binary parity partitions and verifies balanced every mask and exact same-bit pair counts by all nonzero difference masks. For small p≤32 it additionally counts same bits for every actual distinct row pair directly. It proves by rational arithmetic that the total weighted squared tail amplitude is r b², with each functional's total exactly r b²/K. Every used b_f² is rational, and positive square-root enclosures confirm actual probability coordinates lie in [0,1]. For all small banks it verifies the actual block probability rows and old-new comparison expressions in the physical regular-simplex frame, both by the direct frame expression and by H(1+m y β). The large banks exploit repetitions of those exactly proved row and block identities rather than materializing millions of blocks.

It chooses the rational b=12971/100000 for m=4,r=63. For every other finite size it obtains a rational tail amplitude near the ordinary-pair equality by bisections over rational b with exact root-interval sign tests, then independently checks strictly positive lower enclosures of BOTH ordinary-pair and ordinary-special normalized product slacks using (2) and (3) and an alternate expanded pair formula. The finite banks therefore use strict within-new margins, even though equality is entirely legal and used in the analytic infinite family. These are physical witnesses, not an inference that a solver converged. The square-root intervals have denominator 2¹⁶⁰ and their endpoints are verified by integer squaring. Actual vector coordinates involving these positive algebraic roots are defined by the explicit simplex frame; unit equality follows from the exact chosen positive root, not a floating normalization.

Finite proved m/r pairs: (4,63); (6,144), (10,400), (18,1296), (34,4624), (66,17424), (130,67600), (258,266256), (514,1056784), (1026,4210704), (2050,16810000). Each bank retains the exact rational amplitude, strict interval enclosures of both normalized slacks and two distinct relative axes, multiplicity construction and squared tail amplitudes. The replay also independently multiplies the claimed power series in Q(√2) through the required orders, checks the coefficients of (4), the inverse square root J, special unit equation, and the exact cross-gap coefficient (3−2√2)/4 with rigorous positivity.

Native totals: 1,510,923 assertions; 7,358 exact radical enclosures; 780 bisections, 842 exact sign checks; 5,588,310 mask-row and 5,584,227 mask-difference checks (direct integer parity loops), 651 separately enumerated actual row pairs, 4,083 functional weighted-square balances, 1,359 explicit physical block-probability rows, 40,104 actual old-new comparison-expression checks, 1,622 independent pair Gram formula comparisons, and exact symbolic series verification. Large-block numbers are logical repetitions of actual algebraic coordinates produced by the formulas, not a claim of individually evaluated billions of Gram entries. The universal infinite-family existence follows separately from §4; the finite bank extends it at explicit tested smaller sizes and preserves exact reproducible witnesses.
