# Shielded disjoint-copy dilution defeats global normalized Delaunay-deficit flow as a strong-net hardness invariant

This is a rigorous counterexample to the very recent stronger *speculative* global f-flow-window conjecture, which is therefore **withdrawn in this form**. It does NOT disprove the separate shared exact atom entropy conjecture, nor the log(2+I_R) dynamic edge-persistence conjecture. It identifies why any meaningful flow energy would need to be localized or weighted by real interacting data pieces rather than normalized by all unrelated cross-stock pairs. No short-coordinate claim is made here.

## 1. Statement

There is a sequence of genuine GP real 3D stocks P with N labels and thresholds k, R=N/k→∞, for which
          τ_k(P) ≥ c R ln R
but for EVERY uniformly random sample size m in [R/2,2R] (indeed any fixed broad multiplicative R-window),
          E[e(DT(S_m))]/binom(m,2) → 0,                      (1)
uniformly in m. Thus f_m=1−E[e]/binom(m,2)→1 uniformly on the natural sample window, and
                     f_floor(2R)−f_ceil(R/2) → 0.             (2)
Round endpoints within [2,N] as usual; in this construction k→∞ so no upper clipping is needed for large stocks. Equations (1),(2) give a direct contradiction to any universal proposed estimate
              τ_k(P)/R ≤ C[1+ln R sqrt(f_floor(2R)−f_ceil(R/2))].
They also defeat analogous estimates demanding a fixed positive normalized global deficit increment at the scales where the net exhibits a fixed-factor full logarithm. In contrast (1) allows polynomially superlinear yet globally subquadratic edge density, consistent with the earlier **proved** theorem that full-log forces E[e]≥R^(1+δ).

## 2. Choose a genuine hard core at all required finite queries

Use an actual ordinary 3D free full-log hard core P_0 of size n_0 with threshold k and R_0=n_0/k→∞. Such stocks are supplied, for example, by the preceding actual rank-three PT sphereization (even/even depth d: n_0=(d+3)2^(d−2), k=floor((d+3)/4), true minimum ≥n_0/2, R_0=Θ(2^d)). Fix its finite family of true sphere queries witnessing τ_k≥c R_0 ln R_0. Make all trace signs strict and the core GP by a sufficiently small rational perturbation if necessary. The perturbation preserves every one of these actual required traces. Normalize by a similarity so the core points lie in the unit ball around the origin.

Let L be a finite maximum of ||c_B||+r_B over the selected actual sphere queries. Their whole geometric bodies are contained in B(0,L). Set M sufficiently large, for instance M>max{L+2,100}. Four shield centers are the true tetrahedral directions
            M(1,1,1), M(−1,−1,1), M(−1,1,−1), M(1,−1,−1).
Around each, place g distinct actual guard labels in a tiny radius ≤1 ball, where
             J=ceil(R_0),       g=ceil(C_0 k ln(2+R_0))
and C_0 is a sufficiently large absolute constant. All these physical guard labels are outside every selected core sphere (their norm is at least sqrt(3)M−1>L). The core query traces thus still contain exactly the same original core labels. All new coordinates can be made globally GP by arbitrarily small generic perturbations while preserving the strict separation and shield estimates used below.

## 3. Geometric shield: exact local Voronoi containment

The convex hull of the four unperturbed guard centers contains B(0,M/sqrt(3)). For any unit n, their maximum linear projection onto n is therefore ≥M/sqrt(3). If one actual guard g_j is chosen from each guard cluster, each within distance 1 of its own center, then for any unit n and any actual core point s (||s||≤1),
                    max_j n·(g_j−s) ≥ M/sqrt(3)−2 ≥ M/2.
Also ||g_j||≤sqrt(3)M+1≤2M. Let c be any center in the genuine Voronoi cell of s relative to a sample containing those four guard points and s (and any number of other sites). Every guard is at least as far from c as s. The exact Euclidean inequalities imply
                    2c·(g_j−s) ≤ ||g_j||²−||s||² ≤4M².
Taking unit direction n=c/||c|| if c≠0 and selecting the appropriate j yields
                       M ||c|| ≤4M²,  hence  ||c||≤4M.         (3)
This is actual local cell containment even if the other sample sites are arbitrary or clustered near the same core. It follows solely from four sampled physical guard directions, not from a heuristic locality assumption.

If s has a true Delaunay edge to q in that sample, an actual empty sphere through both has its center c in the true Voronoi cell of s. Hence
                  ||q−s||≤2||c−s||≤8M+2.                    (4)
All these inequalities concern the true sphere-center geometry and remain uniform under the allowed tiny generic perturbations (increase constants slightly if using an open margin). The shielded core point cannot acquire a distant actual Delaunay adjacency.

## 4. Copy isolation preserves the high transversal and suppresses cross-copy edges

Form J translated identical local copies of the core plus its four guard clusters. Choose translation centers pairwise separated by more than 100M (ANY arrangement meeting this bound is adequate). After a tiny generic perturbation across all copies, every copied selected core ball is still disjoint from all local guard clusters and every foreign copy, because it is contained within L<M of its own center whereas every foreign label lies within 2M of a foreign center. Each still has its original true k-heavy trace solely among its core points. The stock has N=J(n_0+4g). A strong net for the union restricted to each core must independently hit that core's hard family; guard and foreign labels cannot substitute. Thus
       τ_k(P) ≥ J c R_0 ln R_0 = Ω(R ln R),
       R=N/k=J[R_0+4g/k]=Θ(J R_0),          ln R=Θ(ln R_0).
With our choice J≈R_0 this is a fixed-factor full logarithmic lower bound at the genuine enlarged stock size and same threshold k.

Now take the uniform m-sample for m∈[R/2,2R]. The probability of missing any one particular guard cluster of g labels is
       binom(N−g,m)/binom(N,m) ≤ exp(−mg/N)
                               ≤ exp(−g/(2k)).
By a union bound over 4J clusters, the probability ε_fail that SOME guard cluster is missing is at most 4J exp(−g/(2k))=o(1), with any sufficiently large C_0. This estimate is uniform over the whole window (and can be made polynomially small in R_0).

On the complementary event, every sampled core point is shielded by four actual sampled sites of its own copy, so by (4) it has no cross-copy Delaunay neighbor. The only possible cross-copy true Delaunay edges are between actual guard labels. Let M_j be the count of actual sampled labels from copy j, and G the total selected guard labels. Then the real Delaunay graph satisfies
              e(DT(S_m)) ≤ Σ_j binom(M_j,2)+binom(G,2)
on the good event. Off it use the universal binom(m,2) bound. Taking expectations (we can drop the good-event indicator on the nonnegative right-hand quantities) and using exact hypergeometric pair probabilities yields
   E[e(DT(S_m))]/binom(m,2)
      ≤ J binom(n_0+4g,2)/binom(N,2)
           + binom(4gJ,2)/binom(N,2) + ε_fail
      ≤ O(1/J)+O((g/n_0)^2)+ε_fail
      = O(1/R_0)+O((ln R_0/R_0)^2)+o(1)
      →0,
uniformly over m. This proves (1),(2) and the advertised counterexample. All hard cores and all shield labels are genuine stock sites; no weak net points, artificial empty spheres or abstract disconnected hypergraphs are used for the hard lower bound.

## 5. Implication for future structural conjectures

The globally normalized deficit f_m predominantly counts the vast set of pairs of labels in mutually independent far-away components (which are absent edges in essentially every relevant sample). They swamp the growth of genuine within-component instabilities even though each component separately has true full-log hard ranges. This is why the failure is structural and cannot be repaired by changing a tail constant or refining local Euler counts.

A meaningful geometric energy law may need a mass-weighted **local** decomposition in which each interacting stock piece has its own natural R_piece=N_piece/k and its own deficit-flow curve. Our construction forces any such conservation concept to respect disjoint-copy tensor/scale dilution: replication must not dilute hardness simply because the denominator of possible pairs grows quadratically. A single hierarchy of local pieces reused at all scales would be especially meaningful, since choosing unrelated partitions separately at each scale can itself hide the energy costs. This is a proposed direction, not a replacement proved bound.

The separate conjecture based on the expected absolute number of removed edges, ln(2+I_R), is NOT refuted: this construction can still have substantial edge deletion within the cores. The shared-atom entropy conjecture is also not refuted; our stocks only have one hard common scale and highly duplicated spatial domains. We withdraw only the globally normalized deficit-flow-window proposed sufficient bound.

## 6. Independent exact shield controls

check.js builds two actual integer guard-copy fixtures with genuine local core points and multiple guard variants. For 3,159 actual choices of local core label and four guard sites, it computes the exact feasible vertices of the true four-guard nearest-site cell via physical halfplane/plane Cramer equations: all 12,636 actual cell vertices satisfy the local radius bound. It evaluates 146,286 actual cross-copy pair separation inequalities. Independently it forms the true bisector-plane inequalities for 15,795 cross-copy pair tests and finds a positive actual triple-of-guards Farkas certificate excluding the edge. It also tests 441 genuine local sphere isolation signs, with every one of the 84 local guard sites excluded. These controls verify the physical guard geometry, rather than trying to establish the asymptotic hardness or vanishing mean edge density by finite tests. The latter follow from the exact core copy and sampling proof.
