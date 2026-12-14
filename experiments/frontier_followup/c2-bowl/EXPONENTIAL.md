# Polynomial tails in the leaf count for logarithmic bit budgets

For every fixed C₀ there is a fixed c>0 such that [the unrestricted necessary bending condition](BENDING.md) holds with **η=exp(−cm)**, δ=η/1000, for every sufficiently large table having query precision b≤C₀m. In particular when all radii in a fibre agree, the tiny triples covering all but an exponentially small fraction in all but an exponentially small fraction of fibres have circumradius <R/(1−η). The inequality is one-sided, not an estimate of closeness to equality. The constant c is not evaluated here.

**Proof.** Otherwise take a sequence of failures with c_i→0 and m_i→∞. We may ensure c_i m_i≥log m_i by taking sufficiently large counterexamples for each fixed c_i. Write ρ=log(1/η)=o(m), ρ≥log m. The bin and box restrictions in the bending proof retain density exp(−O(ρ)) at each eligible t; B=1+8/η=exp(O(ρ)). All positive nonzero algebraic quantities for log ranges still cost O(m) bits in the height sense, since those ranges involve only the original queries, their replacement rows and directions determined by pairs of centres.

Use h=⌈√(mρ)⌉. Thus h≫ρ and h=o(m). Here are the affected bounds in [the partial proof](PATCH.md) and [the main proof](README.md):

* The conditional entropy loss is O(ρ)=o(m); the density stopping bound is unchanged. Unconditional trial and child-sum failures are exp(−Ω(h)+O(log m)) per band, negligible even after conditioning on survival. The telescoping loss across windows is o(m/h) with, for example, log-variation cutoff √(mh)=o(m), since total variation is O(m).
* Recording the path and selecting common representatives costs at most O(ρ+q(m/h)ρ) in negative log **vertical** density (the path is fixed by averaging); bin and order records cost O((m/h)log m). Together these are o(m). The minimum-to-previous ratio is ≥exp(h/4)/(64B²)→∞. The within-window ratio stays exp(o(m)).
* The number of volume flags is O(1)=o(m/h). Radius exceptions are still negligible against exp(−o(m)); simultaneous local exclusions cost exp(−Ω(m)) by the same successive conditioning, since the number of windows is Θ(m/h)→∞ and each nominated exclusion costs O(m)q^(−h).

Thus the same contradiction applies and establishes a fixed positive c. One can also use this proof at h=⌈A(ρ+log m)⌉ with sufficiently large constant A if b=o(m²/(ρ+log m)), ρ=o(m), ρ≥log m: the density loss can then be made ≤0.01m, as in the main proof, and the log-variation cutoff becomes √(bh). This gives a continuous budget tradeoff. No assertion of logarithmic-bit impossibility for arbitrary fibres follows.
