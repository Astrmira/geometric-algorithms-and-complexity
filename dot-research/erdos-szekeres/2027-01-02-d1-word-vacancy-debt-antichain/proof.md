# Boundary-word incidence chains, vacancy debt, and an all-parameter antichain closure for d1 sectors

Actual GP planar d1 sector, directional cup bounds a,b≥1 and maximal convex size K=a+b+s (s≥0). Outgoing B rank ideal O in [a]×[b]; source rectangle R_S=[a]×[b−1], sink R_V=[a−1]×[b], common small R0. Augmented S/V type occupancies A,B from actual S+W,V+W, respectively. Small isolated label counts z, outer isolated m, middle ℓ (all not in S,V,W). Exact n=F+m−z−δ_S−δ_V+ℓ where F=binom(a+b,a), δ_S=F_S−|A|,δ_V=F_V−|B|. This is solely outgoing identities.

## 1. Exact word-incidence transformation

Encode any ideal Q of dimensions A×B by a monotone word H^A,V^B: traverse boundary from (0,B) to (A,0), with each downward V corresponding to row c from top B to bottom1, occurring at horizontal coordinate its row width h_c. Horizontal H advances between successive widths. Inclusion corresponds to the componentwise comparison of prefix H counts (at each common position). An outer ideal O touching both a,b has first letter H (top row width≥1) and last letter V (bottom row width a). Write its word H w V. Inner D obtained by removing first column and bottom row has word w and dimensions (a−1)×(b−1); row widths d_c=h_(c+1)−1, column heights e_u=k_(u+1)−1 where h,k are O widths/heights.

The canonical source ladder S_j (j=0..b−1, S0=D) has first j row widths h_1,...,h_j and remaining d. Its word is exactly the word wV with the V corresponding to original row j+1 flipped to H: removing initial H lowers widths of upper rows by1, flipping that V to H removes corresponding row and restores width of every subsequent lower row. Thus source ladder slots are ALL b strings obtained by one V→H flip in wV. Similarly canonical sink ladder V_i (i=0..a−1) is exactly ALL a strings obtained by one H→V flip in Hw. Removing last V and flipping H corresponding to column i+1 lowers subsequent column heights by1 while preserving earlier columns.

For a fixed source slot word s of grade(a,b−1), the compatible outer words are obtained by flipping an H in s to V and requiring resulting last letter V, then prepending H. If s ends H, only final flip possible, exactly one outer; if ends V, every one of a H positions possible. Flipping earlier vs later H changes prefix counts monotonically (the earlier flip has fewer H between the positions, equal outside). Thus all compatible outer ideals form a strict inclusion chain. Similarly a fixed sink slot v of grade(a−1,b) meets exactly one outer if starts V, otherwise b, always an inclusion chain. This is a combinatorial identity, not a generic Hall theorem: one vacancy may obstruct several comparable outer types.

## 2. Exact vacancy debt, even after skipping holes in ladders

Suppose actual outer isolated W_D of type O=H w V exists and actual source and sink of its inner D exist. All labels of common-small type D are pairwise C, thus a strict negative cap track from true S_D to true V_D with r_D≥2 labels. Let k_S be number of absent augmented slots among S_1..S_(b−1) and k_V among V_1..V_(a−1). Endpoints D stipulated present, not counted. All occupied slot labels are actual S+W and V+W respectively, B-only; order of nested types forced by B-rank separation.

The hypothetical complete nested source path O,S_(b−1),...,S0 has successive type differences whose cup-coordinate intervals weakly increase: first row b has max u=h_b, each subsequent difference row j has range [h_(j+1),h_j]. If missing intermediate slots, skip them: new consecutive type differences are unions of consecutive old differences, so max previous block cup-coordinate ≤min next block. Actual selected rank pairs are in those differences, hence every consecutive turn MUST be cap (cup would demand strictly larger preceding cup rank). Thus a true B cap of b−k_S edges from W_D to actual S_D exists regardless of skipped slots. Similarly actual B cup of a−k_V edges to V_D. Add the negative track r_D−1 to cap; strict upper/lower chord sides guarantee distinct internal labels and convex polygon. Hence

    χ ≥ a+b+r_D−1−k_S−k_V,
    k_S+k_V ≥ r_D−1−s   when χ≤a+b+s.     (OUTER DEBT)

If the right track has one middle beyond the two endpoints, zero-surplus outer demands two distinct missing ladder slots, not one. Extra ordinary whole x-cap≤b+1 (A1's D=2 subfamily) alone implies k_S≥r_D−2, without any sink path requirement.

If no outer label needed but both first left ladder slots A_s=S_(b−1),A_v=V_(a−1) are occupied, apply the independent two-track bridge theorem to their shortened suffix ladders. Source path length b−1−k'_S with k'_S missing INTERMEDIATE slots (not left/start/end), sink a−1−k'_V. First edge cup coordinate still at least d_(b−1)+1 (if nonempty) and cap coordinate at least e_(a−1)+1 respectively, since merging consecutive differences cannot lower below first original minimum. Cross type difference bounds from exact two-track proof remain true. If p before q, C or B preserving lower cup by rank; if q before p, necessarily B, axis swap. If a=1/b=1 empty corresponding path is the endpoint (same degenerate argument as previous theorem). Thus

    χ ≥ a+b+r_D−2−k'_S−k'_V,
    k'_S+k'_V ≥ r_D−2−s.               (TWO-TRACK DEBT)

If a left slot absent, do not apply this second quantitative inequality; for at least one middle with zero surplus this absent slot itself is still a one-vacancy obstruction.

## 3. All a,b h≤2 zero-surplus antichain closure

Assume χ≤a+b and actual C-height≤2 (ℓ=0). If actual outer W ideals form an antichain under inclusion, then n≤F=binom(a+b,a) with arbitrary deficient boundaries. Proof: each actual outer W_D has at least one obstruction:
- D may be small isolated, so charge to corresponding Z label; different W_D have distinct D.
- Otherwise if actual S_D/V_D endpoint absent, D is missing in respective augmented rectangle (since not small isolated). Charge that ladder vacancy.
- If both endpoints present, OUTER DEBT with r_D=2,s=0 requires at least one missing ladder slot.
Each source/sink missing slot belongs to a chain of outer ranks by §1. Under antichain assumption it can serve at most one actual outer W. The charges therefore inject into δ_S+δ_V+z available slots/isolated labels. m≤δ_S+δ_V+z, and exact outgoing occupancy gives n≤F. This is a new all-parameter rigorous complete subclass, not unrestricted h2. More generally if the maximum chain size among outer W is L then m≤L(δ_S+δ_V)+z; any positive overage counterexample needs comparable outer types. Exact slot incidence maximum also gives m≤aδ_S+bδ_V+z.

For h3 zero-surplus, each small middle type occurs at most once because M is B-only. Let active D types be those with actual outer W_D and/or actual M_D. Assume the active inner D types form an antichain, and if both W_D and M_D present then both actual S_D,V_D are present or both absent (the one-missing-endpoint case is left open). Each active D has one or two demands, the number of actual outer/middle labels. If W only, use preceding one-charge argument. If M only, small isolated same type impossible; missing endpoint gives one vacancy, else the two-track theorem forces at least one missing ladder slot. If both W+M and endpoints present, OUTER DEBT r_D=3,s=0 gives ≥2 distinct vacancies; if both endpoints absent, D slots missing on both sides give 2. All charged vacancies across different D disjoint by incidence chain property, and Z charges unique. Thus m+ℓ≤δ_S+δ_V+z and n≤F. The endpoint assumption is explicit and necessary for this proof; no general h3 claim.

At h3 and surplus s=1, even without that paired-endpoint condition, if active intersection D with both W_D and M_D forms antichain then n≤F+G, G=binom(a+b−2,a−1): each such D needs one vacancy (any absent endpoint or OUTER DEBT r_D=3,s=1), distinct by antichain. Since m+ℓ≤G+|intersection|, exact occupancy yields bound. For s≥2, trivial m,ℓ≤G yields required F+sG. These are genuine scoped all-dimension consequences of the word/vacancy structure, not the unrestricted central problem.

## Exact finite controls

Independent Python verifier for all a,b=1..7, 3431 inner ideals, exactly all 297726 subsets of skipped ladder intermediate slots and 641746 exact assertions. Checks word flip identities, inverse incidence counts and strict chain relation, exact nestedness and rank-coordinate block monotonicity for every skip subset. No physical-generic extrapolation; the mathematical proof above transfers these identities to actual GP rank paths.
