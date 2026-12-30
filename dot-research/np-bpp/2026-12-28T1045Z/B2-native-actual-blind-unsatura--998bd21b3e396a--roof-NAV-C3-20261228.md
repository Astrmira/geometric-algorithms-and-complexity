# Blind unsaturated cyclic odd prime-power deck extraction via Frobenius root count

2026-12-28 NAV. Strengthens previous actual prime-Sylow blind deck theorem: no v_p(N)=1 or saturated Sylow restriction. ANY favorable cyclic subgroup of odd prime-power order can be found up to conjugacy with polynomial-probability group sampling, using a classical Frobenius counting theorem. Actual physical quotient and row-coherence checks remain necessary. No claim arbitrary noncyclic Sylow acquisition, generic favorable deck existence, or NP inclusion.

## 1. Actual group edge freeness and p-adic bound

Actual connected proper cubic incidence graph with N material vertices and N row vertices, each shore distinctly colored; G full shore-preserving automorphism group. For any odd prime p>=3, no nonidentity order-p element can fix an actual incidence EDGE: shores preserved, hence fixes both endpoints. At each fixed endpoint one of three neighbors already fixed; other <=2 cannot form a p-cycle. Propagate along connected graph from fixed edge; every vertex fixed, contradiction. (For p=3 a vertex alone could be fixed while rotating three neighbors, so use edges, not vertices.) By Cauchy, any p-subgroup acts freely on actual incidence edges because nontrivial edge stabilizer would contain order-p element. Thus Sylow p order p^{v_p(|G|)} divides actual edge count 3N. This p-valuation bound on group size, not an assumption group itself small.

Previous prime-deck theorem supplies polynomial construction of exact |G| and exact uniform sample via bounded-valence colored graph isomorphism, point-stabilizer orbit/coset representatives (or standard BSGS). Reuse capped fair-bit rejection for strictly bounded polynomial runtime and additive sampling failure control. No need enumerate G.

Consider hidden favorable CYCLIC H<=G, order p^a (a>=1), acts freely on row/material vertices and its orbit partition is verified proper uniform p^a cover satisfying actual rowwise coherent-orbit criterion (or other independently proved exact odd-majority criterion). Then p^a divides N, let

    b = v_p(|G|)-a >=0.

Unlike previous saturated result b need not zero, and no reliance that all same-order subgroups conjugate. This is measured existence premise.

## 2. Exact group counting, Frobenius primary reference

Classical Frobenius theorem: if m divides finite group size, the count of elements with order dividing m is divisible by m. Source checked: G. Frobenius, Verallgemeinerung des Sylow'schen Satzes, Sitzungsberichte der Königl. Preuss. Akad. der Wissenschaften zu Berlin (1895), 981–993, §2 II; English translation R. Andreev arXiv:1608.08813, page 4 PDF (§2 II at lines156–157 in retrieved rendering), https://arxiv.org/pdf/1608.08813; related original archive DOI https://doi.org/10.3931/e-rara-18880. The checked theorem is DIVISIBILITY, not the separate stronger Frobenius conjecture about subgroup when count equals m; no latter result needed. As identity always included, count >=m. For finite group Q, m=|Q|_{p'} (largest divisor coprime p) yields fraction of p'-order elements >=1/p^{v_p(|Q|)}. This is the sole non-elementary group counting theorem imported here.

Let C=C_G(H), J=N_G(H) centralizer/normalizer, H central in C. Quotient C/H finite with p-valuation <=b. By Frobenius above, at least 1/p^b of its cosets have p'-order. For such coset cH of order d coprime p, any representative z=c h (h in H) has

    z^d = c^d h^d in H

since c commutes all H. As h varies, raising to d bijective on cyclic p-group H, so z^d runs through all H exactly once. Exactly phi(p^a)=p^a-p^{a-1} choices make z^d generate H. In that case order of z maps to quotient order d and z^d has order p^a; in fact ord(z)=d p^a (ord(z) multiple d, ord(z^d)=ord(z)/d), and unique p-primary subgroup of <z> exactly H. Thus at least fraction

    (1-1/p)/p^b

of C elements have p-primary cyclic subgroup exactly H. No assumption C/H all p'-order (prior saturation was b0 special case).

Count over conjugates of H: |G|/|J| conjugates, and corresponding good element sets disjoint because a single cyclic generated group has unique p-primary subgroup. Normalizer quotient J/C injects into Aut(H), order dividing p^{a-1}(p-1). Since C contains H order p^a and v_p(|G|)=a+b, p-part of [J:C] at most p^b; p'-part divides p-1 exactly. Hence [J:C] <= p^b(p-1). Uniform g from G has probability at least

    (|G|/|J|) |C| (1-1/p)/p^b / |G|
      = (1-1/p)/(p^b [J:C])
      >= 1/p^{2b+1}

that its p-primary subgroup is specifically a conjugate of favorable H. This counts only good conjugates, no claim every extracted p^a subgroup favorable when b>0.

Crucial polynomial bound from actual graph:
    p^b = p^{v_p|G|}/p^a <=3N/p^a,
    p^{2b+1} <= 9 p N²/p^{2a} <= 9 N²/p <=3 N²  (odd p>=3).

Thus even arbitrarily unsaturated p-adic deck has polynomial extraction probability on connected degree3 shore-colored incidence graph. With b=0 reduces to >=1/p previous Sylow result; b=1 could alternatively use elementary previous exact p'-coset fraction bound, but Frobenius covers all.

## 3. Mechanical actual extraction and verifier

Enumerate all odd prime powers p^a>=3 dividing actual material count N (trial division polynomial in explicit inventory size N, total exponent count <=log2 N). Skip if actual exact |G| lacks that power. Compute b above. For each candidate use M=ceil(p^{2b+1} ln(2s/delta)) exact uniform group samples (s count candidates >=1), strict capped rejection as prior. Each g's order q computed via lcm permutation cycle lengths. If q divisible p^a, take sigma=g^{q/p^a}, cyclic generated order exactly p^a (even if q has larger prime exponent). Good sampled g from above has extracted subgroup precisely conjugate H. All extracted permutations genuine automorphisms from sampler; nonetheless verify.

Actual orbit checks on row and material shores: every orbit size p^a, quotient proper/distinct row triples and cubic (verify), each actual quotient incidence lifts to perfect matching of row/material groups, full physical incidence inventory accounted. Compute actual real kernel normal equality within material orbits; verify each quotient row touches coherent group, or another previously proved exact no-positive-triple certificate. Odd width gives actual exact YES descent by majority; repeated quotient candidate legal with EXACT normalized D; raw fixedgap-NO descends SAME epsilon. If verifier fails, reject candidate and keep sampling. On a conjugate of favorable H all conditions hold: conjugating actual graph automorphism maps orbits and cover incidence identity, full real kernel invariant under coordinate permutation so coherence preserved. Detection failure probability <=delta (union bounded across planned candidates and capped sampling), runtime polynomial because M bound above. All accepted reductions correct, randomness only affects finding. No guarantee any favorable subgroup exists on general input. Cannot previously discard a prime merely because another same-order subgroup failed; unsaturated case explicitly keeps sampling.

## 4. Subgroup inheritance, odd cyclic deck beyond prime-power

If actual favorable uniform cyclic deck P of any odd order m>1 acts freely on row/material vertices, and proper quotient with every row touching a coherent P-material orbit, then any nontrivial subgroup H<=P (in particular a prime-power component) acts freely and yields proper uniform H-cover with same rowwise coherence. Details: choose any representative actual row of each P-orbit; its three material neighbors in DISTINCT P-material orbits by proper quotient. Under group action, for each incidence the equivariant map between two free transitive P-sets is bijection. Taking H-orbits preserves these three distinct parent material groups, and induced equivariant quotient incidence gives bijection between full sets of H-orbits in row/material parent; within a fixed H-orbit row the actual matching to its corresponding H-orbit material remains perfect. Thus row scopes proper. Two different H-row orbits in same P-row orbit have different material H-orbits for each slot by the induced bijection, hence distinct row triples; different P-row orbits already distinct triples of parent labels. Cubic degree follows actual bijections, connected quotient. Any actual material H-orbit inside coherent P-orbit has equal real normal readouts; each H-row orbit maps to P-row touching such parent, so actual rowwise coherence holds. Full odd majority criterion applies. Therefore any favorable odd cyclic deck implies at least one favorable cyclic odd prime-power quotient; algorithm detects one with high probability.

After such a chosen subgroup inside P, residual P/H acts on finer quotient and its orbit coherence follows by repeated lift of quotient real kernel into original kernel, so an exact compatible chain exists. But blind algorithm may accept another favorable subgroup not contained in desired P; no claim it recovers the entire original cyclic deck or that every greedy chain reaches given size. Every actual accepted reduction retains exact promise and normalized gap; no generic chain.

This unsaturated extraction applies to verified favorable cyclic3 relative-column Rado cover even when source N divisible3 (no need p valuation saturation) and to larger cyclic prime-power decks; it remains measured acquisition, not arbitrary automorphism quotient safety. Odd-three exact-excess-two NO-quotient/YES-cover boundary fails coherence, so correctly not accepted. No new raw generation or general NP/BPP claim.
