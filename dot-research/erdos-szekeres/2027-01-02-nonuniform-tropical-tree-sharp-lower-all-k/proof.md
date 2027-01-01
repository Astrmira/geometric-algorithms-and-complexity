# All-K sharp candidate lower construction and exact inflated simplex capacity for three-class trees

**Status: proved constructions for every integer K≥3, and an exact all-size theorem for the inflated auxiliary model.** The preceding nonuniform tree packet proved the ordinary upper binom(K,3)+3(K−3). Here we construct actual triangular-hull GP stocks with all inner roots m=3 and exactly binom(K,3)+K−3 inner roots for every K. Thus the nonuniform lex-tree model's leading constant 1/6 and cubic exponent are both settled, with only the linear gap in its proposed exact upper remaining. This is not the unrestricted ES theorem nor a proof of the general graded ES upper.

We use class indices 0,1,2 and bitmasks B=0,...,7. All eight-state vectors list masks in this order. The actual geometry and exact recurrence are established in the previous nonuniform tree packet, and summarized as needed: a leaf is one actual inner root, each colored binary split (i,j) makes every right label class i at each left root, every left label class j at each right root. The integer tropical first-separation realization by recursive translations, followed by exponentiation into positive barycentric coordinates and arbitrarily small generic multiplicative perturbation, gives true rational GP stocks with three actual anchors and all inner roots exactly three copoints. Every such tree has actual capacity K(F)=max_B(F(B)+|B|), terminal leaf F=(1,1,1,1,1,1,1,0), split recurrence
    F(B)=max(F_L(B),F_R(B),F_L(B∪i)+F_R(B∪j)).

## 1. Inflated auxiliary model: exact simplex upper

Keep the same tree and recurrence but replace the terminal leaf table by
    G(B)=3−|B|.
This is an abstract role-copy capacity: a leaf can now contribute one copy of each of its unblocked classes instead of at most one physical root. These role copies are not additional geometric sites in the actual tree. At a split, two selected children cannot use class i in the left and class j in the right, exactly as in the recurrence. For this inflated table the recurrence preserves
    G(B) ≥ G(B∪{r})+1 whenever r∉B.
Indeed a maximizing single-child term at the larger B inherits the strict decrement. A maximizing two-child term has at least one child whose additionally blocked class is not r (the split indices are distinct), so that child has the strict decrement by induction; the other is at least monotone. Thus max_B(G(B)+|B|)=G(∅).

Define the stacked integer downset D of a tree as in the previous packet: leaf {(1,1,1)}, at a split missing class k add the two child k-fiber heights at each base pair. It has exactly one lattice label per leaf and coordinate widths w_k=G(all except k), because this terminal width is one and the sum/max width recurrences are unchanged. In the inflated model an improved strong pair bound holds without any unit-coordinate exception:
    G({i}) ≥ p_j+p_k for every p∈D.
At the terminal table this is 2≥1+1. If a parent point can be supplied by just one child, inherit. If its stacked coordinate i splits into positive heights, both children have common base p_j,p_k and the external-{i} cross term adds their widths in j,k, giving the bound. If a different axis k is stacked, one cross term for external {i} uses its unchanged G({i}) capacity in one child and the width w_k of the other. The inductive strong pair inequality gives p_j+c_first and the width gives c_other, so the sum is p_j+p_k. Both orientations are covered. This is exactly the earlier argument with the stronger terminal pair value.

At a genuinely split fiber k, use the two strong pair bounds on the left external i and right external j values; their sum is p_j+c_L + p_i+c_R=Σp. If the point occurs wholly in a child, inherit. Thus G(∅)≥Σ p for all p∈D (terminal value3). Consequently any tree of inflated capacity H has at most binom(H,3) leaves. This elementary discrete simplex bound is exact, as the following constructive theorem proves.

## 2. Exact rainbow-triple palette construction in the inflated model

Let a palette have g common colors, allowed at all three roles, and disjoint private sets P_0,P_1,P_2 of sizes a_i allowed only at their respective role. All colors are individually distinct. A rainbow triple is an unordered three-element color set admitting one distinct color at each role. Its count is
    φ(g,a)=a_0a_1a_2 + g Σ_(i<j) a_i a_j
           + binom(g,2) Σ_i a_i + binom(g,3).
We construct a finite binary role tree with exactly one leaf per rainbow triple and a choice of its three distinct role colors. Starting with g=H and all private sets empty, φ=binom(H,3).

Invariant: when g>0, at most two private sets are nonempty; when g=0 any private pattern is allowed. If exactly one rainbow triple remains, stop and assign its distinct role colors arbitrarily among valid assignments. Ignore zero-count subpalettes (the construction below only chooses splits with both positive). Special conversions:
- If g=1 and two private sets nonempty, every triple uses the sole common color at the missing role. Fix that color private to the missing role and take g=0, with no change to the triple family.
- If g=2 and one private set nonempty, every triple uses both common colors and one private. Fix the two common colors to the two formerly empty roles, arbitrarily but consistently, and take g=0, again preserving the triple family.

If g=0 and more than one triple exists, all three private sets are nonempty and some P_k has size>1. Split that private set into two nonempty subsets. Make a binary split with roles i,j the other two; both children retain P_i,P_j, while their P_k pools partition the old one. Every triple is assigned to exactly one child by its k color. The left port (roles not i) and right port (roles not j) have disjoint available color pools: shared private i can appear only at the exempt left role, shared private j only at the exempt right role, and private k is partitioned.

For g>0 choose split pair and common partition:
- No private sets: g≥4 unless terminal. Choose i=0,j=1, assign ℓ=2 common colors to the left pool C_L and the remaining r=g−2≥2 to right pool C_R.
- One private set P_i: g≥3 after the special conversion. Choose any empty role j, and ℓ=2 common colors for C_L, remaining r≥1 for C_R.
- Two private sets P_i,P_j: g≥2 after conversion. Choose those two roles and ℓ=1 common color for C_L, remaining r≥1 for C_R.
In every case the third private set P_k is empty. Give left child common C_L, old private pools, and additionally C_R as private at role i. Give right child common C_R, old private pools, additionally C_L as private at role j. Children satisfy the invariant (at most two private pools while any common colors remain). Both have a positive triple count: in the zero-private case each has at least two common and one private; in the one-private case the left has two common and at least one private, and the right has ≥1 common plus two nonempty private sets; in the two-private case both have ≥1 common plus two private sets.

Every parent rainbow triple is permitted in exactly one child. There are four possibilities:
- Three common colors: they have a strict majority in one pool C_L or C_R; in that child put the possible single minority color at its exempt role, and assign the rest from common. 
- One private color at role i: if both common colors are in the left pool choose left; if both in right choose right; if one each choose right (the left-pool common becomes private at right role j, the right-pool common fills k). The analogous rule reverses left/right for a role-j private color.
- Two private colors i,j and one common: choose the child's common pool containing that last color, which fills k.
- There is no third private type in these g>0 cases.
Thus the displayed partition covers every valid triple. It is disjoint because the left port color set (union of all allowed colors at its roles other than i) is disjoint from the right port color set (all allowed colors other than j), and a three-element set valid in a child must use two distinct port colors; two disjoint two-element subsets cannot fit the same triple. Hence the child counts sum exactly to the parent count, and both strictly smaller. Recursion terminates with one leaf per distinct triple. Special conversions only restrict role assignments of colors, never enlarge a port set, so they do not affect cross separation.

By induction every inflated selection in any external-state B uses distinct colors: within a leaf its three unblocked role copies use separate role colors; in a selected single child apply induction; in two selected children additional external classes block i on the left, j on the right, so the two used port palettes are disjoint. Thus the inflated tree's G(∅) is at most the initial number H of common colors. Since its number of leaves is binom(H,3), the simplex upper forces G(∅)=H. This proves the exact all-size inflated theorem, not merely the finite census. The actual physical ordinary tree F is bounded componentwise by G (terminal F≤G and recurrence monotone), so its physical K(F)≤H. For H≥4, the preceding nonuniform ordinary upper at H−1 gives strictly less than binom(H,3), since
    binom(H,3)−binom(H−1,3)=binom(H−1,2)>3(H−4)
for all H≥4 (the quadratic difference is positive). Thus the actual H-limited physical tree has K exactly H; H=3 is immediate. This already gives an ordinary lower with leading coefficient 1/6.

## 3. Explicit augmentation to the full conjectured lower binom(K,3)+K−3

The following simpler parametric tree gives the stronger all-K lower. All its states are verified by the exact recurrence rather than inferred from finite patterns. Use C_q(m) for a pure chain of m leaves whose every split missing class q has the other two indices in increasing order, built by first leaf on the left and remaining chain on the right. Its exact state is the homogeneous one-direction table. Define augmented chains:
- A_0(m): in C_0(m), replace its first leaf by a two-leaf split missing class1 (pair 0,2).
- A_1(m): in C_1(m), replace its first leaf by a two-leaf split missing class0 (pair 1,2).
For m≥2 the exact states, by the recurrence on the first split and the ordinary chain remainder, are
    A_0 = [m+1,2,m+1,1,m,2,m,0],
    A_1 = [m+1,m+1,2,1,m,m,2,0].
Each has m+1 leaves.

Let Q(a,b) be the integer rectangular grid hierarchy with a ordered columns along missing class0, each column C_1(b); its inter-column split is pair (1,2). For a,b≥2 it has ab leaves and exact state from the homogeneous two-type formula:
    Q(a,b) = [s,b+1,a+1,1,s−1,b,a,0], s=a+b.
For a≥3 define A_Q(a,b) to increase just the first column to C_1(b+1), leaving the other a−1 columns Q(a−1,b). It is the split (1,2) of C_1(b+1) and Q(a−1,b), and its exact state by substitution is
    A_Q(a,b) = [s,b+1,a+1,1,s−1,b+1,a,0].
Only the single-unblocked class1 width increases, and it has ab+1 leaves.

Fix s=a+b. Define the cascade R(a,b) recursively:
- R(2,b)=Q(2,b) (final grid unaugmented);
- for a≥3, split (0,1) with left A_Q(a,b), right R(a−1,b+1).
Thus it is an ordered cascade of the grids with widths a,a−1,...,2 and complementary b,b+1,...,s−2, with the first column augmented except in the final grid. The base state is
    R(2,b)=[s,b+1,3,1,s−1,b,2,0].
For all a≥3,b≥2 the exact general state is
    R(a,b)=[s+1,s−1,a+1,a−1,s,s−2,a,0].
To verify, substitute the A_Q table and the base R(2,b+1) when a=3, giving the stated vector directly. In the induction step a>3 the right table has s unchanged and a−1 in place of a. The eight maxima give respectively s+1, s−1, a+1, a−1, s, s−2, a, 0. All inequalities used in taking the maxima follow from a≥3,b≥2; this is an exact recurrence computation for arbitrary integers, not an asymptotic approximation.

Now take K≥5, m=K−2≥3. Build a tree by splitting (0,1) with left A_0(m) and right the split (1,0) of left A_1(m) and right R(m−1,2). Here s=m+1, and for m≥4 the cascade state is [m+2,m,m,m−2,m+1,m−1,m−1,0]. For m=3 use its base [4,3,3,1,3,2,2,0]. In both cases the first merge with A_1 gives exactly
    [m+2,m+1,m,m−1,m+1,m,m−1,0],
and the final merge with A_0 gives exactly
    [m+2,m+1,m+1,m,m+1,m,m,0].
Thus the full tree has saturated capacity F(B)=K−|B| on every proper B, and F(all)=0. Its actual physical maximum convex subset is exactly K. The K=4 special case m=2 uses the split (0,1) of A_0(2) and plain C_1(2); it has five leaves and the same saturated state at K4. At K3 one leaf suffices.

For K≥5 the unaugmented two chains plus all grids would have
    2m + Σ_(a=2)^(m−1) a(m+1−a) = binom(m+2,3)
leaves (standard sums of integers and squares; equivalently complete the sum over a=1,...,m). The two augmented chains add two leaves, and the m−3 nonfinal grids add one each. Total extra m−1=K−3. Thus every K≥3 has an actual rational GP triangular-hull stock with
    N_inner = binom(K,3)+K−3,  N_total=binom(K,3)+K,
all inner roots having exactly three copoints. This reaches the sharp proposed graded bound's lower side, without needing to exit our explicit hierarchy class. Together with the previous analytic upper, the maximum for this class lies in the interval
    binom(K,3)+K−3 ≤ M(K) ≤ binom(K,3)+3(K−3).
The leading coefficient 1/6 and the O(K) remaining additive gap for this class are consequently rigorous. The exact upper equality at arbitrary K, and any analogous upper for general planar point sets, are still open here.

## 4. Independent exact controls

Run node check.js. It constructs the exact palette tree for every K=3..22, checking the full rainbow-triple family at each recursive split, its disjoint partition, every selected role's cross-port color conflict test and exact ordinary/inflated recurrence. There are 17,690 palette nodes, 8,855 leaves, 163,685 split-code membership controls, 209 special conversions, and 16,670,676 actual color port comparisons. It then constructs the explicit augmented tree for every K=3..25, checks the exact leaf count and saturated eight-state table (K3 base separately), and computes actual physical K independently for both construction families at every K=3..9: integer tropical translations, all pair maximum-class comparisons, exact positive coordinate ratio margins and all GP determinants, then independent rational cup/cap slope DP. Every one realizes the claimed true triangular hull and exact K; the largest augmented physical K9 stock has 90 inner leaves, max log exponent466 and 129,766 GP determinants. Exact control JSON includes all tables and physical counts. These are replay controls for the general analytic constructions, not a claim of an unrestricted upper theorem.

The broader proposed independent virtual-phase completion Hall conjecture permits K−3 virtual singletons and all binom(K,3) triples when the actual hull is triangular. The augmented construction exactly fills this capacity at every K, giving a natural genuine sharp test family; proving no tree or arbitrary geometry can surpass it is the remaining upper problem.
