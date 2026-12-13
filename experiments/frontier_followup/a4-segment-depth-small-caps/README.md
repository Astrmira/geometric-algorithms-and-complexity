# A4: a positive segment-depth guarantee from sampled two-point caps

Any finite weighted three-dimensional support admits a pair such that every closed halfspace containing both has weight fraction at least β=1−(27/55)^(1/9)>0.07601. This is depth of the **segment**, not the balanced depth of its entire line. That distinction is substantive: [the unique deepest line may give a bad segment](../a4-native-deepest-line-obstruction/README.md).

In native inverse-coordinate A4, when the integral optimum is three and the cover LP optimum is W, this gives 3/W≤3(1−β)<2.77197 for arbitrary weights and nonconvex support. For an optimal fractional solution with nine equal nonzero weights (other legal candidates may have weight zero), the stronger finite bound is 3/W≤2, with equality attained by the archive witness.

## Counting and sampling

For a generic s-point set with s≥6 and h hull vertices, at most 3s−6 halfspace traces have size two. If both labels are hull vertices, perturb the ordering objective so they rank first and second with distinct values; the second must have an improving incident edge, necessarily to the first. There are at most 3h−6 such hull edges. If one label b is interior and a cap contains just b and a, then a must be a hull vertex, and deleting a must make b extreme. Take a tetrahedron of hull vertices containing b and another point c distinct from b and its four vertices. In barycentric coordinates put t=min_{c_i>0} b_i/c_i. Then b=t c+Σ (b_i−t c_i)v_i is a convex combination of c and at most three tetrahedron vertices, since one coefficient vanishes. Only these at most three can be critical hull deletions. Summing gives (3h−6)+3(s−h)=3s−6. The critical-deletion observation is related to the line-depth analysis of [Edelsbrunner, Garber, Saghafian and Welzl, §6](https://arxiv.org/html/2611.19600v1); here it is applied to a sampling moment for arbitrary containing halfspaces.

If every pair of a uniform N-point set admits a cap with ≤j points, sample s points. Its chosen cap is a two-set whenever the pair survives and the other cap points do not. Summing over pair labels gives expected two-set count at least
```
binom(s,2) · binom(N−j,s−2) / binom(N−2,s−2).
```
If this exceeds 3s−6, some pair has depth at least j+1. Taking s=11 gives the stated limit. At N=s=9 and j=2 it already yields a pair of depth at least 3. For arbitrary weights use rational multiplicities and generic clones. Each of the finitely many closed traces of the original support has a fixed representative obtained by shifting its boundary slightly outward, making inclusion and exclusion both strict. Small perturbations of the clones preserve every such trace. A bad original cap would then contradict the clone certificate; if both chosen clones share a label, that one label has the guarantee and can be augmented by a distinct label if available. Take the weight limit along a recurring original pair. The finite N=9 conclusion uses one generic perturbation per original point, not an asymptotic limit.

## Native cover consequence

Normalize the optimal fractional cover of weight W. If the integral optimum is three, the pair cannot meet all open native tests. One missed test has closed complement containing both labels, so its covered mass is at most 1−β. Feasibility requires covered mass at least 1/W, proving the claim. For nine equal positive weights use β=3/9. The archive experiment `experiments/exp08d_3d_egsw_final.py` has nine uniformly weighted support points, 36 probes, worst base-disk exclusion 3/9, and exact OPT=3 and W=3/2. The sharpness assertion concerns only nine equal positive weights and K=3.

Run `python -B check.py | diff - CHECK.txt` to verify the exact finite thresholds. Run `python -B archive_check.py <repository-root>` for the separate sampling-moment optimization check and native X9 replay.
