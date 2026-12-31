# Global rank-one singular convolution law needs only one singular input

The uniform rank-one theorem compact_asymptotic_young_entropy_rankone_final/proof.md can be strengthened for arbitrary varying nontrivial compact connected groups G_j. Its three conclusions continue to hold when **at least one** of the two input conditions holds, rather than both:

- Forward interior Young p,q,r>1: min{||f_j||_1/||f_j||_p, ||g_j||_1/||g_j||_q}→0 implies limsup normalized ratio≤Y.
- Reverse interior Young 0<p,q,r<1: min{||f_j||_p/||f_j||_1, ||g_j||_q/||g_j||_1}→0 implies liminf normalized ratio≥Y.
- Shannon finite-entropy EPI: min{h(f_j),h(g_j)}→−∞ implies liminf exp(2h(f_j*g_j))/[exp(2h(f_j))+exp(2h(g_j))]≥1. Moreover the quantitative rank-one deficit is O(log L/L) for L=max{−h(f),−h(g)} large.

The exact Euclidean rank-one constants remain sharp, by the previous Gaussian pullback constructions. These are uniform in varying groups: ordered rearrangement reduces everything to a single fixed probability circle.

Proof of forward statement. Normalize input Lp,Lq norms to one and rearrange both inputs on T using the established compact connected forward ordered rearrangement. Along any violating subsequence pass further so that the same side has vanishing L1 norm (if needed swap the two rearranged circle inputs and their exponents). Suppose it is f. For fixed δ>0, f's Lp tail outside the central δ interval is o(1), since symmetric monotonicity gives f(x)≤||f||_1/(2δ) there. Truncate this single input; ordinary Young controls the discarded contribution in L^r by o(1). The **one-sided** subgroup-tube theorem of nonabelian_one_sided_tube_young_final/proof.md, on the fixed circle with H={identity}, bounds convolution of the truncated f and entirely arbitrary g by C_δ ||f||_p||g||_q, where C_δ→Y as δ→0. First let j→∞ with δ fixed, then δ→0. This proves the assertion.

Proof of reverse. Normalize the p/quasi and q/quasi norms to one and consider any subsequence along which the reverse ratio is bounded. Rearranged circle output ratios are then bounded above as well. Pass to a side along which its L1 mass grows without bound; suppose it is f. By the preceding tail argument (§3 of compact_asymptotic_young_entropy_rankone_final), for any fixed 0<a<1/4, if g^q has ≥η>0 mass outside the central a interval, then g is bounded below on that interval. The central a/2 L1 mass of the rearranged f diverges because outside it f≤a^(−1/p) a.e. Hence their convolution diverges uniformly on the a/2 interval, contradicting bounded output quasi-norm. It follows that g^q has mass tending to one in every fixed central interval.

This itself forces ||g||_1→∞: concavity of t^q gives

    ∫_(|x|≤a) g(x)^q dx ≤ (2a)^(1−q) (∫_(|x|≤a)g(x)dx)^q,

so for all small fixed a, ||g||_1≥(1/2)^(1/q)(2a)^(1−1/q) eventually. Let a→0. Thus on every subsequence with bounded arranged output and one singular input, the other input is also singular in the required sense. The already-proved two-input reverse theorem now applies. Unbounded output subsequences need no argument.

Proof of Shannon statement. Ordinary entropy monotonicity gives power ratio≥1/(1+exp(−2|h(f)−h(g)|)). Thus any subsequence violating the desired asymptotic bound has bounded entropy difference. Since at least one entropy tends to −∞, both do on that subsequence; apply the previous rank-one EPI. For the explicit rate, put M=min negative entropy and L=max negative entropy. If M≤L/2, entropy difference≥L/2 and monotonicity gives ratio≥1/(1+exp(−L))=1−O(exp(−L)). Otherwise M≥L/2 and the previous quantitative addendum gives ratio≥1−O(log M/M)=1−O(log L/L), with uniform constants. This includes arbitrary relative entropy scales and no geometric localization.

All dependencies are previous proved packets: compact_asymptotic_young_entropy_rankone_final/proof.md; compact_low_entropy_epi_quantitative_addendum/proof.md; nonabelian_one_sided_tube_young_final/proof.md. This is a rigorous strengthening of the rank-one theorem, not of the conjectural higher-codimension global singular law. It suggests sharpening that separate conjecture to the regime in which only one side is singular, consistent with the proved one-sided physical tube theorem.
