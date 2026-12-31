# A1: hereditary geometric separators in the shared-portal ANN graph

## 1. Independent second stage and precise claim

Use the exact shared-portal directed graph proved in portal-sink.md: for each source x and global direction z its retained edge is the earliest portal on its fixed nested ancestor chain; every edge of assigned scale j has target in actual nested net N_j and length at most M2^j, M=2A+6. All N_j labels are separated by >2^j, every ancestor c_j(x) has ||x−c_j(x)||<2^{j+1}, and all sources with the same ancestor label at a scale have precisely the same ancestor node chain above that scale. These are the only properties needed in the separator proof.

Let H be the symmetrization of this graph, keeping only actual labels. We show that for fixed d≥2 and λ>1, EVERY induced subgraph H[U] with m=|U| vertices has a balanced vertex separator of size
    O_{d,λ}(m^{1−1/d}),
with a balance constant β_d<1 independent of the stock, aspect and U. The separator vertices need not lie on the chosen geometric sphere. This is compatible with high indegree: a portal outside the ball may hit many crossing edges. We never require a bound on the number of crossing directed edges or their inside sources; instead we bound CROSSING TARGET LABELS. The proof does not invoke a separator theorem for ordinary spanners and does not assume the nets are rebuilt on U.

## 2. Long crossing assignments: one constant target hitting set across ALL scales

Fix any real center c and positive radius parameter R. Choose the integer j_0 with 2^{j_0}≤R<2^{j_0+1}, and let the test ball have ANY radius t∈[R,2R]. A directed edge crosses this ball if exactly one of its endpoints belongs to the ball. We call an assignment long here if its assigned scale j≥j_0 (the name refers to scale; no exact measured length threshold is used). Even if an actual arc has multiple portal witnesses, we can count all directed assignments; hitting their union suffices.

**Incoming long assignments.** If the target y lies inside the test ball and its source lies outside, y∈N_j⊆N_{j_0}. This is true simultaneously at every j≥j_0 because the nets are nested by actual labels. Thus all such target labels lie in B(c,2R)∩N_{j_0}, whose size is O_d(1) by true Euclidean packing of >2^{j_0}>R/2-separated sites. For example the disjoint radius-2^{j_0}/2 balls about these labels all fit in a ball of radius 2R+2^{j_0}/2 ≤O(R), giving a dimension-only constant. We do not sum over long scale levels.

**Outgoing long assignments.** For a source x inside the ball, its level-j_0 ancestor C=c_{j_0}(x) is within 2^{j_0+1}≤2R of x, hence in B(c,4R). The possible distinct C are labels of N_{j_0}, so there are O_d(1) of them by the same packing. Fix ONE such ancestor C and ONE global direction z∈Z. All source leaves with this C share the exact same ancestor node chain at all scales j≥j_0 (this follows from the fixed parent map composition, not merely from similar geometry). Portal availability T(c_j(x),j,z) and its actual target then agree for all these leaves, at every scale j≥j_0. Let J(C,z) be the FIRST scale ≥j_0 on that common chain where a portal for z exists, if any. Any leaf whose selected earliest portal in z is long must have J(C,z) as its chosen scale and its very same target: a prior portal at lower j would contradict longness, and a prior one on this common chain would contradict earliest choice. Leaves that already found a smaller-scale portal do not contribute long assignments for that z at all. Consequently there is at most ONE actual target label for all outgoing long crossing assignments in the pair (C,z), across ALL scales and all source leaves. This argument controls global z even when a leaf's edge is duplicated by other directions. There are O_d(1) possible C and |Z|=O_d,λ(1) directions, so all outgoing long CROSS targets together number O_d,λ(1).

Combining incoming and outgoing: there is a set of O_d,λ(1) actual target labels that hits every crossing long directed assignment, no matter how huge the stock aspect or how many represented scales j≥j_0. Restricting to endpoints in an induced subset U cannot increase these counts. The labels of this hitting set may be on either side of the ball; they are precisely crossing edge targets, so when restricting to H[U] they belong to U. Deleting them destroys those edges even after taking the undirected union.

The symbolic low/high extensions of the nets do not invalidate this proof: below the actual bottom N_{j_0}=P and ancestors are each label itself, properly separated at that scale; above the last represented portal scale there are simply no long assignments. Therefore neither extremely small nor extremely large test radii create a missing-layer exception.

## 3. Short assignments: random-radius target charge

For j<j_0, a scale-j assignment x→y has ||x−y||≤M2^j. If it crosses a sphere centered at c of radius t then
    | ||y−c|| − t | ≤ M2^j
by the triangle inequality. This holds even if y has arbitrarily many incoming sources at that scale. For t uniform in [R,2R], the probability that a FIXED scale-j target label y is the target of ANY crossing assignment is therefore at most min{1,2M2^j/R}. Any target of a potentially crossing assignment has distance at most 2R+M2^j from c, and at this scale all targets lie in N_j∩U. Since 2^j<R, sphere packing bounds their number by
    C_{d,λ} min{m,(R/2^j)^d}.
(The first cap m is from the actual induced stock; the second uses separation >2^j and the ball radius O_λ(R), even though the original net may also contain points outside U.)

By linearity of expectation over distinct (j,target) pairs, an upper bound on the expected number of short crossing **target labels** is
    C_{d,λ} sum_{j<j_0} min{m,(R/2^j)^d} (2^j/R).      (1)
No independence between source edges, targets, or scales is assumed; duplicate target labels across scales only overcount. Write u_j=2^j/R. For u_j≤m^{−1/d}, sum the bound m u_j over the geometric series to get O(m^{1−1/d}); for u_j>m^{−1/d}, sum u_j^{1−d}, which has geometric decay when summed upward because d≥2, to get the same order with a fixed dimension constant. Thus (1) is O_{d,λ}(m^{1−1/d}), independent of aspect and number of supported scales. Long assignments contribute only the constant target hitting set of §2, so some t in [R,2R] has at most O_{d,λ}(m^{1−1/d}) distinct crossing targets overall.

This is a statement about an expected witness size over radii, used to prove the existence of one actual graph separator. It is not a randomized-query runtime statement. We can additionally exclude the finitely many t equal to distances of original labels to c (a null set); this leaves an admissible radius with the same bound, e.g. multiply the expectation bound by two if necessary. Either open/closed convention for ball membership is harmless.

## 4. Find a balanced radius for every induced stock

For the fixed Euclidean dimension, let C_d≥1 be a constant such that any ball of radius 2R can be covered by at most C_d balls of radius R/2 for every R>0. One can take a regular subcube cover of the containing cube, so the constant depends on d alone.

If m≤2C_d, deleting every induced vertex is already a separator of size m≤(2C_d)^{1/d} m^{1−1/d}. This handles all tiny m, including the zero/one vertex base without geometric radius assumptions. Otherwise choose k=ceil(m/(2C_d))≥2. Among all real balls containing at least k of the distinct labels in U, choose one with minimum radius R and a center c realizing it. Such a ball exists: there are finitely many k-subsets, each has a smallest enclosing closed ball (minimize the continuous maximum-distance function on a compact sufficiently large set of centers). Since k≥2 and U has distinct points, R>0. By minimality, every ball of radius R/2 contains at most k−1 labels of U. Therefore
    |U∩B(c,2R)| ≤ C_d(k−1) < m/2,
while |U∩B(c,R)|≥k≥m/(2C_d).
Every radius t∈[R,2R] is thus balanced: the inside has fewer than m/2 and the outside at most m−k≤β_d m with β_d=1−1/(2C_d)<1. Apply §§2–3 to choose such a t with O_{d,λ}(m^{1−1/d}) crossing target labels from U. Delete precisely these labels (or any superset of the same size). No original symmetrized edge can cross between remaining inside and outside, since each undirected edge has a directed portal orientation; every crossing assignment lost its target. Every surviving connected component lies on one side and has at most β_d m vertices.

This proves the hereditary separator theorem for **every** induced U, including disconnected U and all net/radius degeneracies, using the ORIGINAL globally chosen nested nets. No general-position or aspect assumption is needed. The symmetry conversion preserves the first-stage λ-sink property and O(n) total graph size. We have therefore obtained an actual all-real-query sparse ANN graph with hereditary sublinear separators, as a structural geometry statement distinct from ordinary spanner separator results.

## 5. Independent exact geometric controls of the separator mechanism

See the common replay source and data. In ten actual stocks in dimensions 2–5, it creates true Euclidean test balls with rational centers/radii, many induced original subsets U, and tracks every chosen directed assignment with its true scale/target metadata. For **long crossing assignments across all levels at once**:
* incoming targets are tested to belong to the common coarse net N_{j_0};
* outgoing sources' true coarse centers are verified separated and within the predicted larger ball;
* the key (coarse center,global direction) is tested for the SAME target across every crossing long assignment, with an independent lookup of the first available portal at or above j_0;
* their distinct target total is charged to those common keys and the incoming coarse labels, rather than the number of scales.

A targeted 4D bank has a thin cluster of 24 actual source labels and six far actual directional labels at extremely separated scales. This gives thousands of repeated outgoing portal keys with multiple long scales crossing simultaneously, not merely one-layer controls. Short assignment intervals are independently grouped by (scale,actual target) across all their original sources in U; when radii range over [R,2R], possible crossing intervals are contained in a single target-containing radial interval. The program computes exact squared min/max endpoints and checks that the clipped actual radius interval has width at most 2M2^j using a rational squared-root inequality, and verifies its target is within the stated cover. Finally remove all actual crossing target labels and independently check there is NO undirected base edge between the remaining inside/outside labels. Random and targeted radius choices are finite geometric controls, not an implementation of the minimum-ball balanced separator theorem or a performance experiment.

Relevant exact counts:
{
  "ballControls": 1398,
  "inducedControls": 466,
  "longCross": 16582,
  "longOutgoing": 10843,
  "longIncoming": 5739,
  "sharedLongTargets": 6179,
  "ancestorLongChecks": 10843,
  "sharedOutgoingPortalUses": 5188,
  "multiLongScaleBalls": 643,
  "maxSimultaneousLongScales": 13,
  "shortCross": 16972,
  "radialEvents": 3879,
  "impliedIntervalBounds": 3879,
  "cutChecks": 37646,
  "balancedSampleCuts": 171
}
The analytic argument of §§2–4 is what guarantees an arbitrary induced stock's separator, not the sampled balances or finite portal net sizes.
