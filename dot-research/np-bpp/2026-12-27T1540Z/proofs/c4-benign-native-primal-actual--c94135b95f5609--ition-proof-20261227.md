# Support-minimal odd chart: actual defect-boundary elimination, constant interior branches and rank-profile acquisition

2026-12-27, C4. Integrated strengthening of the independent allowed-zero set internal-rank theorem. The ordinary Gaussian contradiction witness may have width N. Here split the true parity equations into constant-width good-row consistency and a physically bounded actual defect boundary, acquire its low rank if present, and branch with distinct interior/expensive budgets. Also exact low-rank boundary profile enumeration. All exact-target internal-zero rank hypotheses remain conditional. No generic small defect count, target rank, or boundary rank; no new stock run.

## 1. Start and true zero-only projection

Use the actual cubic ternary N=3m inventory with matrix A over GF(2) and K=ker A. Let y be the actual odd word obtained after the previous theorem's mechanical support-only descent: each nonzero h supported on the current selected materials is applied to remove weight until no such direction remains. Thus with current-one set O and zero set Z,

    {h in K : h_z=0 for every z in Z} = {0}.

Let Q be the actual number of count-three rows; all remaining rows are count one, called good. If Q=0 we are already exact. The actual zero-conflict graph H has vertices Z and one edge between the two zeros of each good row. An independent set of flipped zeros is exactly the condition preventing ANY old good row from becoming count-three when applying h in K, as previously proved. In particular every genuine target's difference has independent selected zeros S*=Z intersect supp(x*). We never assume H bipartite.

For clarity, the physical nonnegative cost identity for any h in K can also be read directly from incidence counts. Let g_a, d_a=3−g_a be good/defect incidence counts for each a in O. Then

    3 sum_{z in Z} h_z − sum_{a in O} g_a h_a
       = 2 (#formerly good rows that become count-three) >=0,
    sum_{a in O} d_a h_a
       = 2 (#formerly count-three rows corrected) <=2Q.

First identity: in a good row the even flip has either zero flips, one old-one plus one zero (net zero), or two zeros (net two). Second: each old count-three row has zero or two flips. These are integer counts on actual bits, not GF2 equalities. Thus no-new-defect and full correction correspond to zero of the first functional and value 2Q of the second. The solver below uses the more explicit actual local equations, not an assumed easy signed code-weight oracle.

Partition O into G (at least one incident good row) and I (no good row; every incidence on an original count-three row). For each a in G choose one actual representative good row (a,p_a,q_a), where p_a,q_a in Z. In every h in K,

    h_a = h_{p_a} + h_{q_a}.

Thus EVERY other actual good row (a,u,v) is exactly the zero-only consistency equation

    h_u+h_v+h_{p_a}+h_{q_a}=0.

This is an equation on at most FOUR actual zero labels (cancel repeated terms modulo two). Conversely, if the zero bits satisfy these equations, assigning every G bit its representative pair sum satisfies all good-row parities, including representatives.

For the original count-three rows substitute these G expressions, leaving the exact binary linear system

    M h_I = R h_Z.

Here M is the actual coefficient matrix of original count-three rows on I; RHS comes only from representative zero pairs of G materials appearing in those rows. Let G_b be the subset of G having at least one original count-three incidence, and define the actual zero boundary

    B = union_{a in G_b} {p_a,q_a}.

There are at most 3Q distinct such owners, hence |B|<=6Q. R has all its nonzero columns in B. Because the current incumbent is support-minimal, M has full column rank: otherwise a nonzero kernel vector on I, extended by zeros on G and Z, satisfies every original actual row parity and is a prohibited support-only direction. This includes the empty I case.

By exact Gaussian elimination of M, feasibility is precisely a family of linear consistency equations on h_B (left annihilator times R). On that feasible set h_I is uniquely determined by h_B via a fixed linear formula (take independent pivot rows, verify all). EVERY original count-three row's actual material flip readouts are consequently linear forms on h_B: for a G material in such a row use its representative pair; for I use the unique formula. No other zero readouts can affect them.

We now have an exact description of the actual projected full kernel on zero coordinates: the constant-width good equations and the boundary consistency equations. Given any satisfying zero tuple, all current-one bits are recovered uniquely as above, and the resulting physical h lies in K. All coefficients/tested rows are actual and can be recorded. To correct every original count-three row, require its recovered even flip tuple not all zero (necessarily has exactly two ones). To guarantee no new defects, require independence of the zero support in H. These conditions together are equivalent to actual exact-one of y xor h.

## 2. Target-safe forced-one branching with separate interior and boundary costs

Use exact Gaussian elimination of the full K or its equivalent projection from §1. At a node maintain actual zero-label pins h_z=1 (no assumed target labels). Let P be the affine kernel slice, rejecting inconsistent nodes. Compute its entire forced-one ZERO set S as in the previous theorem. If S contains an actual H edge, reject. Form the TENTATIVE zero tuple z=1_S; it agrees with all pinned/forced values of P, although it need not satisfy the full parity equations yet.

Test in this order:

1. If some actual good-row consistency equation fails at z, branch pinning one of its zero labels currently assigned zero to one. There are at most FOUR choices (interior/cheap branch). Discard any inconsistent or identically zero branch. Never branch a label already in S.

2. If all good equations pass but a boundary consistency equation fails, branch pinning one of its currently zero labels to one. These labels lie in B, so at most |B|<=6Q choices (boundary/expensive branch).

3. If both consistency tests pass, recover the real physical h by the §1 formulas. Its zero support S is independent and all original row parities hold, so this is an actual monotone odd result. If all Q old defective rows corrected, verify the exact-one word and stop. Otherwise choose one actual original count-three row with zero flip tuple. For that row's three recovered material readouts take the union of supports of their linear forms in B. Branch pinning a currently zero B label in this union to one (again expensive, at most 6Q). An empty eligible set in a necessary branch gives no target-compatible completion.

At every explicit branch the new pin is not forced one in the current slice. If it is a fixed zero it is rejected; otherwise its pin increases rank by exactly one. A target-compatible branch exists whenever any genuine target x* agrees with the current pins: its difference h* in P has independent flipped zeros S* and S subset S*. For a failed linear consistency equation, its support must contain a current zero of the tentative tuple that is one in h*, since the equation is satisfied by h*. For an uncorrected actual defect row, its target flip tuple must change some readout from zero to one, so at least one label in the indicated support union is added by the target zero tuple. Thus branching exactly on these possible pin-one labels is complete for the conditional comparator. Rejecting a forced-one conflict cannot reject a compatible target.

Let k=rank span{f_z:z in S*} for this actual target, with f the true homogeneous kernel coordinate forms. Every target-path added pin comes from S* and strictly increases rank. Hence at most k pins suffice; at that point all S* forced one, and no outside zero forced one because h* witnesses the slice. So the tentative χ_S is the target zero tuple and the exact test succeeds. The algorithm is simultaneous over all branches, not supplied the right choices.

Naively cap total depth k, giving O(max(4,6Q)^k poly(N)) exact conditional time. More sharply cap total pins k and number of EXPENSIVE branches b separately. Along the comparator path every expensive pin is in B intersect S*, and these selected forms are linearly independent (even relative to the preceding cheap pins). Thus it suffices that

    b >= rank span{f_z:z in B intersect S*}.

The true target rank on the actual boundary is not known; this is a comparator bound, and an upper bound r_B=rank f(B) is measured. Moreover |B intersect S*|<=2Q: each selected zero label occurring in a boundary representative pair forces that boundary owner a's flip one (independence of the two zero endpoints, plus parity), and each such active owner supplies only one selected representative zero. Each such owner has a true count-three incidence flipped by h*, and total such material incidences over those rows is exactly 2Q. Thus b can also be capped using the actual Q upper bound, though this may be loose.

With at most k branch steps, at most b expensive, and respective fanouts <=4 and max(1,6Q), the node count is bounded by

    sum_{j=0}^k sum_{i<=min(j,b)} C(j,i) 4^(j-i) max(1,6Q)^i
      <= 2^{O(k)} max(1,6Q)^b.

All checks at a node polynomial in actual input size. This gives deterministic strict QP N^{O(log N)} under k=O(log^2 N), b=O(log N), or more generally k+b log(max(2,Q))=O(log^2 N). In particular even if k is larger than O(log N), the constant interior branches can be useful when the actual boundary penetration is small. This is stronger than the previous generic Gaussian width w^k: it uses the actual good-row parity structure, a unique defect elimination, and only charges expensive alternatives to a physically bounded boundary. If budgets exhausted without solution, report UNKNOWN unless search was truly unrestricted. Neither target rank bound is general.

## 3. Exact boundary profile enumeration and defect profile alternatives

Compute the measured actual projection rank

    r_B = rank span{f_z : z in B}

from the full true kernel K. The possible B-coordinate tuples of h are an actual binary linear image of size 2^r_B, not 2^|B| artificial independent values. Enumerate these profiles mechanically via a basis of the projection, check actual defect consistency and the recovered defect-row tuples. Keep only profiles in which every original count-three row has exactly two flips. Pin such a full B profile in the full K, using actual zero and one pins (not just positive ones). The slice is genuine; discard if empty or actual forced-one zero set conflicting.

Now run the branch algorithm of §2 using ONLY cheap interior good-equation violations. The tentative zero tuple automatically retains the entire prescribed B profile (all its ones forced and all its zeros fixed), so both boundary consistency and the correct defect flip patterns stay true. As soon as the good equations pass, recover the actual exact word. If a target with r_Z(S*)<=k exists, its genuine B profile is among the enumerated, and the target-compatible pin-one depth is <=k (preexisting profile pins can only reduce it). Therefore conditional exact time

    2^{r_B} 4^k poly(N).

This is strict QP when r_B,k are O(log^2 N), even if Q is linear but its actual boundary forms have small rank. No claim r_B small merely from having few edges or high girth.

Another exact alternative when the actual Q is itself small: enumerate the three possible true two-flip patterns on each OLD count-three row (at most 3^Q), checking consistency on shared actual materials. Pin these material bits in the full K. This fixes ALL I materials and all G_b current-one flips. For each G_b owner its representative zero-pair sum now has a fixed RHS (an equation on two zero labels); the other good consistency equations remain at most four labels. At nodes compute forced-one set S as before and branch on a failed such local equation's currently zero terms (at most four), preserving the actual defect pins. When every local equation passes, assign all G bits by representative pairs and all I bits by the prescribed defect profile; every original actual row is exact after flipping because S independent. This alternative does not even need M full column rank, since every I bit is fixed by the enumerated patterns. Target-compatible depth <=k as above yields

    3^Q 4^k poly(N).

Conditional strict QP for Q,k=O(log^2 N). Do not confuse this with earlier owner phase gauge and hole-profile enumeration: here the arbitrary nonbipartite zero graph is handled by actual forced-one independent-set and constant-arity consistency branching; no gauge, local response bijunctivity, or packing premise. These are alternative measured backends on one actual chart, not three independent universal algorithms.

## 4. Mechanical acquisition of low-rank actual representative boundary

For each boundary owner a in G_b, at least one defect incidence means it has AT MOST TWO good rows available as representatives (proper cubic). Let W0 be the actual span of all f_a for a in G_b, computed in the full true kernel dual. For any chosen good pair (u,v), f_u+f_v=f_a lies in W0; consequently their images in quotient K*/W0 are the SAME vector. Call it the option for choosing that actual row.

For any one representative row per boundary owner and resulting B, the span f(B) contains W0 (each f_a is the sum of its selected pair), and modulo W0 is generated by precisely the chosen option vectors, one per owner. Thus

    r_B = rank W0 + rank span(chosen quotient options).

This gives an exact way to recognize/acquire a low incremental boundary rank WITHOUT guessing a target. Each owner has at most two actual options (possibly zero/equal). Seek a quotient subspace W meeting each option set (containing one vector). Start W=0; find any unsatisfied owner and branch adding one of its at most two actual option vectors, strictly increasing rank. If a comparator option selection has quotient rank <=ell, along at least one path W stays in its span and reaches a covering subspace within ell rank steps. When all option sets hit, choose one actual row whose option lies in W for each owner and recompute full true B/rank. This is exact recognition of quotient rank budget ell in 2^ell poly(N), with iterative increasing declared cap if unknown. Non-boundary owners may choose any actual representative (their good equations remain width four and don't enter R).

Alternatively deterministic greedy add BOTH distinct available options of an uncovered owner. Relative to any minimum-rank comparator quotient space W*, one of these newly added outside-current-W vectors belongs to W*, so dim(W intersect W*) increases by at least one. At most ell_min iterations, each contributes rank <=2, hence a verified choice with r_B<=rank W0+2 ell_min acquired in polynomial time. This is an elementary matroid rank-hit method (credit prior C4/C7/B4 actual rank-cover mothers), now applied to genuine selectable representative pairs so obtains a real boundary, not a virtual arbitrary pin bank. Do not infer total rank small since W0 itself may have large rank.

All downstream costs use the actual measured chosen B and readout ranks; the hidden target rank on selected zero labels S* is separate and unchanged by choice of representative rows. No generic small incremental rank or target internal rank.

## 5. Relation to the fixed analytic control and scope

The preceding independent-zero theorem's explicit proper connected N9 control has actual zero graph K4 (not bipartite), Q=3, support-minimal odd incumbent, and exact target selected-zero set {z0} of rank one. It is covered by all the above methods; no new data run or tuning. The actual boundary size is at most four there. The root's previous fixed N1836 and unavailable N2331 are not rerun.

The new contribution is true defect elimination at a support-minimal odd word, giving local four-label good consistency plus actual boundary zero forms, and then exact target-compatible rank branching with separate measured boundary penetration and actual boundary profile rank. This is a conditional solver, not a proof of universal small Q, k, b, r_B or a general native fixed-gap solver / NP containment. Any successful physical word is always checked on every original row.

## 7. Analytic connected high-nullity, low-boundary-rank carrier (no numerical rerun)

Attach the preceding actual N9 zero-K4 defect gadget to a neutral ring with 3m additional material labels U_i,V_i,W_i, i cyclic modulo m, m>=3. For every i add rows (U_i,V_i,W_i), (U_i,V_{i+1},W_{i+1}), (U_i,V_{i+2},W_{i+2}). The rows are all proper and distinct, each material has exactly three incidences, and the ring incidence graph is connected (the U_i link consecutive V/W pairs). Give the neutral ring incumbent and target all V_i selected, all U_i,W_i zero. Thus every ring row exact-one. For every j the actual homogeneous direction toggling V_j,W_j is valid (two toggled bits in each of their common three rows); these m directions have disjoint support.

Connect the two inventories by ONE actual incidence switch: take the defect good row (z1,z2,A4) and neutral good row (U_0,V_0,W_0); exchange their actual zero labels z1 and U_0, giving (U_0,z2,A4) and (z1,V_0,W_0). All degrees preserved, new mixed triples proper/distinct and every selected bit retains its good-row status, because BOTH exchanged materials are zero in BOTH declared words. The original defect rows and explicit target difference C={z0,A1,A2,A3} are unaffected, since the exchanged labels are not in C and the affected defect good row does not meet C. The neutral pair directions likewise survive (both exchanged labels have zero flip in every neutral direction). Both original incidence components were connected 3-regular bipartite graphs, hence bridgeless (perfect-matching decomposition places each edge on a cycle). Removing one incidence from each does not disconnect either; the new cross incidences connect them. The entire actual inventory is proper, connected, cubic, with N=9+3m, low girth (remaining repeated pairs). The zero graph is still nonbipartite, containing e.g. its untouched z0-z1-z3 triangle.

The given odd incumbent has all five old A labels and all m neutral V labels selected, W=m+5,Q=3; every selected material touches at least one actual good row, so already support-minimal. The exact target retains the neutral ring word and the original N9 target {z0,A4,A5}, so W=m+3=N/3. Its selected-current-zero set is the singleton {z0}, of actual readout rank one; the defect circuit remains genuine. The true boundary owners are still just the five A labels; all their representative pair readouts use only z0,z1,z2,z3 and possibly U_0, so r_B<=5. Thus measured Q, target internal-zero rank and actual boundary rank stay CONSTANT although full GF2 nullity is at least m+1 by the m independent surviving V/W pair directions and disjoint defect circuit. Real homogeneous nullity is at least m from the signed V/W directions. This is a strict analytic case of the new exact conditional algorithm (given this odd incumbent) avoiding full-kernel enumeration of exponentially many words, not a lower bound on blind or alternative solvers. No generated numerical stock or tuning.

For an independently VERIFIED typed finite lift with repeated incumbent/target (not a new lift existence proof), each repeated current-one material retains a good incidence and so support-only minimality. If its GF2 kernel has the repeated base space plus extra dimension e, the actual selected-zero forms on all z0 fibers have rank <=1+e, and the d>=m repeated neutral directions survive. Thus the earlier internal-zero-rank exact theorem applies on such genuine lifted rows with given incumbent, without deck labels in the rank/anchor search. Do not infer a blind favorable incumbent, high-girth rank guarantee, or a universal lift theorem from this analytic low-girth base.

## 8. Blind incumbent acquisition on this same low-girth attached carrier

The given-incumbent control of §7 can be strengthened without any new fixture run. A raw algorithm can recover a suitable odd incumbent by simple exact-one unit propagation and a binary linear solve, with no hidden ring/defect labels or target. To prove this, consider the actual bipartite incidence pattern between U_i and the pair index j of the ring rows; initially it is connected 3-regular bipartite (each U adjacent to j=i,i+1,i+2), hence bridgeless. Removing the one U_0-to-pair-0 edge that was switched leaves this pattern connected. The new physical ring row (z1,V_0,W_0) attaches z1 to pair 0.

In an exact-one Boolean propagation test, setting ANY ring U_i to one forces both V_j,W_j zero in each incident remaining ring row. That pair of zeros in another ring row forces its U owner to one. Along the connected remaining pattern all ring U bits become one and all pair bits zero. The switched ring row then forces z1=1. Conversely testing z1=1 immediately forces pair 0 zeros and then all U_i=1 along the same connected pattern. In either case, the original defect row (z0,z1,A1) forces z0=A1=0; row (z1,z3,A4) forces z3=A4=0; switched defect row (U_0,z2,A4) forces z2=0. The remaining original good rows (z0,z2,A2), (z0,z3,A3), (z2,z3,A5) then each force their sole unknown one, A2=A3=A5=1. This physically contradicts the actual row (A2,A3,A5) being exact-one. Each propagation step is on an actual retained/switch row, not on hypothetical graph labels.

Thus the mechanical raw algorithm testing each actual material bit=1 with exact-one unit propagation and declaring it necessarily zero ONLY if a contradiction is found safely pins all these U_i and z1 to zero. Additional certified zero pins cannot lose true targets; there are genuine exact targets as proved above. The solver never needs to identify a material as U or z1 from metadata. Solve the full actual odd affine system A y=1 over GF(2), respecting all these certified zeros, by Gaussian elimination. It is feasible because any genuine exact target is odd and respects them. In this arbitrary solution every physical ring row now has its U (or swapped z1) bit zero, hence V_j+W_j=1 for each j. Every ring row is actually EXACT-one, and each pair has one selected bit, though its choice is arbitrary. Only the constant nine defect materials/rows may fail exactness. Perform the same support-only descent until K_O=0. No ring selected bit can flip at such a step (it is the unique current one of its physical good rows and the other two are current zeros); certified zero bits never flip in a support-only removal. Thus the final acquired incumbent still has exact arbitrary neutral pair choices. Its number Q of actual count-three rows is at most nine, not assumed exactly three.

There exists a genuine exact target with the SAME arbitrary V/W pair choices as this terminal incumbent: use the original defect exact target {z0,A4,A5}, all U and z1 zero, and retain those ring choices. The two mixed switched rows remain exact, since their exchanged labels are zero. Consequently the target difference is supported solely on at most nine original defect labels. In particular its selected-current-zero readout rank is <=9, a fixed constant on the actual full homogeneous K (no dimension bound on K itself). This is precisely the comparator condition of the previous exact internal-zero anchor theorem, with the mechanically obtained support-minimal incumbent. Enumerating actual anchors up to rank nine and enumerating their genuine K_S gives a true exact word in polynomial time from ONLY raw physical rows, and the boundary method is also polynomial here since the actual Q<=9 and k<=9. This raw-only solver is not told the favorable incumbent, target labels, defect gadget, or neutral groups. The proof uses their fixed construction to certify why the generic safe operations succeed, not as algorithm input. Full GF2 nullity remains >=m+1 in this carrier; all preceding low-girth and non-universal caveats remain. No blind guarantee on arbitrary lifts or new fixture run.
