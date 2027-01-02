# Rectangular and suffix truncation in the weak-anchor family

## Definition and exact reduction

The weak-anchor family consists of actual finite x-ordered GP no-four-cap stocks with positive integral fees, budget D, every regular row y=0,...,D-1 containing a fee-one weak zero h_y with E=lambda=e=y (and possibly one fee-one peak p_y), and saturated tail h_D,f of E=lambda=e=D,D+1, fees1. Other vertices are arbitrary highs. This definition permits every regular row to miss its peak, or any mixture of weak full/missing-peak rows.

Take integers 0<=a<b<=D. Retain every original regular vertex satisfying

    lambda_i >= a,   e_i <= b,

together with h_b and the next actual weak anchor h_(b+1) as new tail (if b=D, use original final f in place of h_(D+1)). In particular every weak zero h_a,...,h_(b-1) is retained, and its optional original fee-one peak is retained (e_p=y+1<=b). These are exactly the old fee-one points in the rectangle: no p from row y>=b or y<a is retained; h_b is tail not a regular zero. Any other retained points have lambda<b, because e<=b and row b's offset zero already occupied by the unique weak zero h_b (if b<D). Every old tail high is absent since the tail saturated originally.

Shift labels without changing positive fees:

    D'=b-a,   E'_i=E_i-a,   S'_i=S_i-a,
    t'_i=t_i,   F'_i=D'-S'_i=b-S_i.

Then the retained actual geometric stock with shifted labels is legal and belongs to the same weak-anchor family of budget D'=b-a. All cup/cap counts in this proof are recomputed on the actual induced substock; deleting points cannot increase them. No extrapolated geometry is required.

## 1. Actual order of retained points and anchors

Every retained regular vertex i has lambda_i>=a and lies after h_a, since if it preceded h_a with lambda_i>=a=e_h_a, the edge into h_a would have nonincreasing lambda, actual type2, and require e_i<e_h_a=a, impossible for e_i>=lambda_i>=a. (The anchor h_a itself is the first point.) Similarly every retained regular i lies before h_b: if after h_b, the edge h_b→i has nonincreasing lambda and target e<=b=e_h_b, simultaneously demanding type2 and nonincreasing e, impossible. Equality of e with lambda_i<b also directly gives increasing lambda order into h_b. Weak zeros themselves appear in increasing y; thus h_b and h_(b+1) (or final f) are penultimate and final retained points.

## 2. Legal shifted labels

Every pair margin E'_j-S'_i equals E_j-S_i and so dominates actual induced U'+C'-1. Positive fees unchanged. Actual incoming cup rank u'_j is bounded by E'_j: any nonempty true cup path in the induced stock begins at a retained vertex i with original lambda_i>=a, and its length is <=U_ij<=e_j-lambda_i<=E_j-a=E'_j by the proved cup-envelope lemma. For a first vertex u'=0 and E>=lambda>=a. The same bound applies to the two retained tail points, using their original E.

For individual outgoing cap rank, actual no-four-cap gives v'<=2. If S_i<=b-2, F'_i=b-S_i>=2, enough. A regular retained point cannot have S_i>=b since S_i<=lambda_i<b. If S_i=b-1, necessarily lambda_i=b-1. It cannot have e_i=b-1, because that zero slot is already the true weak h_(b-1), with S=b-2. Thus e_i=b. Every other retained later point before or at h_b has e<=b=e_i, so the edge i→that point is actual type1, has no actual cap successor in original stock, and cannot start a two-edge cap in induced stock. The only later point with e>b is the new final vertex, which cannot be the middle of a cap. Therefore v'_i<=1=F'_i, legal. New penultimate h_b has F'=b-(b-1)=1, final h_(b+1) (or original f) has F'=b-b=0; their actual induced outgoing cap ranks are 1 and0. Hence every label is legal.

This argument uses the presence of weak zero h_(b-1) and would fail for an arbitrary tight zero at that position. It does not merely shift abstract labels without checking actual individual ranks.

## 3. Recomputed actual backward states

Cup-only formula lambda_i=min_j(E_j-U_ij) is exact on both legal stocks. Deletion and the uniform E shift imply lambda'_i>=original lambda_i-a. For every retained weak h_y with a<=y<=b, E'_h_y=y-a equals this lower bound; since lambda'<=e'<=E', both lambda',e' exactly equal y-a. New final h_(b+1) or f has lambda'=e'=E'=b+1-a; new penultimate h_b already has lambda'=e'=b-a, consistent with its weak fee-one label.

For any retained old peak p_y, its original order is p_y<h_(y+1): equal e=y+1 with lambda_y=y<y+1. In new states lambda'_p>=y-a and e'_p<=E'=y+1-a. If lambda'_p>=y+1-a, the edge to retained h_(y+1) would have nonincreasing lambda and demand increase of e despite e'_p>=lambda'_p>=e'_h_(y+1); impossible. Thus lambda'_p=y-a. Its e' must equal y+1-a (otherwise same row and same e as retained h_y, impossible since equal-e edges strictly increase lambda). No old peak is lost or reinterpreted.

Any other induced regular vertex precedes h_b; if its recomputed lambda'>=b-a, the edge into h_b is type2 and requires e'<e'_h_b=b-a, impossible since e'>=lambda'. Hence every such point remains regular. Fees unchanged, so no added fee-one points besides the retained original peaks/weak zeros. The smaller stock has exactly the stated weak-anchor pattern and saturated tail. This proves structural preservation, not only raw legality.

## 4. Right suffix without upper-e cutoff

For a>0 and b=D, a stronger variant retains ALL original vertices with lambda>=a, with no restriction on e (including high e>D). Keep original h_D,f tail; D'=D-a, E'=E-a, S'=S-a, t unchanged, F'=F. Pair margins unchanged, outgoing cap ranks only decrease, and incoming rank u'<=E' by the same actual cup envelope and retained source lambda>=a. All retained regular points originally precede h_D, and weak anchors/peaks remain exactly placed by the same recomputation proof. Thus right-suffix truncation is legal and weak-anchor preserving even with e>D.

## 5. Conditional proper-interval capacities in a lower-budget induction

Suppose W<=D'+1 is known for every weak-anchor stock at budgets D'<D, as in an induction/minimal-counterexample argument. For each proper interval [a,b] with b-a<D, apply the rectangle theorem. The retained weak zeros h_a,...,h_b and final additional anchor are exactly (b-a+2) fee-one points of combined mass (b-a+2)/2. Removing just this known mass from the lower-budget upper bound leaves

    sum of W_i over original positive-offset points with
         lambda_i>=a, e_i<=b   <= (b-a)/2.

This includes optional peaks; zero anchors are excluded from the sum. At b=D,a>0 the suffix variant strengthens it to all positive-offset points with lambda>=a, even e>D. These are rigorous **conditional on the lower-budget theorem** interval capacities, not unconditional closure of the full weak-anchor conjecture.

Equivalently each positive-offset point has an interval of permissible half-unit levels [lambda_i,min(e_i,D)) within 0,...,D-1 (nonempty), and every proper contiguous interval has enough half-unit capacity for all jobs whose entire permissible interval lies inside it. The interval Hall theorem then leaves only the entire-domain cut as potentially deficient in a minimal-D counterexample. A proof that actual weak-anchor geometry forbids this final overload, or a legitimate size/budget reduction that charges it, is still needed. No full Hall or weighted closure is asserted here.
