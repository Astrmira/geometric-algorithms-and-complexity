# An exact finite Fourier indicator bank from ternary incidence cycle rank and hidden syndrome rank

2026-12-28. C3 with B4/Graph. Pure abstract theorem, no supplied data or new raw analysis. Gives an explicit sufficient higher-rank indicator certificate bank whose normalized pseudo-moment polytope is the TRUE global phase-moment polytope on its represented characters. The construction mirrors the exact cycle/hidden-syndrome DP but proves exactness of the Fourier LP itself. No generic small rank or favorable instance claim.

## 1. Setting and the exact local indicator bank

Let T={a_1,...,a_n} be distinct nonzero binary normal vectors spanning V. An actual phase is a linear functional b in V*, with label bits x_i=b(a_i). Suppose given a distinct set of m complete rank-two planes, each a triple of actual labels whose sum is zero. Their ternary coefficient row span R is contained in the full relation kernel K of the normal map GF(2)^T -> V. Let s=dim K-dim R and fix a basis h_1,...,h_s of complementary hidden relation rows (binary vectors indexed by T). Thus a label assignment is an actual phase evaluation iff it satisfies every chosen plane parity equation and

    sum_i h_j(i)x_i=0,   j=1,...,s.                             (1)

This exact lifting/evaluation criterion was proved in the previous C3/C7 abstract finite-state theorem. Include arbitrary unary and plane-supported local objectives if desired; in the physical odd application the true count-three objective Q>=0 is a sum of actual row indicator penalties (and constants), each on such a plane or line. The theorem below concerns the entire represented global phase cube and these exact local objective functions; omitted physical constraints cannot silently be presumed solved.

The incidence graph B has variable label nodes T and one factor node per chosen plane, three incidences per plane. Let beta be its cycle rank (edges outside a spanning forest). Select an ordinary spanning forest by deleting beta incidence edges. Let F be the set of VARIABLE endpoints of these deleted edges; |F|<=beta. Let H=span{a_i:i in F}, with h=dim H<=beta, and choose a basis of H among those actual feedback labels. Conditioning on H evaluation fixes all feedback label values, even if they participate in deleted edges. This is a measured construction, not an assumption that their unknown actual values are available.

For any chosen normal subspace U, include ALL its evaluation indicators

    I_(U,e)(b)=2^(-dim U) sum_{a∈U} (-1)^(e(a)) chi_a(b),
    chi_a(b)=(-1)^(b(a)), e∈U*.

The exact normalized Fourier pseudo-moment constraints are y_0=1 and E_y I_(U,e)>=0 for every included atom. Here y_a are the global shared character coordinates for all represented a in the union of selected subspaces, with actual objective coefficients zero on any new nonobjective virtual labels. Each U then has a GENUINE evaluation law on U*, whose probabilities are those Fourier inverse expressions: they are nonnegative, sum to one, and their full character means are y_a by finite character orthogonality. Two included subspaces have matching marginal distributions on any common span whose labels are in both: all characters of that span have exactly the same y coordinates, determining the distribution. This is the earlier B4 dual-law/indicator fact, credited, and does not by itself give global consistency.

We will construct O(n+m+1) such subspaces of rank at most

    h+2+3s <= beta+2+3s,                                      (2)

such that EVERY normalized feasible moment vector on their union is a true global distribution's character means on that union. In the complete case s=0 the rank sufficiency is h+2<=beta+2; the construction then uses only small spans of actual labels. For hidden s>0 it uses explicit derived virtual syndrome normals, possibly long sums of actual labels, so it need not be inside a bank restricted to spans of <=rank many actual labels. All chosen vectors are genuine known normal vectors in V, not newly introduced independent physical variables.

## 2. Build a binary tree of local bags with feedback separator H

Give each original variable label node a bag containing its actual label a_i. Give each original plane node a bag containing its three actual labels (their span has rank two). At every bag include the selected basis of the feedback span H as shared named items. Use the retained forest incidence edges to connect these bags.

For any label that is NOT in F, no incidence of that variable was deleted: if an edge incident to it had been deleted, it would by definition be in F. Thus the bags containing this label (its own variable bag and all its actual adjacent plane bags) are connected in this forest of bags. A feedback label may occur in nonconnected places after the deletion, but its normal lies in H, whose basis evaluation is shared in EVERY bag. Hence its value is fixed consistently by the same H profile in all places; no accidental assumption of local equality is needed.

Connect the separate forest components into one tree via dummy bags containing only H basis (or edges joining chosen roots with no additional original label scope); this does not disturb connectivity of unpinned label occurrences. Root the resulting tree, and replace any node of higher outdegree by a chain/tree of duplicates of its SAME bag so that each final node has at most two children. This takes O(n+m+1) total bags: each original tree edge needs only a constant number of new duplicate junctions. Duplicating a bag preserves connected occurrences of every unpinned original label; every H basis remains present everywhere. Dummy bags have no original label scope. Each original plane still occurs as a bag with its full three-label scope; duplicates are allowed and impose no additional cost terms by repetition unless we explicitly intend them.

Choose an OWNERSHIP of original label IDs by bags: label i is owned exactly once, at one designated copy of its original variable node bag (which contains a_i). All other bags own none of its contribution; in particular a plane bag, even when it contains a_i, does not own that variable's syndrome contribution. Duplicates have the same scope but only one appropriate copy owns each original label. Feedback labels are also owned exactly once, at their corresponding designated variable bags. If some original label coincides with a basis vector of H, distinguish its logical name from the H basis name when useful; both evaluations of that same vector coincide in any local bag. This ownership is for the later hidden equations, not to remove label incidences or physical constraints.

If s=0 no further augmentation is necessary. Subspaces of all bags are then H plus a local line, plane or empty scope, rank <=h+2. The next section handles s>0 without an assumption that arbitrary missing parity checks can be enforced just by local plane laws.

## 3. Hidden syndrome normal augmentation and rank bound

For a node u of the rooted binary bag tree, let S_u be the set of original label IDs OWNED in its entire descendant subtree including u. Children-owned sets are disjoint, and the set O_u owned at u is disjoint from them, so

    S_u = O_u disjoint-union S_v over children v of u.

For each hidden relation index j=1,...,s define the actual (possibly zero or repeated) virtual normal

    g_(j,u) = sum_{i in S_u} h_j(i) a_i in V.                     (3)

These are explicitly computed using the given actual normal vectors and chosen relation basis. They are not new free phase coordinates. At the root r, S_r=T, so g_(j,r)=0 because h_j is a true full label dependency. At every node the following is an exact vector identity of the ORIGINAL normal space:

    g_(j,u) = sum_{v child of u} g_(j,v)
                         + sum_{i in O_u} h_j(i) a_i.             (4)

Augment bag u by its own s syndrome normals g_(j,u), and the s syndrome normals of each of its at most two children v. Regard each pair (j,u) as a named syndrome item, appearing in bag u and also in its parent bag (unless root). Distinct item names with equal vector normals are allowed; every local linear evaluation automatically agrees on equal vectors. Zero vector items need no nonzero character coordinate and always evaluate zero. Each bag still contains H basis and its original local label scope, and contains every owned label needed for (4).

Let U_u be the span of all vectors in this augmented bag. Its dimension is at most h (feedback span) +2 (original local scope rank) +3s (own and two child syndrome lists), proving (2). Some ranks will be smaller due to exact linear dependencies (4), duplicates, zero vectors and other relations. We enumerate every phase evaluation indicator on each such U_u; its labels may include additional virtual sums of the bag generators because the full subspace law is included. All such derived vectors are actual elements of V. There are O(n+m+1) bags and <=2^{h+2+3s} atoms per bag, with coefficient support of that same size. This is an explicitly verifiable atom/character bank; no enumeration of all global phases required.

## 4. Exact global-consistency proof: ordinary item tree gluing followed by true normal relation evaluation

Take ANY normalized feasible pseudo-moments y for this exact bank. By §1 there is a genuine evaluation law on each U_u. View such a law as a finite probability distribution of the bit values of the named items in that bag (the included generators). It is supported on assignments that are actual linear evaluations of that bag span, so every within-bag linear normal identity holds with probability one.

Adjacent bags have matching marginal distribution on their COMMON NAMED ITEM values. Proof: all vectors attached to common names lie in both spans; their entire span is contained in both; all its characters have the shared y values, so the distributions of its evaluations and thus of the named item tuples agree exactly. This holds even if some names denote zero, duplicate or dependent vectors. We do not assume named items independent.

Perform tree gluing on these ORDINARY finite item marginals: sample a root bag according to its law; for each child, sample its local law conditional on the values of all names shared with its parent. Those shared values have the needed distribution, by the marginal equality. On zero-probability separator values no conditional choice is needed (the parent draws them with zero probability). Inductively every bag retains EXACTLY its specified marginal law, and adjacent bags agree on their common names. Each original unpinned label's occurrences are connected, so all occurrences have the same bit; feedback labels have their values determined by the globally shared H basis, which is the same in every bag because present throughout. Thus we obtain a global assignment x_i to EVERY original label. Each syndrome item (j,u) occurs in its own and parent bag, so its value, call it gamma_(j,u), is consistent across the corresponding edge. We do not require that every accidental equal vector at completely different nonadjacent bags is already matched at this step; named-item gluing is sufficient for the next algebraic verification.

For each original chosen plane, its bag's linear evaluation ensures x_i+x_j+x_k=0 on its true three-label dependency. The hidden syndrome recursion (4) holds for that bag's actual linear functional and hence for its sampled item values. Therefore

    gamma_(j,u) = sum_{v child} gamma_(j,v)
                        + sum_{i in O_u} h_j(i)x_i.

Induction from the leaves, using the disjoint ownership partition, gives gamma_(j,u)=sum_{i in S_u} h_j(i)x_i for every node. The root syndrome normal is zero, so gamma_(j,r)=0. This is exactly each hidden relation (1). Consequently the global assigned label values annihilate ALL of K (chosen ternary relation span plus the hidden complement). By §1 there EXISTS a true global linear functional b in V* with b(a_i)=x_i for every actual label. Since these labels span V it is unique on V; if the larger ambient chart has unused dimensions, extend arbitrarily there.

This global b agrees with every sampled item's local value:
* actual label items by definition of x_i;
* H basis items since they are chosen actual feedback labels, whose values agree globally;
* syndrome item (j,u), because its actual normal is (3) and b evaluates it to the just-proved partial XOR gamma_(j,u).

These items generate each U_u. Hence the sampled evaluation on EVERY full bag span is exactly the restriction of this same global phase b. It follows in particular that all accidental equal virtual normals across different branches, and all additional larger intersections of bag spans, are consistent in the final global phase, even though the ordinary-name tree gluing did not explicitly impose every such intersection. This conclusion uses the verified full hidden relation basis and root-syndrome zero, and would be false for an arbitrary collection of locally consistent bags without it.

Thus gluing and phase lifting construct a probability distribution on true global phases whose character means equal y on the ENTIRE union of the represented bag subspaces: each such character appears in at least one bag, and that bag's sampled evaluation law was preserved. This proves the difficult inclusion of our theorem.

Conversely a global phase b supplies the normalized deterministic feasible moments y_a=chi_a(b), and any probability distribution on global phases gives a feasible convex combination because the indicators are pointwise nonnegative. Therefore the normalized feasible pseudo-moment polytope of this constructed bank is EXACTLY the convex hull of global phase moment vectors restricted to the represented characters.

This is an exactness statement about the bank with its global shared character IDs. It is not the incorrect assertion that arbitrary independent short-rank local pseudo-laws automatically glue as linear functionals on their union of spans. The item gluing + exact global relation lifting is what makes the proof work even when a new bag's intersection with the previous global span is larger than its immediate tree separator. It complements the earlier B4 measured subspace-cover running-intersection gluing prefilter, which conditions on covered overlaps to prove redundancy, rather than constructing a globally exact bank as here.

## 5. Consequences for exact objective optimization and phase guards

Any linear objective polynomial supported on these represented character positions has the same minimum expected value over normalized pseudo-moments as its true minimum over global phases: the feasible moment polytope is exactly their convex hull, so the minimum linear functional equals the minimum on deterministic phases. This applies to exact actual count-three Q in the full odd chart, since its row indicator terms and constant/unary contributions lie in the original local bag spans.

For such Q>=0 the earlier positive-indicator primal maximizes beta_0 in a coefficient identity Q=beta_0+sum_j lambda_j I_j with beta_0,lambda_j>=0. It is feasible at beta_0=0 because all original row indicator terms (including constants/nonzero multiplicities) belong to the expanded bank. Exact rational LP duality and normalization (the prior B4 normalized dual argument with y_0>=1 before normalization; nonnegative objective permits normalization) identify its optimum beta_0 with the normalized minimum E_y Q. This theorem proves

    beta_0^* = min over actual global phases Q.

In particular it detects EXACT infeasibility iff that minimum is positive. No inference of a fixedgap lower on arbitrary legal NONODD words is made; Q is the exact true objective on the supplied odd chart. If actual target completeness of that chart or its physical row/objective representation fails, the LP solves the represented phase system only.

If zero-Q moments are feasible, the global distribution constructed in §4 has expectation Q zero, and Q is nonnegative on every phase. It is therefore supported entirely on actual exact target phases. For any represented phase indicator of the included bags, its maximum probability on this exact zero-Q moment polytope is now either ZERO (no exact target attains that profile) or ONE (some target attains it, hence its deterministic point is feasible). There is no intermediate fractional maximum for these represented indicators. Thus B4's phase-maximum endpoint acquisition and earlier positive-multiplier acquisition (equivalent to phase maximum zero on the same bank) agree on all such target guards in this constructed exact bank. Every necessary unary pin on a represented normal, and every forbidden included phase profile, can be acquired by an exact ordinary LP. This is an asymptotic sufficiency bound, not an assumption that a smaller selected rank-three bank is generally exact.

Adding further indicator atoms to this exact bank cannot reduce its exact objective lower than true min Q (true phase points remain feasible and old exact bank constraints remain). It may not force the moment coordinates of entirely NEW extra normals to be globally realizable; the exactness theorem proved all characters in the explicitly constructed bank, not arbitrary later additions. For conclusions about maxima of newly added indicator phases, verify their additional structure separately.

For s=0, the bank construction uses only subspaces generated by at most h+2 actual normals (feedback basis chosen from actual labels and local plane basis actual). Thus a full virtual indicator enumeration of all spans of up to beta+2 actual normals, including all phases and exact zero coefficients at missing labels, contains the constructed exact bank for the actual objective and suffices for that optimum. We need not enumerate all of it: the explicit O(n+m) bag choice does the same. A particularly sparse acyclic complete incidence forest has beta=0,s=0, so the actual line-and-plane rank-two local bank itself is already globally exact. This is the exact local-law statement behind the simple tree DP; it fails if there are missing hidden relations (prior hidden-code forest counterexample) or choices of plane scopes not sufficient for the target system.

For s>0, the explicit syndrome normals may be long actual sums, even when their number s is small. One must add those verified derived vectors rather than claiming the same bound on rank in a bank restricted to short generators actual actual labels. The bound (2) is subspace rank for that explicitly constructed virtual bank, which is enough for an exact LP.

## 6. Complexity and scope

Compute the full relation check, hidden basis, feedback set, bag tree, and syndrome normals by exact polynomial-time preprocessing on the explicit label and plane inventory. Each bag has rank <=h+2+3s and its explicit atom coefficient columns number and support size at most 2^{h+2+3s}. Thus all Fourier positions, coefficient identities/constraints and rational LP encoding size are 2^{O(beta+s)} times a polynomial in the input size. The only indicator denominators are powers of two of polynomial bit length, and all normal operations over GF(2) are exact. An exact rational LP solver has polynomial cost in this explicit encoding, so overall deterministic 2^{O(beta+s)} poly(inputsize), matching the measured regime of the earlier finite-state DP. It gives polynomial time for beta+s=O(log inputsize), quasipolynomial for beta+s=O(log^2 inputsize), conditional on the actual label representation and local objective scope.

The earlier direct DP remains simpler and often more efficient; this result is a structural bridge to Fourier certificate/phase-maximum acquisition. It gives a concrete sufficient rank and explicit bank whose pseudo-laws are globally exact, not merely an existence statement of a true positive certificate. It does not say a generic high-girth native chart has small beta/s, a generic selected small-support bank contains these syndrome normals, or that all-target affine pin saturation detects this structure. No supplied data, new raw scan, fixedgap lower for arbitrary legal words, or NP/QP/BPP claim.

Credit: prior C3/C7 abstract complete ternary cycle-rank and hidden-syndrome exact state DP; B4 ordinary local indicator Fourier law and strict subspace gluing/phase endpoint hierarchy; Graph measured separator-span DP. New here is the explicit feedback + virtual syndrome binary bag bank and the proof of equality of its entire represented normalized moment polytope with true global phase moments even in the presence of accidental nonlocal virtual label overlap.
