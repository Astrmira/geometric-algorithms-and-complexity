# B3 conditional true-type fitting guard at density 1.51

This improves the **fitted overlap initialization**, not on its own the full erasure-reconstruction theorem. At fixed c=1.51 the original type-fitting construction can be calibrated to overlap .629; at c=1.52 it can be calibrated to .638. The preceding 1.53 theorem got .629 at higher density using an unconditional candidate-type test. The low-density local tree must still independently cross into its contractive regime.

Under the planted fixed-count model, condition the analysis (not the fitter) on the true triple-type sequence having typical frequencies P_j. Given a typical true labeling and a candidate with overlap r, a true type j has candidate type obtained asymptotically by adding independent Bernoulli variables: j use p+qr, and 3−j use p(1−r). The product is exact for the independent with-replacement type model and gives the uniform limiting type probabilities for the physical finite slots, with failure margins strict; the already-used leave-radius-out conditions only remove O(1) exposed vertices in each fixed-depth bound. Slots conditioned on their true types are still independent. Write K_jk for those candidate probabilities. P has zero mass on type 0 and positive mass on types 1,2,3.

For any positive tilt s_k (k=1,2,3) give candidate type 0 tilt zero. Accepted vectors have near-P type counts and no type 0. The conditional exponential Markov bound gives exponent at least

    G(r;s) = Σ P_k log s_k − Σ P_j log Σ_(k≥1) K_jk(r)s_k.

Choose s_k=P_k/V_k with V_k=Σ P_j K_jk at the midpoint of a tile, then keep the same rational tilt throughout that tile. At a single point with this tilt the gain above the previous marginal KL is −Σ P_j log ΣK_jk s_k≥0, by Jensen and ΣP_jΣK_jk s_k=1. This gain costs no information at run time: it conditions the analysis on a high-probability event for the unknown truth. It does not require the observed fitter to know the true type of any edge or to try a new labeling criterion.

Each K_jk polynomial in r has degree at most 3. The exact test bounds each row's tilted mass above using all four exact cubic Bernstein control values. It uses outward rational logs for the tilt exponent and the preceding overlap-entropy interval check I(r)≥I(left). The original candidate census requires cG+I−H(p)>0. Negative r can continue to use the original unconditional bound cD(0)>H(p), which is also checked exactly. By a union bound over types and overlap bins no cold candidate with nonnegative overlap at most the specified threshold survives with high probability; calibrating as before gives a boundary channel exactly at the claimed level.

Replay: `python -B check.py ../b3-conditioned-detection/check.py | diff - CHECK.txt`. The two cases take 28 and 25 exact tiles respectively, with printed lower-margin floors in units 10^-9. This is not an unconditional replacement for the separate first-to-terminal overlap transfer or a new local contractive threshold.
