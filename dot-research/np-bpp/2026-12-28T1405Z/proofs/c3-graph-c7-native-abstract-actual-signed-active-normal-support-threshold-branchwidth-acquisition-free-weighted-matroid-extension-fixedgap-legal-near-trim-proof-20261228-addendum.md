# Automatic signed-active-support branchwidth sweeps with free independent tail extension

2026-12-28. C3/Graph/C7 abstract gap-facing addendum. Pure proof, no supplied instance data or raw run. Combines the earlier exact active Fourier coefficient cancellation/paid tail method, standard weighted linear matroid greedy, and the just-proved automatic actual-normal branchwidth acquisition. The novelty is an exact measured polynomial candidate family where zero coefficients are discarded, a heavy subset is automatically tested/solved and independently fillable tail mass is recovered for FREE without increasing its cut width. No generic favorable weight threshold or matroid branchwidth bound.

## 1. Actual odd objective, legal promise and exact signed aggregation

Let A be a true proper square cubic incidence matrix of N material bits and N physical rows; every material has degree three, actual row sizes three, and N divisible by three (if not, ordinary exact target is impossible by its required weight; no legal gap follows just from this). Let a verified target-covering affine odd chart of the ORIGINAL actual inventory have independent Gaussian binary phase b and exact material readouts

    x_i = o_i + ell_i.b     (mod 2),

for each actual material i. Every phase in this chart has odd row parity in every original physical row. “Target-covering” means every true exact solution, or at least one if existence-preserving restrictions were separately verified, has a phase in this chart; it is not assumed for arbitrary pins. The actual original row verification and backfill must be independently available.

For an odd actual word, every row has selected cardinality either 1 or3. Let Q be number of true rows of cardinality three, an integer >=0. Summing actual incidences gives 3 W=N+2Q, where W=sum_i x_i. Thus

    Q=(3W-N)/2,              W=N/3+2Q/3.

This is exact on the odd chart and NOT an identity between Q and arbitrary nonodd legal defect. With chi_a(b)=(-1)^(a.b), the true binary material value is (1-(-1)^o_i chi_(ell_i))/2. Aggregate all actual multiplicities, signs and constants to obtain the exact real character polynomial

    Q(b)= C + sum_{a in T} q_a chi_a(b),

where q_a=-(3/4) sum_{i:ell_i=a} (-1)^o_i for every nonzero label, T keeps ONLY labels with nonzero net q_a, and the constant C incorporates all zero-label terms and N/4. This expression follows directly from 3 W/2-N/2, with all actual row identities already verified. Coefficients are exact rationals with denominators at most four and actual multiplicities. In particular the sign and combined count are not inferred from an unsigned normal set. It is legitimate to discard every canceled coefficient's normal from the optimization problem, though each of those actual materials still must be evaluated in the final physical word.

An arbitrary functional on span T extends to the full phase normal space, by completing any basis. Thus exact optimization of this active polynomial needs neither the zero-coefficient labels nor a complete ternary owner relation presentation on T. Those omitted labels are evaluated consistently using the eventual full phase, and original parity remains automatic by chart verification. This is the earlier exact C3 active support cancellation principle, credited; here we optimize the active normal matroid's width automatically.

## 2. Discard a weighted tail, solve retained active support exactly, backfill and trim

Choose ANY retained subset U⊆T. Let

    tau(U) = sum_{a in T\U} |q_a|,
    Q_U(b)=C+sum_{a in U} q_a chi_a(b).

A linear functional on span U can be chosen independently of every complementary phase coordinate, so optimize this unary signed objective EXACTLY on the actual normal span of U. Suppose its optimum is u*. Extend any minimizing functional to the entire original phase chart by arbitrary values on a complementary basis, and evaluate every actual physical material bit. For any exact true full minimum Q*, comparison to a full phase attaining it gives

    Q_U(u*) <= Q* + tau(U),
    Q(output) <= Q* + 2 tau(U).

These inequalities are pointwise: restrict the comparator full phase to span U; dropped tail has absolute value <=tau, both for comparator and for any extension of a retained optimum. All outputs of the original chart have odd parity and genuine Q>=0 regardless of how the unweighted zero labels and paid tail phases are extended. We do NOT claim the chosen extension is best for the discarded objective.

In particular on a true YES within this target-covering chart, Q*=0 so Q(output)<=2 tau(U). To obtain a LEGAL binary word on the original inventory, start from this actual odd word, which has parity defect D=0 but may be overweight. Delete exactly E=W−N/3=2 Q/3 selected material bits, an integer (validated by the incidence identity); if Q=0 no deletion. There are enough selected bits since target weight N/3>=0. Each deletion flips the parity of precisely the three original incident rows (or at most three when counted as distinct row IDs, proper cubic here); hence the number D of final even-parity rows is at most 3E=2Q. The final weight is exactly N/3, legal. Therefore on YES the constructed actual legal word has

    D <= 4 tau(U).                                             (1)

More generally D<=2Q*+4tau. Verify every final physical row, actual weight and defect directly. This is the parity defect bound; it is not a claim that at most D rows fail count-one as opposed to parity. Offchart legal word may contain count3 but this does not affect (1). For exact full active optimization tau=0, Q*=0 iff the chart contains an actual exact target; target coverage gives exact decision. For arbitrary true NO, a positive exact odd minimum is ordinary exact infeasibility, not automatically all-legal fixed-gap.

Under a specified native promise of exact YES versus NO with D>=delta N for EVERY actual legal word, a measured retained solve with tau<delta N/4 always produces a checked word beating the NO threshold on a true YES. Such word cannot occur on promised NO. Thus actual witness verification distinguishes the promise whenever the structural retained solve and tail bound are certified. If those measured conditions fail, report UNKNOWN (unless another independent solver works). No actual NO gap lower is inferred from an odd objective lower alone.

## 3. Automatic actual active normal branchwidth sweep

For U viewed as actual vector labels, construct its binary matroid rank oracle by Gaussian elimination on U. Let w_U be branchwidth in the normal-cut-dimension convention (maximum dimension intersection of the two label spans along a branch-decomposition edge). Our immediately previous abstract branchwidth theorem solves the retained unary signed objective EXACTLY on a measured tree in 2^{O(w_U)} polynomial time: each label's cost sits at a leaf, and parent/child interface functionals assemble to genuine full functional. The method accounts for ALL linear dependencies of U directly via actual vector spans, even if their ternary relation incidence is disconnected/incomplete. It can equally use the exact full bag moment LP if an algebraic certificate is desired, but ordinary min-sum DP suffices.

Acquire the tree automatically using Oum--Seymour standard matroid branchwidth approximation, as precisely stated and primary-cited in that preceding note (Cor. 7.2, branchwidth convention cut dimension plus one; proof O(8^k n^4) rank-oracle calls). For desired cut-dimension cap k0, use parameter k=k0+1. If U has true optimum cut width <=k0, the algorithm supplies a tree of actual width <=3k0+1. Otherwise it may report structural failure, or still return an acceptable verified approximate tree; check all actual cut ranks, do not assume phase infeasibility from structural failure. Empty and singleton retained banks solve trivially.

Mechanically choose candidate retained banks by sorting the exact nonzero magnitudes |q_a| in nonincreasing order, with deterministic arbitrary order on ties. Try all prefixes (including empty and full) or equivalently a desired threshold list with all ties handled explicitly. Each candidate can be tested/solved with automatic width acquisition at cap k0. There are only |T|+1 prefixes. We need not claim monotonicity of a particular approximation algorithm across prefixes; verify each returned decomposition, then actual objective/tail. More generally any additional polynomial-sized family of verified candidate subsets can be tried alongside. The endpoint exact conditional class is: there exists a tried retained bank with genuine cut width <=k0 and sufficiently small measured tau (or a returned tree under the corresponding width cap). The algorithm then deterministically finds a valid near witness on YES by (1). Total time 2^{O(k0)} times a polynomial in physical input size, including the sweep and exact rank oracle costs. k0=O(log N) or O(log^2 N) hence measured polynomial or quasipolynomial time respectively for fixed positive promise delta. This is not a generic bound on actual active matroid branchwidth or distribution of coefficient mass.

## 4. Recover independent tail mass for FREE without increasing width

The plain heavy-prefix sweep can be strictly strengthened by a simple measured matroid extension. Fix one candidate retained U with a verified cut decomposition. In the quotient phase-normal space V/span(U), consider projections of the discarded active labels a in T\U. Use a maximum-weight independent set with weights |q_a| in this linear matroid: sort by nonincreasing nonnegative weights and accept a exactly when its quotient vector raises the current rank (ordinary weighted matroid greedy, exact binary span check). Call the accepted set I. Zero quotient labels can never be accepted; equal/dependent projections are handled by the same test. This maximizes the recovered weight among all choices whose quotient vectors are independent, by the usual weighted matroid greedy theorem (not an optimization over arbitrary possible low-width additions).

Independence in the quotient means the ACTUAL normals in I are themselves linearly independent and their span has trivial intersection with span(U). Indeed any combination of I lying in span(U) would give zero projected combination, forcing all its independent projected coefficients zero. Thus the union U∪I is the direct sum of the normal vector matroid on U and |I| independent singleton labels. Its normal cut-dimension branchwidth is no larger than the verified width of U (attach singleton trees outside that summand, cuts between summands have zero intersection; a cut within U has the same overlap as before since all added singleton symbols are independent of it). For empty/singleton U use the trivial independent solve. Equivalently solve U's objective in its existing chart, and CHOOSE the signs on the independent added labels to minimize each q_a chi_a separately, which is possible simultaneously by their direct-sum span. Extend this combined minimizing functional to full chart arbitrarily as in §2. No new branchwidth query is needed for these additions.

The retained optimum is exactly

    min Q_(U∪I) = min Q_U - sum_{a in I} |q_a|,

and the paid tail becomes tau(U∪I)=tau(U)-sum_{a in I}|q_a|. Use this smaller exact tail in (1). This never worsens the certificate and may recover arbitrarily many low-weight labels if their quotient directions are independent, without introducing any new interface state cost. The empty-heavy prefix includes the natural maximum-weight independent normal basis baseline as a special case (credit ordinary weighted basis methods). The enhancement is optimal only in its stated class of freely added independent quotient labels, not all possible low-bag-width factor additions.

Thus a fully deterministic practical candidate acquisition is: aggregate actual signed active coefficients; sweep heavy prefixes and obtain measured low-cut trees when possible; greedily recover all feasible weighted free independent quotient additions; choose the best verified tail/witness among these candidates; evaluate original material bits, odd Q and actual trimmed legal D. The sufficient promise inequality uses the measured final tail, not simply a bound on retained dimension. All arithmetic and target witness checks are at actual coordinates.

## 5. Scope and credit

This adds a practical conditional acquisition/cost reduction to the previous normal branchwidth theorem and earlier signed active-cancellation/paid coefficient tail methods; the independent extension uses elementary linear matroid greedy and direct sums. Other C7/Graph/NAV weighted basis, low-rank normal and separator methods are adjacent. No supplied instance data, new raw test, generic threshold success, global width bound or NP/QP/BPP inclusion claim. Even if the full actual active matroid has large branchwidth, these certificates may succeed by a low-mass tail; conversely if no tried tail is small or retained cut width low, the method does not decide the promised class.
