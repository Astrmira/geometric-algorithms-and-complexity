# Coaxial cost Ω(m²/log m) through tangency

Here is the logarithmic-window strengthening of [the coaxial theorem](README.md). This addendum covers 0<a≤1.1 under the original assumptions, and all larger a if the taper bound is tightened to 1/(100a). In particular it covers arbitrary common radii r_t=r and R_t=R, uniformly across all aspect ratios. First treat 0.9≤a≤1.1. Suppose b=o(m²/log m). In the axial-pair proof take minimum spacing h=⌈C log m⌉ instead of ⌈√m⌉. The union bound O(m²q^(−h)) still vanishes and O(h(1+b/m))=o(m). Thus every shell selection and re-anchoring argument up through the common linear denominator is unchanged.

## Finding coloured positions in logarithmic bands

Use the high-density path event and later interval in the coaxial proof, with η=1/25. Its unconditional contribution to the mean fraction of coloured positions is >0.00029 for large m. Partition the interval into successive bands of h positions, keeping a margin of h on each side. The following eligibility conditions fail on less than 0.0001 of the positions in expectation on this event (probability not renormalized). We detail the estimates because colour is not an independent mark.

1. Demand populated children and grandchildren at v and its parent, as in [the dense logarithmic proof](../c2-signed/LOG.md), using the path density bound η/8. The expected number of failures on that event is O_q(1), by the two-step density martingale. Demand also the two interior sibling tests at these places. The expected fraction of populated-step sibling failures is at most 16/q<0.000016.
2. For each band [a₀,a₀+h) use u=a₀−h+1 and D_v=log(U_v/U_u). Require D_v≥h/2 and M_v≤D_v/2 at populated positions, with the severity M_v using the child minima over all available representative choices as in the dense logarithmic proof. This is the [forward trial test](../c2-rotating/LOG.md), with the threshold for a bad fraction reduced from 1/5 to 0.00002. Explicitly the child-sum bound gives the D inequality simultaneously with probability 1−o(1) on paths where the products are positive. For each of O(1+b) integer guesses for floor(log U_u), test one parity at a time in decreasing height, using

       M_v > (log U_v−guess−1)/2,    log U_v−guess ≥ h/2.

   The two-step success probability at a trial is at least 1/(2q), by choosing a child realizing the larger loss, then an interior grandchild bracketed by every choice of representatives. Every successful trial on the correct guess consumes at least a fifth of the remaining D_v for large m. Since D_v starts at O(b), there are O(log m) such successes. The probability of at least ⌊0.000009 h⌋ trials but only O(log m) successes is at most exp(O(log m))(1−(1−1/e)/(2q))^⌊0.000009 h⌋ by iterated conditional expectation with padding by successes. Choose C large, then union bound over bands, guesses, parities. Thus the advertised fraction suffices; the estimate is before conditioning on availability or colour. As in the dense proof skip zero products when starting trials; a descent to zero counts as infinite drop, and on the high-density event the visited products are positive.
3. At possible starts v also demand M_v=o(m) and log(U_{v+Lh+1}/U_v)=o(m), for fixed large L. Both lose o(1) fraction: clip log U below all positive values. The first estimate follows by the same two-step success probability on populated visits and summing expected drops over all positions. The second follows by summing log ranges with overlap ≤Lh+1, costing O((b+1)Lh)=o(m²). Use slowly vanishing tolerances and trim the final O(Lh) positions.

Consequently a fixed positive mass of paths has a fixed positive fraction of coloured eligible **positions**, hence a fixed positive fraction of occupied bands. Pick one such position per occupied band. Keep one residue class of band indices modulo three with the largest count; this retains Ω(m/h) positions, gaps at least 2h. In groups of L successive original bands, choose three retained positions f<j<l whenever possible. For sufficiently large fixed L, Ω(m/h) groups allow such a choice. This is done separately per path and t before drawing representatives, exactly as in the main proof.

## Comparison and charging

The sampling, position recording and polynomial grouping costs give T of conditional density exp(−O((m/h)log h)−O(log m))=exp(−o(m)) inside the original selected J₀. Use the actual proxy spans at t₀ as in the dense logarithmic proof. At v=j,l, for the previous selected w=f,j respectively, w+1≤u in the band test. Hence

    g_v/W_w ≥ exp(h/4)/64,     W_v/g_v ≤ exp(o(m)).

These follow from g_v≥U_v exp(−M_v)/8≥√(U_v U_u)/8, W_w≤8U_u, and the total window log range from step 3. The same step at f guarantees a sampled intervening child of horizontal width ≥L_f exp(−o(m)). The metric based on A−a(P)B is common on the window, not prefix dependent. Therefore magnitude and transformed arc exclusions at j,l still cost at most exp(2κm+o(m)) prefixes per site including all coefficient bins, negligible at free depth ≥δm, κ=δ/100.

The only remaining exclusions are the perpendicular extremes at l for each j-prefix and each coefficient bin. For every prescribed prefix at l−h these forbid at most poly(m) of the q^h continuations. The bins, metric and extreme choices are fixed from the whole group before drawing the leaf. As in the dense logarithmic proof, draw uniformly inside J₀ before conditioning on T: any fixed set of r exclusion events costs ≤exp(−c h r), since the tested intervals are disjoint and C may be sufficiently large. A union bound over exp(O(m/h)) subsets shows that losing even half the chosen windows costs exp(−Ω(m)), negligible compared with the density of T. Thus some window retains the metric contradiction.

## Ratios away from one

When 0<a<0.9, a different direct argument avoids the axial estimate. Keep the narrow good sector, and consider any matched row at the tested depths. Its angular cosine to some hit and some flanking miss both lie in [1−2exp(−2m),1], so

    (ρ−r_t)²+(z−z_t)² = a²r_t² + O(exp(−2m)r_tρ).

For a<0.9 all hit rows have 0.1r_t≤ρ≤1.9r_t and the common anchor makes the r_t comparable, as before. Thus one outer colour suffices.

For a>1.1 assume now |r_t−r_u|≤|z_t−z_u|/(100a). This ensures the r_t are again within a factor 2 by the common anchor. Call a matched row axial when ρ≤a r_t/2. Then

    d_t² = a²r_t² − (ρ−r_t)² ≥ 0.17 a²r_t²,

since |ρ−r_t|/(a r_t)≤max(1/a,1/2). In particular ρ≤2d_t, r_tρ≤3d_t². In the common-threshold proof the difference bound is now

    |F(r_t)−F(r_u)| ≤ (2ρ+(a²−1)(r_t+r_u)) |z_t−z_u|/(100a)
                    ≤ 4a r_t |z_t−z_u|/100 ≤ 0.1 d_t |z_t−z_u|.

The central segment, two narrow clusters and collapse therefore work with the same bounds: the anchor and strengthened taper give
`r_u/r_t≤101/99`, and `r_tho≤ d_t^2/(0.34a)`. Thus the sum of two
slacks is at most 24 exp(−2m)d_t². Only the shell a r_t/2<ρ≤(1+a)r_t remains, so use the single scale a r in the common-denominator proof. If a>1.1 without this strengthened taper the original Ω(m^{3/2}) conclusion still holds.
