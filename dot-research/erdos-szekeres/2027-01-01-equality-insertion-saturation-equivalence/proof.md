# Minimum overweight table and exact equality-table insertion saturation

This packet concerns the weighted stretch/path-dual conjecture on ordinary actual planar general-position stocks, not the full Erdős–Szekeres conjecture directly. It gives a new equivalent geometric coverage question and exact necessary conditions; it does not prove the target.

For a nonempty x-ordered stock P, all ranks U,C,u,v,H and path score L have the meanings of main experiments/erdos_szekeres_20261231/path_dual.md. Fix integer prices t_i>=0, put w_i=2^(-t_i), S(P,t)=sum w_i, and

    D(P,t)=max_J [L_P(J)-sum_{i in J} t_i],

including the empty path with value zero. The target is S<=D+1 for all stocks and nonnegative integer costs. A restricted stock always has its ranks recomputed on that actual substock; paths through removed points are not allowed.

## 1. Necessary properties of a smallest-stock violation

Suppose some violation exists, and choose a violating stock P with the smallest possible number of labels (over all geometries and costs). Set D=D(P,t), T=max t_i. Every proper substock Q with removed total weight z satisfies the conjectured inequality, so

    D(Q,t|Q) >= S(P,t)-z-1 > D-z.

Since D(Q,t|Q) and D are integers and removing points cannot create a longer actual chain, this means

    D-ceil(z)+1 <= D(Q,t|Q) <= D.                       (1)

For Q empty use D(empty)=0 and S(empty)=0; the inequality remains valid from the same argument. In particular removal of any nonempty subset of weight at most one leaves D exactly unchanged.

Since n=0,1 cannot violate, every single-label deletion is a proper stock. Applying it to a minimum-weight point gives S-(D+1)<=2^(-T). Both terms are integral multiples of 2^(-T), so positivity forces

    S = D+1+2^(-T).                                    (2)

Deleting **each** maximum-price point p leaves Q with D(Q)=D and S(Q)=D+1, exact equality. This is sharper than just saying the excess is small.

For any proper nonempty prefix/suffix cut P=L union R, the two actual substock inequalities give D(L)+D(R)>=S-2>D-1, hence

    D(L)+D(R) >= D.                                    (3)

In particular there can be no cut with a unit positive gain D-D(L)-D(R)>=1. Such a cut is not universal even on equality tables: P=((0,0),(1,1),(2,0),(3,4)), prices (0,1,1,0), has D=2,S=3 and gaps all zero (exact replay below).

## 2. Insertion saturation theorem equivalent to weighted target

Let Q,t be any actual nonempty equality stock, i.e. S(Q,t)=D(Q,t)+1. Put D=D(Q,t). To insert a new GP point p with distinct x projection, form P=Q union {p}. Define the **unselectable-insertion value**

    D^-(Q,t;p) = max_{J subset Q} [L_P(J)-sum_{i in J}t_i],

where p is available in all actual cup/cap chains evaluating L_P but is forbidden as a written, paid path label. This is deliberately different from the ordinary new path value D(P,t') which can select p. Always

    D <= D^- <= D+1.                                   (4)

The following are equivalent:

* The weighted target holds on every actual GP stock and every integer nonnegative price vector.
* Every exact equality table Q,t is insertion-saturated: for every GP insertion p, D^-(Q,t;p)=D+1.

Proof of equivalence. If an equality table has a nonsaturating insertion, D^-=D. Among the finitely many paths J subset P containing p, take the maximum of L_P(J)-sum_{i in J minus p}t_i. Choosing a sufficiently large nonnegative integer price at p makes each such paid path value at most D. Consequently D(P,t')=D while S(P,t')=D+1+2^(-t'_p)>D+1, a violation. Conversely any smallest-stock violation has a maximum-price label p whose deletion Q is an equality table with the same D, by (1),(2). The original full paid value D bounds the max over paths not selecting p, whereas D(Q)=D is a lower bound upon allowing p as an intermediate. Thus D^-(Q,t|Q;p)=D, a nonsaturating insertion. All statements use original prices on old labels, not a reoptimized cost assignment.

### Proof of the one-unit insertion bound

For a strict cup/cap containing p as an internal vertex, deleting p leaves a strict chain of one fewer edge: the new long chord slope is the positive x-span weighted average of its two former adjacent slopes, and hence lies strictly between them. At a free chain endpoint deletion likewise removes one edge. Thus every single rank can increase by at most one.

For fixed endpoints i<j, any internal point of a strict cup lies strictly below the endpoint chord, and any internal point of a strict cap lies strictly above it. This follows by weighted averages of the increasing or decreasing edge slopes on the two sections of the chain. GP excludes points on the chord. Therefore p cannot be used in new longer cup *and* cap witnesses for the same endpoints, and H_ij=U_ij+C_ij increases by at most one. For any fixed old selected path J=(i_1,...,i_s), the terms u_first, H_ij-1 over connectors, and v_last use respectively the disjoint open x intervals left of i_1, between successive written labels, and right of i_s for possible new intermediate p. Exactly one of these intervals contains p. Thus L_P(J)-L_Q(J) is either zero or one. The empty path is unchanged. Maximize over the old paths to get (4).

Because all path net scores are integers, D^-=D+1 occurs iff **one previously optimal path** in Q has its unique affected rank term increased by one. A former suboptimal path cannot overtake D in one step. This is a geometric coverage criterion on the tight path network, not a statement about the existence of a new path selecting p.

For completeness the smallest price needed to keep the ordinary new value exactly D^- is

    c_p = max(0, M_p-D^-),
    M_p = max_{J subset P, p in J}[L_P(J)-sum_{i in J minus p} t_i].   (5)

One may compute M_p as the sum of maximal prefix-to-p and suffix-from-p scores with the cost of p excluded: they are independent because their other labels and x intervals are disjoint. Formula (5) follows directly by comparing the two classes of paths. If c_p>0, using c_p-1 yields D(P)=D^-+1. This isolates the insertion price from the geometric unselectable obstruction.

## 3. Exact finite polygonal pocket criterion

The tight source/sink/connector arcs can be computed on the original equality stock. Define prefix A_i as the maximal score of a path ending at i without its terminal free v_i and without its price t_i. Define suffix B_i symmetrically, starting at i without u_i and t_i. Then a source term u_i is on some optimal path iff u_i+B_i-t_i=D; a sink v_i iff A_i+v_i-t_i=D; a connector i<j iff

    A_i-t_i + H_ij-1 + B_j-t_j = D.

Indeed any maximizing prefix and suffix concatenate in increasing x order. The ranks of each old term do not depend on which maximizers supply the other terms.

For a tight source u_i use all its longest incoming cups (free first vertex). For a tight sink v_i use all its longest outgoing caps (free last vertex). For a tight connector H_ij use both families of longest fixed-endpoint cups U_ij and caps C_ij. The one-unit rank increase iff p can be inserted into at least one such longest old chain (delete p from the new longer chain for the necessity). Thus the saturation condition is exactly a union of ordinary geometric insertion pockets over the tight terms covering every GP p in the plane.

Explicitly for a cup, inserting between a,b requires x_a<x_p<x_b and y_p strictly below the line ab at x_p. If the cup has predecessor q of a and successor r of b, also require y_p strictly above both extension lines qa and br at x_p. Omit a support line when that adjacent edge is absent. These are precisely the strict consecutive-turn conditions, all remaining turns unchanged. A cap reflects all y inequalities. At the free start of an incoming cup, with old start a and next b, require x_p<x_a and y_p above the line ab (its extension); if the old chain is a singleton, only x_p<x_a is required. At the free end of an outgoing cap, use the reflected cap rule with x_p>x_a where a is old last vertex (the new slope must be smaller than the old last slope); for a singleton only x_p>x_a. These pockets are open convex polygonal regions, possibly unbounded, whose boundaries lie on old pair lines or vertical stock lines.

### Polynomial-size description without listing all longest chains

For a fixed tight rank term and fixed directed segment a to b, decide if it belongs to a longest cup of that term. The longest feasible prefix through a whose last slope is strictly smaller than slope ab (or empty prefix at a if endpoints permit) and the longest feasible suffix from b whose first slope is strictly greater than slope ab (or empty) are independent. Their lengths plus one equal the maximum length through segment ab. Concatenating any such two optimal pieces is a strict cup, since both cross comparisons are valid. Thus the segment belongs to a longest target chain exactly when this sum is the target rank. In that case all longest target chains through ab use individually maximizing pieces.

Among the maximizing prefixes with positive length, take the smallest last slope; with length zero omit its support line. Among maximizing suffixes with positive length take the largest first slope; with length zero omit. The two choices are simultaneously attainable by the independence just proved. For x_a<x_p<x_b, a smaller prefix support slope lowers its line at x_p, and a larger suffix support slope lowers its line (x_p is left of b). Hence the pocket from these choices contains every pocket from a longest cup using that segment. Reflect for caps. Longest prefix/suffix lengths and the extreme qualifying slopes can be computed by a finite dynamic rank scan over directed edges, using endpoint and final/first slope restrictions (a direct polynomial enumeration of edge states suffices). For the free-endpoint pockets, for each candidate start/end vertex take the most permissive first/last slope among maximum-length chains with that start/end; if the rank is zero there is only the singleton condition. Thus each tight rank term needs O(n^2) pockets, and all O(n^2) terms total O(n^4). This compresses an exponential list of explicit longest chains to a finite polynomial description; no runtime optimality claimed.

All relevant boundaries belong to the arrangement of pair lines and vertical stock lines. One can test every open arrangement chamber by taking one rational x in each slab between line intersection abscissae and stock x's, then taking one rational y between each two consecutive line values (including unbounded end intervals). Every full-dimensional open chamber intersects a slab because its x projection is open and there are finitely many slab boundaries. Membership of all pockets is constant on a chamber. GP insertions with distinct x never lie on arrangement lines. Rational old stocks therefore admit a polynomial finite chamber-coverage check as an exact property of the **specified equality table**. This is not an algorithm for proving saturation uniformly over all equality tables; full weighted conjecture still open.

## 4. Critical cut is not universally two

For orientation on the failed simpler induction, at D>0 let a vertex cut T meet every paid optimal path. Raising all its prices by one reduces D by at least one since scores are integral. The price mass loss is half sum_T w. A universal cut mass <=2 would suffice for induction (D=0 by t_i>=u_i+v_i and ordinary rank Kraft). It is false already for the four GP points ((0,0),(1,0),(2,1),(3,1)), all t=0. D=3 and three disjoint optimal paths exist, namely singleton 1, singleton 2 and path (0,3), so every optimal-path cut has mass at least 3; {0,1,2} is a cut. The prior independent multi-cluster obstruction in 2027-01-01-dual-recurrence-and-critical-cut-obstructions is stronger for unbounded cut sizes; this is only a small exact diagnostic.

However at any global maximizing ratio R=S/(D+1)>1 over all costs for a fixed stock (one may restrict to the finite truncation t_i<=g_i in main path_dual.md), every such cut has mass >=2R, because a smaller cut would improve the ratio after unit price rises and a D decrement. Also every label with positive price lies on an optimal path (otherwise lower its price once without changing D), and every label is omitted by some optimal path (otherwise price rise reduces D and improves the violating ratio, since w_i/2<=1/2<R). For arbitrary batch price rises Delta_i>=0 with D decreasing by k, ratio maximality implies mass loss sum w_i(1-2^(-Delta_i))>=Rk. These are conditional structural observations, not a proof that a violating table exists or is eliminated. If one chooses a minimal-stock counterexample and then minimal D among those violating costs, the batch loss must further be at least k+epsilon for k>0, otherwise the resulting smaller D remains a violation on the same stock.

## 5. Exact controls and scope

The verifier independently exhausts all old selected paths and actual longest chain witnesses, recomputes insertion ranks by a rational slope rank scan, samples all open arrangement cells for a bank of small rational equality stocks (plus non-equality controls), compares one-unit insertion and exact tight pockets, and checks (5). It independently verifies the compressed pocket descriptions by comparing their membership with explicit longest-chain enumeration. Example (1) in section 1 has every proper x-cut gap zero, yet all insertion chambers are saturated. The small critical-cut stock in section 4 is saturated by its full selected path: p extends one adjacent connector, or the first/last free endpoint rank. No finite test is used as a proof of universal saturation.


### Small-rank insertion regions via a known bounded endpoint theorem

An exact equality table arising from prices has a canonical minimal-prefix E_i, obtained from the longest paid prefix scan of main path_dual.md, and F_i=D+t_i-E_i. Suppose **these canonical F_i** obey F_i<=b. If inserting p as unselectable leaves D^-=D, compute minimal prefix E'_i using the same old paid labels but with rank terms now evaluated on the augmented actual stock. Then E'_i>=E_i, so F'_i=D+t_i-E'_i<=F_i<=b. These old updated E',F' are feasible against all old pairs and old endpoint ranks, by the usual minimal-prefix characterization with maximum value D^-.

We can extend the table to p by initially choosing

    E_p=max(u_p, max_{i<p}(D+H_ip-1-F'_i)),
    F_p=max(v_p, max_{j>p}(D+H_pj-1-E'_j)),

where all ranks now refer to the augmented stock and empty maxima are omitted. These enforce all p-related pair and endpoint inequalities, independently. For D>=1, the bound H_pj<=v_p+u_j and E'_j>=u_j gives F_p<=D+v_p-1 (also >=v_p). Raise E_p if necessary so t_p=E_p+F_p-D>=0; feasibility and the F bound are unaffected. Then the augmented feasible D table has weight strictly larger than D+1. Consequently, whenever the weighted target is already known for feasible tables at the specified D with every label F<=b, an equality table with its canonical F<=b can have no nonsaturating insertion with v_p<=b-D+1. Equivalently those low outgoing-cap-rank insertions must be covered by the optimal-path pockets. The symmetric statement uses the canonical minimal suffix F (maximal E) and low incoming-cup rank. This canonical qualifier is needed: starting from an arbitrary feasible F-bounded table need not give a bounded F after switching to the minimal-prefix representation.

For example the independently established B5-worker D=2 result with all table F_i<=2 (see that packet) implies pocket coverage for such canonical equality stocks at every insertion with v_p<=1. A different, complementary same-worker D=2 theorem for actual no-four-cap stocks and arbitrary feasible label bounds implies saturation for insertions preserving the actual no-four-cap property: a nonsaturating insertion could be given arbitrarily large price by the main equivalence, contradicting that known restricted weighted inequality without any canonical F assumption. These are transfers of existing scoped results, not new unrestricted coverage.

Final controls: 68 actual banks (40 exact equality), all 3,573 equality-stock open arrangement chambers covered, 3,993 insertion cases total; 315,652 individual existing-path increment checks, 2,431 positive minimal insertion prices, 138 genuine unraised cases in non-equality controls. Explicit pocket count 1,822 versus compressed 1,657, identical membership in all controls. The four-point no-good-cut equality has 38 open chambers, seven tight paths, 33 explicit pockets compressed to 31; the small critical-cut equality has 36 chambers and 13 tight paths. No universal geometric coverage claim follows from these finite tests.
