# Finite Boolean readout refinement: safe chain conditioning, strong-modulator monotonicity, and free-readout obstructions

Independent abstract mathematics, extending the exact hard-2SAT gauge-submodular correction and logical strong-modulator theorems. We distinguish two very different operations: conditioning on a local Boolean readout, versus retaining it as an additional free-but-determined coordinate. A verified local chain permits arbitrary readout conditioning with preservation of gauge-submodularity and strong modulators. A genuine new deterministic free readout, on the other hand, cannot be appended to a 2CNF chart while preserving bijunctivity at all, and cannot improve coordinate-gauge lattice convexity. Strict smallest counterexamples delimit the conditions. No universal chart refinement or complexity guarantee is claimed.

## 1. Background, actual coordinates, and readout operations

Let D⊂{0,1}^n be a nonempty actual hard 2CNF feasible domain, with rational unary/pair objective Φ on its feasible words. As in the earlier global gauge theorem, substitute forced bits and quotient all exact signed aliases (equality/anti-equality), aggregating objective tables after the substitution. Every remaining representative bit freely takes both values; every distinct actual pair menu has exactly three or four admitted patterns. Actual unary/pair menus are available by hard 2SAT pin queries. The previous exact gauge criterion recognizes when coordinate bit complements transform the extended feasible objective into a submodular function on the Boolean lattice, and then minimizes it by exact mincut.

We use the earlier exact 2CNF partial-assignment compatibility fact: a prescribed subset of literals extends to a true satisfying word iff all its unary and pair prescriptions are actual admitted projections. It follows from majority closure by inductively taking three witnesses missing different prescribed coordinates. In particular the projection to any subset of actual variables is itself the intersection of its actual unary/pair menu cylinders, hence is a 2CNF domain. Also, under any consistent coordinate pins, actual pair menus on still-free representatives remain exactly unchanged (three-witness majority); no new aliases appear among survivors.

A strong logical modulator S is an actual set of coordinate variables whose every feasible complete pin assignment induces a gauge-submodular conditional correction. It can be checked by the preceding exact both-sign frustration cover theorem. When such a set is available, enumerating its feasible assignments and solving each by mincut gives the global correction optimum.

Here a local Boolean readout h(x_B) is any function of a verified actual coordinate subset B, defined on its true feasible projection D_B. An affine Boolean readout is for example XOR of selected bits plus a constant; our positive chain-conditioning theorem permits arbitrary Boolean values on that local projection.

Distinguish:

* **Conditioning:** replace D by one fiber D_b={x∈D:h(x_B)=b}, restricting the same objective. This may partition the original optimization into the two fibers.
* **Free retained coordinate:** append an additional bit r, with feasible graph Γ_h={(x,r):x∈D, r=h(x_B)}, retaining all the ORIGINAL coordinates. The objective on this exact graph remains Φ(x), or an exactly equivalent rewritten form. This is not the same operation as conditioning.

If a readout is given on original, nonquotiented variables, substitute their actual forced/alias expressions first. In the quotient, the local set B consists of distinct free representatives. Constant readouts and empty fibers are handled directly. Our theorems do not concern replacing/dropping original coordinates through an arbitrary non-coordinate chart.

## 2. Mechanically verified local chain

Call B a local chain if its ACTUAL feasible projection D_B becomes a totally ordered set under componentwise order after some local coordinate sign gauge. This is mechanically recognizable from the actual pair menus.

For distinct free nonaliased representatives, each pair menu in a local chain must have exactly three states: a full four-state projection is not a chain, and two-state same/anti aliases have already been removed. Conversely suppose every pair inside B has a three-state actual menu, missing (a,b), and their local parity equations

    s_u XOR s_v = 1 XOR a XOR b

are consistent. After choosing such a sign gauge each pair is an implication chain (its missing state becomes incomparable). The implied order on B is total: there is an implication orientation for each distinct pair, and a directed cycle would force equality between distinct free representatives, contradicting the exact alias quotient. By the exact local projection/partial compatibility lemma, its domain is precisely all words satisfying these pair relations. Write its ordered coordinates in this local gauge as

    y_1 ≤ y_2 ≤ ... ≤ y_r,  r=|B|.

The actual projection is EXACTLY the r+1 threshold words

    T_k = (0,...,0,1,...,1), with k initial zeroes, k=0,...,r.

Every threshold word respects every actual pair menu and extends to D by the partial compatibility theorem. Conversely every actual projection respects the implications. The r=0 or1 cases are immediate. This proves a complete polynomial test for this local-chain property, using only actual pair menus and parity equations (the chain may be recognized locally even if the entire original hard/objective domain is not gaugeable).

## 3. Any chain-readout fiber stays 2CNF and preserves existing gauges

Let B be such a verified local chain. Evaluate h at its r+1 actual threshold words (undo the local gauge when evaluating the raw readout). For an affine Boolean readout, this is ordinary finite XOR evaluation; no search over assignments is needed. To condition on value b, forbid precisely the threshold states where h≠b. Each forbidden threshold can be encoded by one 2CNF clause, in the local chain gauge:

* forbid T_0 (all ones) by ¬y_1;
* forbid T_r (all zeroes) by y_r;
* for 1≤k≤r−1, forbid T_k by y_k ∨ ¬y_{k+1}.

The last clause is false exactly when the chain has y_k=0,y_{k+1}=1, which is exactly that threshold. Existing chain relations are logical consequences of the original hard formula. Undo the local gauge on all added literals. The resulting actual hard 2CNF has domain exactly D_b. If no threshold is allowed, the fiber is genuinely empty. There is no enumeration of outside coordinates and no approximate readout encoding.

Now suppose some (possibly different) GLOBAL gauge makes the original extended objective submodular. We claim that SAME global gauge makes each nonempty D_b fiber submodular. The original gauged domain is a sublattice. Every pair menu in B had three states, and in ANY gauge making the domain a sublattice each such pair menu must be a chain (projection of a lattice is a lattice; a three-state menu is closed iff missing an incomparable state). Therefore the B-tuples in this global gauge are totally ordered, irrespective of which local chain gauge/order was originally used to encode the readout. One can directly see this: two B-tuples incomparable would supply opposite offdiagonal patterns on some pair, impossible in a three-state two-bit lattice.

Take any two words of the gauged fiber. Their meet and join belong to the original gauged domain. Restricted to B, meet takes the smaller of the two comparable B-tuples and join the larger. Upon undoing the gauge, their raw B projections are therefore each exactly one of the two original readout tuples. Both have h=b. Thus meet and join stay in the SAME readout fiber. The original objective submodular inequality holds for these four actual feasible words, and restricting it to this sublattice retains submodularity. Extending by +∞ outside the fiber is valid.

This is not a requirement that the readout function itself be monotone along the chain. Any subset of threshold values is permitted, including alternating parity. Crucially the readout value is FIXED (conditioning); it is not retained as a new free coordinate.

Special case: any actual three-state pair menu is a verified local chain after the appropriate one-bit gauge. Thus conditioning on either parity x_u XOR x_v is a safe 2CNF refinement and preserves an existing gauge-submodular correction. One parity may consist of a singleton state (ordinary pins), the other of its diagonal/antidiagonal pair (an exact signed alias). The theorem treats both without reusing a possibly incompatible local gauge.

## 4. Strong-modulator monotonicity under chain conditioning

The preceding preservation holds even if the original correction is frustrated and only has a strong logical modulator.

Let S be any verified strong coordinate modulator of the original D,Φ. Choose a local chain B as above and any nonempty readout fiber D_b. We show that the original variables in S are still a strong modulator of D_b (up to fixed/alias quotient substitution, so size cannot increase).

Take any feasible assignment L to S within D_b. It is a feasible assignment within D. By strongness, the original conditional correction D_L has some successful coordinate gauge making its actual objective submodular. This gauge may depend on L; we fix precisely that gauge for the argument, not an assumed original global gauge. Under L some original representatives are forced. For every two distinct STILL-FREE variables of B, their pair menu in D_L is exactly unchanged from its original three-state menu, by the previously proved pair-menu stability theorem. Hence, in the successful gauge of D_L, these remaining B-tuples form a chain by the same pair-projection argument as Section 3. Coordinates of B forced under L are constant and cannot destroy comparability. Thus the entire actual B projection in this branch is a chain in the used gauge. Restrict further to h=b: its meet/join each projects to one of the original two readout tuples, so they stay in the fiber. The objective inequality is inherited from D_L. Therefore the residual D_b with this assignment to S is gauge-submodular.

The new fiber is itself hard 2CNF by Section 3 and may have new forced bits or signed aliases. Map S to its new free quotient representative set T, removing fixed bits and merging repetitions. A feasible assignment to T determines exactly the associated original S literal values by the actual alias offsets and fixed values; conversely fixing these S values determines T. Thus its conditional domain is the same one just proved gaugeable. Consequently T is a strong modulator of D_b and |T|≤|S|.

**The minimum strong logical modulator size is nonincreasing under such a chain readout refinement.** A particular weak modulator whose literal pins remain jointly feasible in a chosen fiber is likewise preserved by the same branch argument; the minimum WEAK modulator size need not be monotone across fibers, because the best weak pin set of the original may be incompatible with a particular readout value. We do not claim that incompatible weak pins transfer.

The strong result can be iterated for a finite sequence of refinements, provided each new readout is on a verified local chain of the *current actual quotient*. Every branch remains hard 2CNF and the transferred strong modulator cannot grow. If optimizing over the original domain, the two fibers cover D and exact branch minima can be combined by taking the smaller. There may be many refinements or no useful chains; no bound on finding a good split or shrinking the strong size is implied.

A strict size-reduction example uses the actual signed-pair vertex-cover triangle correction: hard x_i+x_j≥1 on 0≤x_i≤1, affine objective sum x_i. Its real optimum all-half and actual integer nearest cover domain give three pair menus missing00, hence an unbalanced sign triangle and minimum strong modulator 1. Condition on parity x_1 XOR x_2 (actual three-state pair): parity 0 permits only x_1=x_2=1 and leaves x_3 free; parity 1 allows 01 or10 and forces x_3=1, leaving one anti-alias bit. Both fibers are gaugeable with strong size 0. This is an actual local affine readout split eliminating the frustration, not adding a new independent coordinate.

## 5. Exact logical obstruction to retaining a genuinely new readout

There is a stronger pure 2CNF theorem, independent of submodularity:

**For any nonempty hard 2CNF domain D, the retained deterministic graph Γ_h={(x,r):x∈D,r=h(x)} is a 2CNF domain iff h is constant on D or is logically an original bit or its complement on D.**

Sufficiency: equate r to that literal by two ordinary clauses, or fix r by one unit clause, together with original hard 2CNF.

Necessity: suppose Γ_h has a 2CNF description and h is nonconstant, so both values of r occur. Separate the clauses involving r from the old-coordinate-only clauses. After discarding tautologies, all clauses involving r are of forms r∨ℓ or ¬r∨ℓ for an original-coordinate literal ℓ; no unary r can occur if both r values appear. Let A be the collection of ℓ from r∨ℓ (requirements for r=0) and B the collection from ¬r∨ℓ (requirements for r=1). On the actual domain D all clauses not involving r automatically hold, because every x∈D has some extension in Γ_h. Thus x admits r=0 exactly when it satisfies all A, and r=1 exactly when it satisfies all B. Since the graph is deterministic, every x admits exactly one value. Both partial literal prescriptions A and B are separately consistent with D, but their union is inconsistent (otherwise both r values would be admitted by one x). By the exact partial-assignment compatibility property of hard 2CNF, there are α∈A and β∈B jointly incompatible on D. This may be a contradictory pair on one variable. There cannot be an incompatible pair within A or within B, as they are each consistent.

Consequently every h=0 word has α true; every h=1 word has β true and hence α false. Since all x belong to one group, h is the Boolean complement of the truth value of original literal α throughout D. This is exactly a raw bit or its complement. The proof includes possible hard 2CNF formula redundancies and uses actual consistency, not a syntactic assumption about the readout formula.

The same obstruction holds even if one tries to keep additional existential Boolean auxiliaries in a 2CNF representation whose exact projection onto (x,r) is Γ_h: projections of 2CNF domains are 2CNF by the partial compatibility/majority property, so this would still give the forbidden description. A genuinely new retained affine XOR is therefore not representable by such a hard 2CNF extension on the original coordinates. This does not rule out arbitrary non-2CNF extensions or replacing coordinates.

## 6. Lattice homomorphism characterization and objective obstruction

A second, geometric characterization gives the discrete-convex meaning of the same issue, and also applies to any augmented gauge chart even without an explicitly supplied 2CNF formula for it.

Suppose the augmented deterministic graph Γ_h is a sublattice under SOME coordinate sign gauge on its old coordinates and the new readout bit. Its projection onto the gauged original coordinates is also a sublattice, by projecting feasible meets and joins. Let this original gauged domain be D'. The transformed readout f:D'→{0,1} (compose h with inverse old gauge and possibly complement its output) must preserve both lattice operations: graph meet/join of (y,f(y)),(y',f(y')) belong to the graph, so necessarily

    f(y∧y')=min(f(y),f(y')),
    f(y∨y')=max(f(y),f(y')).

Conversely these identities suffice for its graph to be a sublattice.

Since the actual original D is hard 2CNF, after forced/alias quotient this successful old gauge gives precisely the upsets of its implication poset, as in the earlier global criterion. The class embedding preserves lattice operations; f is thus a homomorphism on a finite upset lattice. Every such homomorphism to {0,1} is constant or evaluation at one poset element, by the following elementary proof.

A nonconstant meet/join preserving function is monotone (use meet on any comparable pair). Its 1-preimage is a nonempty proper upward-closed family of upsets, closed under intersections. Because the lattice is finite its intersection U_0 is in the family, and membership in the family is equivalent to containing U_0. This U_0 is nonempty (otherwise f≡1). Join preservation makes U_0 join-prime: if covered by a union of two upsets, it is contained in at least one of them. A finite nonempty upset is the union of the principal upsets of its minimal elements. If more than one minimal element existed, splitting off one principal upset gives a union containing U_0 but neither sub-upset alone contains U_0, contradicting join-primality. So U_0 is exactly the principal upset generated by one element v. A feasible upset U contains U_0 iff it contains v. This is coordinate evaluation, as claimed. Constants are the remaining cases.

Upon undoing the old and possible readout gauges, the retained readout is therefore logically an original raw bit or complement (or constant) on D. No genuinely new affine Boolean readout can maintain a coordinate-gauge lattice representation by being added as a free deterministic coordinate. This gives a discrete-convex structural explanation, independent of the clause-level proof of Section 5. If the original domain was already ungaugeable, adjoining coordinates cannot repair it since its projection would need to be lattice.

For the objective, suppose the augmented extended objective has exactly the old value Φ(x) on each readout graph point (possibly rewritten with terms involving r). If it is submodular in some augmented gauge, then its projected original gauged domain is lattice and the readout embeds it as a lattice homomorphism as above. Applying its submodular inequality to the graph points for any feasible y,y' immediately gives the old objective inequality in that original gauge. Conversely if the readout is a constant/literal alias and the old objective gauge-submodular, choose its coordinate gauge to align the alias and extend the lattice embedding; the same objective value is submodular. Thus retaining a deterministic bit cannot transform an ungaugeable correction into a gaugeable one, and if gaugeable charts are preserved the retained bit is only a redundant literal/constant. This is not a statement about conditioning or chart replacement.

A related general projection fact: even an arbitrary exact *minimization* representation with extra free Boolean auxiliaries cannot rescue coordinate-gauge submodularity while keeping original coordinates, if the whole extended objective is submodular under a coordinate gauge. For each original finite x and y choose minimizing auxiliary extensions. Submodularity of their extended assignments gives meet/join extensions; the corresponding reduced values are at most those extended values. Thus partial minimization preserves the original-gauge submodular inequality (and lattice feasibility of its finite domain). This does not rule out auxiliary methods that are not globally coordinate-gauge submodular or eliminate/replace original coordinates.

## 7. Strict limitations and minimal actual incomparable parity failure

### 7.1. A chain XOR is safe when pinned, not when retained

Actual local chain D={(0,0),(0,1),(1,1)}, with h=x_1 XOR x_2, has readout values 0,1,0 in threshold order. Conditioning on h=0 yields equality states {(0,0),(1,1)}, conditioning on h=1 yields the singleton (0,1). Both are exact hard 2CNF and lattice, as Sections 3–4 prove. But its retained graph consists of (0,0,0),(0,1,1),(1,1,0), whose majority is (0,1,0), not in the graph. Thus it is not 2CNF, and by Section 6 no coordinate gauge makes it a lattice. This is the smallest possible genuinely new readout on free coordinates (a Boolean function of only one free bit is constant or a literal).

### 7.2. Arbitrary conditioning can destroy discrete convexity or bijunctivity

Take the full cube on three free bits, with zero objective, hence gauge-submodular. The arbitrary Boolean readout h=1 iff at least two bits are 1 gives a fiber h=1 which is itself valid hard 2CNF (the three vertex-cover clauses), but it has the frustrated hard triangle and no gauge. Thus the chain hypothesis cannot be replaced by the statement that the fiber is hard 2CNF.

Even affine readouts on a nonchain of size three can violate bijunctivity: condition the full three-bit cube on odd XOR. The three onehot words belong to the fiber but their majority 000 does not. This is not a hard 2CNF fiber. Pair parity is always expressible by equality/anti clauses, but on an incomparable pair can still destroy gaugeability, next.

### 7.3. Smallest pair-parity anti-merge obstruction in an actual convex correction

Use four actual signed-pair coordinates x_1,x_2,x_3,x_4 in the hard box [0,1], and the separable convex integer-knot objective

    F(x)=|x_1−x_3|+|x_3−x_4|+|x_4−x_2|
          +|x_1+x_2−1|+|x_1−x_2|.

Its real minimum is zero uniquely at all-half: the last two terms force x_1=x_2=1/2 for zero, and the path difference terms force both other coordinates equal. This is a genuine half-integral convex signed-pair proximity correction; every original Boolean word is in the nearest rounding cube and the hard domain is full. The last two Boolean costs sum to the constant 1 (equality gets first1 second0, inequality first0 second1), so their aggregate cross coefficient is zero. The original correction objective therefore has only the three ferro/same-sign pair edges of the path x_1−x_3−x_4−x_2, each with Δ=−2, no hard parity edges. It is gauge-submodular. Its integer optimum is 1, achieved by all-equal bit words.

The endpoints x_1,x_2 have FULL actual pair menu, so they are incomparable. Condition their affine parity x_1 XOR x_2. Both branches are true hard 2CNF.

* Parity 0: merge x_2=x_1=a. Apart from constant1, the objective is the all-ferro triangle |a−x_3|+|x_3−x_4|+|x_4−a|, still gaugeable, with optimum1.
* Parity 1: merge x_2=1−x_1=1−a. Apart from constant1, the objective is |a−x_3|+|x_3−x_4|+|a+x_4−1|. All three remaining bits are hard free with full pair menus. The first two pair cross coefficients are −2, the last +2. A gauge would require a,x_3 equal sign, x_3,x_4 equal sign, and a,x_4 opposite sign, contradictory. This branch is NOT coordinate-gauge-submodular despite the original being gaugeable. Its true integer optimum is 2: with opposite endpoints the path needs at least one disagreement, and one suffices. It has a positive strong modulator count (one representative pin suffices for this triangle) whereas the original has zero.

This is minimal in the number of original free quotient representatives for a single PAIR parity refinement to create gauge frustration. On at most three free representatives, conditioning parity between any two distinct ones produces an exact signed alias (or fixes them if feasible domain requires), leaving at most two free quotient bits. The earlier exact criterion shows all nonempty hard-2CNF unary/pair optimizations on at most two free representatives are gaugeable. Four representatives are therefore necessary and the displayed actual example attains the bound. For arbitrary higher-arity Boolean conditioning the previous three-coordinate counterexample already fails.

## 8. Fixed finite verification

We predeclared and ran exact finite controls using all nonempty n≤3 Boolean domains whose actual unary/pair-menu hull equals the domain (exact hard 2CNF). No random tuning or unverified hard cases.

**Retained readouts.** For every such actual domain, enumerate every Boolean function h on its feasible words, hence every possible deterministic retained readout of those words. Compare direct hard gaugeability of its augmented graph (all gauges, actual meet/join checks) to: original hard gaugeability AND h constant or literal alias. Separately compare exact unary/pair-hull 2CNF recognition of the retained graph to just the literal/constant condition. Totals:

    n=1: 3 domains, 8 readouts, 8 retained gaugeable, 8 retained 2CNF/aliases.
    n=2: 15 domains, 80 readouts, 62 retained gaugeable, 62 retained 2CNF/aliases.
    n=3: 165 domains, 3008 readouts, 976 retained gaugeable, 1040 retained 2CNF/aliases.

All 3096 comparisons in each test family agree. The n3 difference of 64 reflects aliases on original hard domains with no successful gauge, consistent with the distinction between logical and lattice preservation.

**Local chain conditioning.** Quotient forced and signed aliases; for each representative subset whose actual projection is chain after some gauge, enumerate all Boolean readouts on that chain and both nonempty value fibers. Check every fiber is exact hard 2CNF by its unary/pair hull and every actual original successful hard gauge remains a successful hard gauge on it. Across n≤3 there are 3902 chain readouts, 6230 nonempty fibers, and 12,740 original-gauge preservation checks; zero failures.

**Strong-modulator transition.** With the same finite hard-domain and cross coefficient choices {-1,0,1} on original pairs from the earlier gauge test, quotient/aggregate, then for every three-state pair and either parity, test directly that each original strong variable set remains strong on its nonempty conditional fiber. Using all feasible assignment branches and direct extended-domain gauge checks, there are 11,040 comparable-pair parity fibers and 75,552 strong-modulator transition checks, zero discrepancies.

**Explicit strict examples.** Enumerate chain XOR graph/fibers, arbitrary majority and odd XOR3 fibers, and all 16 Boolean words of the actual four-coordinate convex example. The full n4 objective has optimum1 and raw gauges [0,15]; parity0 branch still optimum1 gauges [0,15]; parity1 branch true optimum2 and zero successful raw gauges. Retained chain XOR graph is neither 2CNF nor gaugeable; both its fibers are exact 2CNF and gaugeable. The arbitrary majority fiber is not gaugeable, and odd parity three-bit fiber is not 2CNF. All checks agree.

Frozen controls:
`b4-correction-Boolean-readout-refinement-chain-control-20261228-replay.js`
`b4-correction-Boolean-readout-refinement-chain-control-20261228-result.json`
`b4-correction-free-Boolean-readout-bijunctive-control-20261228-replay.js`
`b4-correction-free-Boolean-readout-bijunctive-control-20261228-result.json`

## 9. Scope

A local chain is an exact actual projection property, not a heuristic ordering of coordinates or an arbitrary affine coordinate family. Its conditioning may shrink a strong modulator but no generic strict shrink or chain availability is proved. Arbitrary readout conditioning can introduce frustration or fail hard 2CNF, as explicit examples show. A free retained readout that is genuinely new cannot preserve bijunctivity or coordinate-gauge lattice convexity; this is not a prohibition on conditioned splits, replacing coordinates, or unrelated non-2CNF reformulations. All correction statements rely on the separately verified exact hard/soft proximity framework where relevant. No universal complexity inclusion or favorable refinement schedule is claimed.
