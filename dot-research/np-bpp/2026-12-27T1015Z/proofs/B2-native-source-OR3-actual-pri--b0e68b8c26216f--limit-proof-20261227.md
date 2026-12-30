# Exact private-component weighted projection on exterior chains, grid certificates, and high-occurrence monotone resolution

2026-12-27, NAV. Pure finite ordinary signed source mathematics. This extends exact private opposite-pair orientation contraction to regions with a few genuinely repeated mixed interior labels and arbitrarily many simple/private labels, when true exterior literal scopes admit a compact count order. It provides an exact weighted ordinary-clause projection, actual min backfill, and a direct arbitrary high occurrence variable elimination with nonincreasing row count on sign-side chains. A sharp pq lower bound shows why generalized ordinary CNF elimination cannot universally have nonincreasing row count. Standard finite difference/transport and Davis–Putnam are credited. No new stock run, no general low-chain-width guarantee.

## 1. Actual private component recognition and true local value oracle

Input finite ordinary signed formula on actual raw variable IDs and actual clause IDs, with nonnegative row weights. Initial rows proper OR3, subsequent exact projections may have greater arity. Normalize identical signed literals within each row, remove tautologies as always true, and record actual empty row constant penalties. Keep distinct row IDs even if identical literal sets, unless explicitly aggregating their weights and reversible ownership. Work with a selected exterior label set X. No target bits are specified. Any selected set can be checked mechanically; below all claims conditional on measured local structure.

Build the actual row adjacency graph joining clauses sharing a raw variable NOT in X. Its connected components have the crucial property that every label outside X occurring in those rows appears entirely within ONE component. Thus such labels are genuinely PRIVATE to that component. Labels in X remain one consistent raw bit across all their actual occurrences, even across different components. No cloned independent copies.

For a component R of s actual current rows, write each normalized row as
    C_i = D_i ∨ A_i,
where D_i is its disjunction of actual signed EXTERIOR literals (labels X) and A_i its actual private literals (labels outside X). Either disjunction may be empty. Row weight w_i. If D_i is tautological the original row is covered by every exterior word; remove it with its true witness ownership. If A_i tautological, same (or simply normalize C_i first). An empty D_i is ALWAYS false as an exterior disjunction, not an omitted row. An empty A_i is an always-false private clause when its exterior part fails.

For any fixed exterior word y, rows where D_i(y)=true are automatically satisfied. Only the remaining subset
    S(y)={i : D_i(y)=false}
needs private optimization. Define for EVERY subset S of actual row IDs of the component
    F(S) = min over private raw assignments h of Σ_{i∈S} w_i · 1[A_i(h)=false].
This is the exact minimum original weighted row failure in this component when exterior y has S(y)=S. For arbitrary S not actually induced by any exterior word, F(S) is still a well-defined formal subset optimization. These extra formal values cause no false claim when only realized subsets are used. For S⊆T, weights≥0 imply
    F(S) ≤ F(T) ≤ F(S)+Σ_{i∈T\S} w_i.
The second inequality uses an actual optimal assignment for S, evaluated on T. Every optimum is attained by a genuine finite private word, not a local fractional profile.

### Polynomial-in-component-size times 2^k exact subset value oracle

Let H be the actual PRIVATE labels which violate the mixed-single-pair/unate property in the complete private clause family {A_i} of this component: both polarities occur and some polarity occurs twice or more. Let k=|H|, mechanically counted. (Internal labels unate may occur arbitrarily often.) One may instead provide any private set H whose structural removal makes every remaining private label unate or exactly one occurrence each sign. We do not require finding a minimum such set.

For ANY subset S, compute F(S) exactly as follows. Enumerate the 2^k actual raw bits of H. For each h_H, restrict to rows i∈S, substitute these bits into the private disjunction A_i, drop rows made true, remove their false pinned literals, record the empty-private-row failure penalties. All remaining private labels have the mixed-single-pair/unate property: the original structural removal of H had that property, hereditary under further occurrence deletions. Set all remaining unate variables to their good polarity (nonnegative weights make this optimum-safe), giving true anchors, and construct actual graph of mixed-single-pair variables as real edges between their positive and negative clause occurrences. Every connected component containing an anchor or cycle can be covered exactly; every anchorless tree necessarily fails at least one row and can fail precisely its cheapest actual row, by orientation away from that row. See earlier deterministic mixed-pair orientation and weighted component projection proofs. This gives exact weighted optimum and an actual minimizing internal assignment for that h_H. Choose least total across all H assignments. Fill absent internal vars arbitrarily. Verify all selected actual private clauses, and save a genuine word per value query if desired. Complexity 2^k poly(s+n), regardless of the count of all other private variables or their graph width. This is exact weighted optimization, not a test relying on local satisfiability alone.

One can also use ANY other independently verified exact internal optimizer to obtain these F(S) values; e.g. first exact private-pair contraction may further shrink the internal variable set. Main guarantee here uses the explicit 2^k orientation oracle, requiring few repeated MIXED private labels, not few total interior variables. Exterior variables can be arbitrarily many. If k unknown but large, report cost/condition, not a general efficient oracle.

### Mechanical selection scope

Given X, connected components, all private labels, k, and the exterior scope conditions below are exactly mechanically recognized from actual occurrence lists. For acquisition without a specified partition one may try any fixed polynomial library of exterior label sets (for instance all frequency thresholds: take X={labels with raw occurrence count >t}; test the induced actual components). Alternatively start from a verified actual clause partition, put every label touching two groups into X, then take internal connected components. This ensures privacy by construction, not by a hidden target. There is no theorem that one of these choices always yields small k or narrow exterior orders, nor that choosing all labels exterior gives useful reduction. The results apply exactly to recognized components and may leave arbitrary exterior constraints.

## 2. Exact ordinary weighted projection of a literal-inclusion chain

Suppose the actual normalized exterior disjunction scopes in one component form a chain by signed literal set inclusion. Order the actual row IDs such that
    D_1 ⊆ D_2 ⊆ ... ⊆ D_s
as sets of actual signed literal expressions. Repeated identical sets remain distinct rows in arbitrary canonical order. Empty scopes (if present) are the smallest sets. Tautological scopes already removed. This is a mechanical syntactic test using actual sign labels, no hidden conditional implication.

For every exterior assignment y the failed exterior disjunctions form exactly a PREFIX of this order, with some length t=t(y). Indeed if D_j is false then every subset D_i, i≤j, is false; if D_i is true then all larger D_j are true. Duplicate sets fail together, and empty initial scopes always fail. Some abstract prefix lengths are unrealizable, harmless.

Let S_t={1,...,t}, φ(t)=F(S_t), φ(0)=0. Compute φ(t) and a genuine private optimizing word h_t for t=0,...,s by the exact subset oracle. Since all weights nonnegative, φ(t)−φ(t−1)=δ_t satisfies
    0 ≤ δ_t ≤ w_t.
The lower bound follows by restricting any prefix-t word back to t−1. The upper follows by taking the optimal prefix-(t−1) word and adding the at-most-w_t contribution of row t. This is a comparison of true actual private optima, not a fractional convex hull.

Replace the entire region by the ordinary exterior clauses D_t with new weights δ_t (omit zero-weight rows for weighted optimization), where any empty D_t weight is an unavoidable constant. Their exterior failure cost at y is
    Σ_{i : D_i(y)=false} δ_i = Σ_{i≤t(y)} δ_i = φ(t(y)).
This equals the exact minimum weighted failure of the original whole region over its private raw variables given y. Backfill with stored genuine private word h_{t(y)}; exterior-true rows automatically satisfy, and verified active private rows attain exactly φ(t(y)). All private labels occur only here, hence this backfill does not conflict with any other component or outer rows.

This is genuine exact additive weighted projection, not approximate loss. Number of nonzero projected row IDs at most s, each new weight ≤its row's previous weight, total weights ≤Σ_i w_i. If original weights unit, each φ is integer and δ_t∈{0,1}: the projection literally retains a subset of the exterior disjunction rows, with true unit costs (and possible constant empties). No new weighted copies needed. Time (s+1)·2^k poly(s+n), no enumeration of the exterior labels. It can remove arbitrarily many private variables at once with exact backfill. Repeated exact projections preserve original weighted optimum; if all original weights positive, optimum zero iff exact SAT. If some original rows have zero weights, weighted zero alone is not exact SAT; use unit feasibility checking or separate hard constraints as appropriate.

### Nontrivial analytic shortened control, no target/common fixed mode

Take interior variable x private to four rows and exterior labels u,v:
    (x∨u)           weight1;
    (¬x∨u)          weight2;
    (x∨u∨v)         weight3;
    (¬x∨u∨v)        weight1.
Rows proper as shortened (two binary, two ternary), true mixed x has 2 positive/2 negative occurrences. The exterior scopes in displayed order are {u},{u},{u,v},{u,v}, a literal chain with duplicates. Formal prefix minima over x are
    φ(0..4) = (0,0,1,2,3),
hence δ=(0,1,1,1). Exact projection is u with weight1 and u∨v with total weight2 (keep two weight1 owners or explicitly aggregate identical truth event weights). When u=0,v=1, only first two exterior rows fail: choosing x=false incurs1, x=true incurs2. When u=v=0, all four active: choosing x=true incurs3, x=false incurs4. Thus no single fixed x mode is optimal for all exterior words. The chain projection genuinely captures changing interior response, and is not simply deleting a dominated mode. If needed, binary rows are genuine residuals of proper3 via independently proved false-padding pins (fresh z filler forced false by four signed clauses on z and two fresh auxiliary labels). No linear/highgirth claim for that simple padding realization.

For all-unit variants, repeat actual row occurrences as distinct owners to realize the indicated weights if desired, but do not then claim linearity. The weighted version above already provides a strict finite analytic control.

## 3. Bounded chain-width grid and exact nonnegative Möbius projection certificate

More general actual exterior scope inclusion poset may have a chain partition of size r. Treat equal scopes as comparable in fixed actual row-ID order. Mechanically find a minimum chain partition, e.g. standard finite-poset chain covering via maximum matching in the bipartite comparability graph: matching links increasing elements into vertex-disjoint paths and vice versa, so min chains equals s−matching size. Even any verified chain partition suffices. Within chain ℓ order D_{ℓ,1}⊆...⊆D_{ℓ,sℓ}. For actual exterior y its failure pattern is a prefix of each chain; define grid vector t=(t_1,...,t_r) with 0≤tℓ≤sℓ. Let F_grid(t) be the true private minimum on the union of those actual row prefixes. Compute every grid value and a real minimizing private word using §1. Grid size ∏(sℓ+1)≤(s+1)^r, so acquisition time ≤(s+1)^r·2^k poly(s+n), QP under appropriate bounded parameters (e.g. k=O(log²s), r=O(log s)). Do not claim every formal vector occurs in an exterior word: actual y determines one vector, and its stored word gives exact backfill.

This already is an implicit exact piecewise local cost table on true exterior profiles rather than enumeration of all exterior assignments. To retain ordinary additive OR form, test its multivariate finite-difference/Möbius coefficients. For u=(u_1,...,u_r)∈grid define
    β_u = Σ_{J⊆{ℓ : u_ℓ>0}} (−1)^{|J|} F_grid(u−1_J).
The other coordinates are unchanged, and β_0=F_grid(0)=0 (any previous unavoidable constant handled separately). Exact telescoping on the product of chains gives
    F_grid(t)=Σ_{u≤t} β_u.
This is elementary iterated one-dimensional difference inversion, no approximate interpolation.

If ALL β_u≥0, form an ordinary exterior clause for every positive coefficient:
    E_u = OR of D_{ℓ,u_ℓ} over ℓ with u_ℓ>0,
with weight β_u (empty index constant if needed). Normalize its actual literal union. For a real exterior assignment y with prefix vector t,
    E_u(y) is false iff every D_{ℓ,u_ℓ}(y) false iff u≤t.
Therefore its total true failed-row cost is exactly F_grid(t). Tautological E_u is never false for a real y, so remove it safely (its formal orthant may have no realized grid point); empty E_u contributes a constant. This gives exact weighted ordinary-clause projection and the same actual saved private-word backfill. Every output literal is an actual exterior label with its real sign. No new Boolean selectors.

If weights of original region are all unit, F_grid integer and all β are nonnegative integers. Their sum =F_grid(max grid)≤s, so at most s positive coefficients; if weights>1 integer coefficients can still be split into at most s actual unit symbolic row copies in the all-unit-input case, preserving total row count. Even if several output ORs identical, keep separate or aggregate explicitly by summed weight. With arbitrary rational weights, total added weight ≤Σ_i w_i; number of nonzero coefficients can exceed s, so test that separately if strict row-count nonincrease desired. For r=1 this recovers §2 with stronger per-row δ bound.

A simple additive-separability special case is F_grid(t)=Σℓ F_grid(t_ℓ e_ℓ) (zero baseline); then only coefficients with one nonzero coordinate are needed, each nonnegative. More generally cross coefficients may be positive and represent true interactions through literal unions. The nonnegative Möbius condition is mechanically checked after exact table generation, not assumed. If some coefficient negative, this exact nonnegative representation on the ENTIRE formal grid by orthant indicators cannot hold (Möbius coefficients unique). It does NOT prove impossibility on only realized exterior profiles, or with arbitrary other clauses/auxiliaries. One may keep exact grid table for a genuine outer factor backend, but no generic solver claimed for arbitrary coupling of such tables. The final near/exact word must be evaluated on all real original clauses.

## 4. Strong direct high mixed occurrence resolution without count increase

A particularly useful case of the grid principle has ONE private high variable x, and arbitrarily many positive and negative occurrences. Its rows are
    A_i ∨ x, weights a_i, 1≤i≤p;
    B_j ∨ ¬x, weights b_j, 1≤j≤q.
All A_i,B_j are actual normalized exterior signed disjunctions, possibly empty, with no x. Assume p,q≥1; pure x can simply be set good. Crucial structural test: within EACH polarity separately, the residual literal sets form a chain:
    A_1⊆...⊆A_p, B_1⊆...⊆B_q.
This is a mechanically checkable true occurrence-scope condition. No restriction on p,q, total degree, or overlap between the two chains. Equal residual sets remain distinct current row owners.

For any exterior word y, A residual failures form prefix length i and B failures prefix length j. Let cumulative weights
    P_i=Σ_{a≤i} a_a, N_j=Σ_{b≤j} b_b, P_0=N_0=0.
Choosing x=false costs P_i, x=true costs N_j. True conditional minimum = min(P_i,N_j).

Define nonnegative rational transport weights by interval overlap:
    γ_ab = length( (P_{a−1},P_a] ∩ (N_{b−1},N_b] ).
Zero-length intervals ignored. Replace all x rows by ordinary cross resolvents A_a∨B_b ONLY where γ_ab>0, with that weight. Normalize actual literal unions, drop tautologies (their false event impossible), record empty resolvent constants.

For any actual prefix i,j, its failed resolvents are exactly the relevant cross pairs with a≤i,b≤j. Summing weights gives
    Σ_{a≤i,b≤j} γ_ab
      = length( (0,P_i] ∩ (0,N_j] )
      = min(P_i,N_j),
because each interval family partitions its cumulative segment. This is EXACT weighted projection for every exterior word. The interval-overlap weights are precisely the nonnegative mixed grid differences of min of two cumulative functions. Backfill x by comparing actual P_i,N_j and choosing the cheaper true raw bit. No exterior profile enumeration and no forward distortion. This is a monotone interval/transport rule, not a new general resolution theorem; ordinary exact pair resolution is the p=q=1 special case.

### Row-count nonincrease for arbitrary high p,q 

The intervals on each side are contiguous disjoint consecutive pieces along the common line. On the common covered segment (0,min(P_p,N_q)] each positive overlap is one piece of the common refinement. There are at most p+q−1 positive pieces: at most p−1 interior endpoints from first sequence and q−1 from second, plus one segment (zero-length intervals/tied endpoints only reduce the count). Equivalently sweep the two cumulative arrays, advancing at least one row index at each interval end. Thus at most p+q−1 generated positive-weight resolvents, STRICT count reduction from p+q when both sides nonempty. Tautology elimination helps. For unit weights, γ_ab=1 only at diagonal pairs a=b≤min(p,q), so exactly at most min(p,q) ordinary resolvents. This is a substantial nonincreasing weighted elimination at arbitrarily large mixed occurrence counts, unlike unrestricted Cartesian-product Davis–Putnam p·q. It is exact on the entire exterior domain because the actual false events really are nested on either sign side.

For exact SAT when some original weights zero, weighted objective zero may ignore zero-weight constraints. The logical exact existential condition for this sign-chain variable is just A_1∨B_1, because if A_1 is true all A are true, and analogously B; if both smallest false then x cannot satisfy both sides. If preserving exact SAT in addition to weighted value with zero weights is desired, retain this logical resolvent as a zero-weight hard-test row if absent (tautology/drop and empty exact contradiction handled). This adds at most one row, so total count still ≤p+q. With every weight positive the first interval overlap is positive, so the smallest resolvent is already present (unless tautological, in which case true exact existential coverage is automatic). Exact min-plus objective alone remains correct with arbitrary nonnegative weights.

One may repeatedly test this sign-chain condition on the current normalized actual residue lists and eliminate eligible variables. Each such exact weighted step removes a raw label and does not increase row count; after normalization clause length ≤number of remaining labels (no duplicates/tautology), explicit size polynomial. Keep actual parent IDs/weights and reverse reconstruction. Other labels' counts/chain condition may worsen, so no guarantee of continued eligibility or confluence. This can be composed with the exact component and bounded resolution algorithms; if ordinary nonexact BVE is used, only backward nonincrease is claimed globally.

### Growing analytic high-count positive beyond bounded p*q test

For p,q arbitrary set exterior labels u_1,...,u_{p+1},v_1,...,v_{q+1} all distinct and define A_i=(u_1∨...∨u_{i+1}), B_j=(v_1∨...∨v_{j+1}), with unit weights, x private. These sign-side scopes are chains, both with arbitrarily many true variable occurrences. Every prefix failure length is actually realizable by choosing the first true u/v at the appropriate position, or none true. The local optimal x mode changes according to min of the two prefix counts. The monotone transport projection yields at most min(p,q) diagonal resolvents, rather than pq distinct cross possibilities; exact cost for ANY exterior assignment, no fixed successful mode needed. This is a value-function example, not merely choosing all exterior labels true: those labels may be shared with arbitrary outer constraints, and exact function holds for all choices.

If proper3 origin desired, each wider row on x and exterior labels is realizable by an actual private mixed-pair tree module: a clause of arity L≥3 has L exterior literal slots on a path of L−2 actual proper3 rows (endpoints have two exterior positions each, interior rows one; private path variables opposite polarity at endpoints of edges). Put each literal of the wide row into one slot, all original labels distinct within that row. Exact private-component contraction recovers that wide clause with unit weight: if no exterior true, exactly one original row fails, otherwise satisfy every row. Thus the chain residual can arise from actual proper3 through the prior audited exact projection, with x genuinely high occurrence on those modules. No claim of linearity/highgirth for arbitrary overlapping nested exterior supports. No source stock run.

## 5. Sharp generalized nonincrease limitation: pq exact ordinary projected clauses can be unavoidable

Unlike the sign-chain class, arbitrary repeated occurrences can require quadratic output rows even for eliminating ONE variable. This is a strict representational boundary, independent of the algorithm used.

For any positive integers p,q take actual proper3 source:
    (x∨a_i∨u_i), 1≤i≤p,
    (¬x∨b_j∨v_j), 1≤j≤q,
where all 2(p+q) exterior raw labels distinct/private to their respective residual pair, x the sole shared variable. Every two original rows share only x, so raw source linear. All original row weights unit. There are p+q actual rows and x has genuine p positive and q negative occurrences. Eliminating x exactly gives the exterior Boolean relation
    (all A_i true) OR (all B_j true),
where A_i=(a_i∨u_i), B_j=(b_j∨v_j).
Equivalently all pq cross resolvents A_i∨B_j. We prove the pq row count is NECESSARY for ANY CNF formula over ONLY these exterior labels equivalent to this relation, even allowing arbitrary signed clauses and weights if exact additive defect is required. No auxiliary labels are allowed in this claim; keeping x or adding an equivalent selector trivially avoids the lower bound.

For each pair (i,j), let y^{ij} be the actual exterior word with exactly the four bits a_i,u_i,b_j,v_j zero and every other exterior bit one. Both selected residuals false, all others true, so relation false. Flipping ANY one of these four zero bits to one makes the projected relation true: one selected residual becomes true and hence all residuals on its side true. These are maximal false words under coordinate order.

Any equivalent CNF must have some clause C false at y^{ij}. That clause must be true at all four satisfying one-bit flips from y^{ij}. A clause false at y has every literal false; changing only a zero bit z to1 can make C true only if it contains the POSITIVE literal z (negative z would already have been true at y). Therefore C must contain all four distinct positive literals a_i,u_i,b_j,v_j. The same clause cannot be false at any other selected maximal false word y^{i'j'}: if i or j differs, at least one of its four required positive bits is one there. Thus distinct (i,j) demand distinct non-tautological output clauses. At least pq clauses required. This proof uses actual raw truth, not a restriction to conventional resolvents or monotone output clauses.

For an exact additive nonnegative-weight ordinary OR projection representing the true weighted min original failure over x for every exterior word, the zero set is exactly the above relation (unit original). Any fixed additive constant must be zero because some exterior words allow original cost0. At each y^{ij} true min failure=1, so some POSITIVE-weight output clause is false there; every positive-weight output clause must be true on all satisfying exterior words. The same four-bit argument applies, forcing at least pq positive-weight projected clauses. Thus even arbitrary signed weighted ordinary OR representation (without auxiliaries) cannot generally avoid quadratic rows while preserving exact conditional defect. More strongly, an exact SAT projection itself already needs this many distinct rows.

This is a representational lower bound, not difficulty of solving this easy original source. Its literal chains are not nested: residual pairs are independent/disjoint. It explains why the mechanically checked chain or nonnegative grid certificate in §§2–4 is a substantive structural hypothesis rather than a generic row-count claim. Other representations (selector x, nonadditive value function, implicit constraints, exact/near solvers with different interfaces) are not excluded.

## 6. Scope and usefulness

* Actual row components with true private labels and few structurally violating mixed internal variables have exact subset minimum weight values via polynomial orientation plus 2^k bits, regardless of total private count or exterior rank.
* Literal-inclusion chain exterior scopes imply exact nonnegative incremental ordinary-clause projection, at most as many rows and no weight increase per row, with real optimizing private assignments per realized prefix.
* Bounded chain-width grid allows exact local value tables without enumerating exterior raw words; nonnegative finite differences certify ordinary union-clause projection. Unit weights give total positive integer coefficient mass ≤actual input row count. Failure to certify does not imply infeasibility.
* One high mixed variable, arbitrarily large p,q, sign-side chains imply exact interval-overlap transport resolution with at most p+q−1 weighted rows, true min cost and exact raw backfill. This extends bounded degree elimination mechanically under actual structural scope nesting.
* Ordinary exact projection of arbitrary high mixed occurrences may genuinely require pq clauses over the exterior labels alone, even in proper linear source. No universal size nonincrease, no general low-rank/low-width or NP containment claim.
