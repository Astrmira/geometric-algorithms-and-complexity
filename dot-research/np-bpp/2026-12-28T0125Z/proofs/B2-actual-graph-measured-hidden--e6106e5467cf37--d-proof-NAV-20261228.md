# Mechanical approximate acquisition of internally expanding regions from sparse cuts: low Laplacian projector, rational spectral filter, and deterministic dense-ball extraction

NAV, 2026-12-28. General graph theorem useful as a possible input-structure acquisition step for local nonlinear recourse, not tied to the just constructed coherent-clause carrier. Given a genuine but unknown partition into regions of comparable size, each with measured internal unnormalized Laplacian gap at least a and external boundary per vertex at most delta, the original raw graph admits a deterministic polynomial (for inverse-polynomial gap) spectral embedding + explicit greedy ball procedure producing disjoint actual vertex sets within O((delta/a) n) misassigned/omitted vertices, with constants depending on region size ratio. All physical incidence edge / row-owner edit losses are charged to actual affected vertices. No hidden partition supplied to algorithm, no k-means NP oracle, no generic assumption that such partition exists, no exact recovery or local semantic parser claim, no promise solver. This is a quantitative measured approximation theorem.

## 1. Model and exact unnormalized Laplacian separation

Let G=(V,E) be a finite undirected actual graph on n vertices, maximum degree D>=1, with edge multiplicities if needed (degree counts multiplicity; no loops needed, otherwise omit harmless zero Laplacian loops). In a native incidence application V is the union of actual MATERIAL and ROW IDs, D=3. Suppose there is a partition C_1,...,C_k of the ENTIRE vertex set, unknown to the algorithm, with given bounds

    1<=M_min<=|C_i|<=M_max,     C=M_max/M_min,
    |delta_G(C_i)|<=delta |C_i|.

Assume each induced internal graph G[C_i] is connected and has unnormalized combinatorial Laplacian spectral gap lambda_2(L_i)>=a>0 (for a singleton simply take the inequality on its zero-dimensional mean-zero subspace as vacuous). The intended assumption is exactly

    sum_{uv internal to C_i} (f_u-f_v)^2
       >= a sum_{v∈C_i} f_v^2

for every real f of zero sum on C_i. No degree normalization or volume convention is implicit. Assume 2delta<a, and for polynomial rational filtering below take the positive spectral separation gap a-2delta at least inverse polynomial in n (or state explicit dependence on its inverse). Ordinary unnormalized Laplacian L on graph G has quadratic energy sum_{uv∈E}(f_u-f_v)^2, eigenvalues in [0,2D], since each actual edge difference squared<=2(f_u²+f_v²). Decompose

    L = L_0 + L_cross,

where L_0 is disjoint-union Laplacian of all true induced region graphs and L_cross sums outside-region edge Laplacians, both PSD. Let U be the k-dimensional subspace of vectors constant on each C_i, with orthogonal projector P_U. Thus L_0 vanishes on U, and

    f^T L_0 f >= a ||(I-P_U)f||²

for every f by block mean-zero decomposition. For any f in U with value t_i on C_i, only cross edges contribute to L, and

    f^T L f = sum_{cross uv}(t_i-t_j)^2
             <=2 sum_i |delta_G(C_i)| t_i²
             <=2 delta ||f||².

Minmax therefore gives lambda_k(L)<=2delta. Also L>=L_0, whose k zero eigenvalues and other eigenvalues>=a imply lambda_{k+1}(L)>=a (if k=n, all singletons can be returned immediately; otherwise usual minmax). Thus its low k-dimensional spectral space is uniquely defined by the nonzero interval separation. Write P for its orthogonal projector, computed from actual G alone.

For each orthonormal low eigenvector u_j,

    a||(I-P_U)u_j||² <= u_j^T L_0 u_j <= u_j^T L u_j <=2delta.

Projector trace identity yields

    ||P-P_U||_F² = 2k-2 tr(P P_U)
                = 2 sum_{j<=k} ||(I-P_U)u_j||²
                <= 4 k delta/a.                                 (1)

This uses only the actual graph Laplacian, not a hidden normalized adjacency or per-cluster approximation theorem. The unknown true partition enters solely as a hypothesis in the comparison. The global low spectral band can also be verified by exact inertia/eigenvalue counting on the actual matrix if desired; a spectral gap alone does NOT prove existence of the required partition.

## 2. Fully rational polynomial spectral approximation

Here is an explicit simple rational polynomial filter, avoiding an unspecified real eigenvector oracle. Scale Z=L/(2D), whose eigenvalues lie in [0,1]. Set rational threshold

    theta=(2delta+a)/(4D),    eta=(a-2delta)/(4D)>0.

The low eigenvalues of Z are <=theta-eta=delta/D, high eigenvalues>=theta+eta=a/(2D). Under nontrivial k<n, the premises force a<=2D; threshold in [0,1]. If a,delta supplied as rational verified bounds, theta,eta rational. Let ell be an integer with ell>=2/eta and

    ell >= (2/eta²) ln(1/eps_spec),

where eps_spec=1/(100 n). A conservative rational/integer choice can replace the logarithm by n or a certified integer bound, keeping ell polynomial for inverse-polynomial eta; no exact logarithmic oracle required. Define the explicit Bernstein polynomial

    p_ell(z) = sum_{j=0}^{floor(theta ell)} binom(ell,j) z^j(1-z)^(ell-j).

It is exactly Pr[Binomial(ell,z) <= floor(theta ell)] for z∈[0,1]. The elementary bounded independent bit Hoeffding tail, or its standard exponential-moment proof, gives: if z<=theta-eta, with floor threshold rounding at most1/ell<=eta/2, then 1-p_ell(z)<=exp(-2 ell (eta/2)^2)<=eps_spec. If z>=theta+eta, p_ell(z)<=exp(-2ell eta²)<=eps_spec. (The floor only improves the lower-tail bound; weakening both thresholds by eta/2 also suffices.) Thus the actual symmetric rational matrix

    P_tilde = p_ell(Z)

satisfies ||P_tilde-P||_op<=eps_spec by orthogonal spectral calculus. No ground-truth partition used to compute it. One can check the band count with exact rational symmetric inertia at intermediate threshold if necessary and output UNKNOWN when measured spectral conditions fail.

Every matrix entry can be computed exactly by ordinary rational products and sums of Z,I-Z. These commute and have spectrum in [0,1]; each power has denominator dividing (2D)^ell and numerator bit length polynomial in ell,log D, since operator norms<=1. Binomial coefficients have O(ell) bits; intermediate terms/sums over ell+1 summands with common denominator have polynomial bit overhead. For example precompute all powers then each product and sum in polynomial number of n×n multiplications. Thus total bit computation polynomial in n,ell and rational input bit lengths. ell=O(eta^-2 log n) if using logarithm bound, or conservative polynomial; for fixed or inverse-polynomial gap this is polynomial n. We do NOT assert efficient filtering polynomial in bit length alone for an arbitrary exponentially small a-2delta with this particular explicit filter. Exact spectral algorithms could be substituted, but are not needed here.

## 3. Actual row-embedding geometry and few bad vertices

Use actual embedding z_v=P_tilde e_v in R^n for each physical graph vertex v, all rational. The ideal (unknown) row embedding for v∈C_i is

    mu_i=P_U e_v=1_Ci/|C_i|.

These ideal centers have disjoint supports, so for i!=j,

    ||mu_i-mu_j||² =1/|C_i|+1/|C_j| >=2/M_max.

Choose radius r=1/(10 sqrt(M_max)) (algorithm works by comparing squared rational distances to r²=1/(100 M_max), no square-root representation required). Then distinct ideal centers have separation >=10 sqrt(2) r >14r. Define a vertex to be GOOD if ||z_v-mu_i||<=r for its own true region, otherwise BAD. Let B be #bad; algorithm neither knows nor tests this ideal label. Since ||(P_tilde-P)e_v||<=eps_spec=1/(100n)<=r/2, a vertex with ||(P-P_U)e_v||<=r/2 is certainly good. Thus from (1),

    B <= (4/r²)||P-P_U||_F²
      <= 1600 k M_max delta/a
      <= 1600 C n delta/a.                                    (2)

Use integer rounding if desired; if RHS<1 then B=0. This count has no additive numerical-error loss because the good threshold includes a fixed operator margin. In particular all good vertices in same true region lie pairwise within 2r, while good vertices in different true regions are at distance >12r. This is a property of the actual rational embedding computed without true labels. If delta/a is not small, (2) may be vacuous; the guarantee is meaningful only in its measured parameter regime.

## 4. Mechanical disjoint dense-ball acquisition, exact charging by bad vertices

Here is a deterministic procedure using solely actual embedding distances, M_min and r:
- Maintain remaining vertex set W, initially V, and output list of disjoint sets.
- While some v∈W has at least ceil(M_min/2) remaining points in its closed ball of radius 2r, choose any such actual vertex deterministically (e.g. smallest ID among maximally dense balls).
- Extract ALL remaining points in its closed radius-4r ball, store this actual set, delete them from W.
- Stop when no such small dense ball; leave W unassigned, or regard all remaining vertices as separate extra output group(s).

All pairwise squared distances computed rationally, and at least one vertex removed per round; polynomial algorithm. No k-means or set packing oracle, no supplied good vertices or hidden region identifiers. Need not output exactly k sets. The following proof matches a subset of output sets injectively to actual true regions with explicit total error.

Call a round GOOD if its radius-2r ball contains at least one currently remaining good vertex w of some true region C_i; else call it FALSE. This terminology proof-only.

For a good round, center embedding within 2r of w within r of mu_i, hence center within3r of mu_i. Thus EVERY remaining good vertex of C_i is within4r of center and is removed. NO remaining good of another true region can be in radius4r: its ideal center is >14r from mu_i, and distances center-to-mu_i<=3r, other good-to-own-center<=r, so it is >10r from center. Therefore each good extraction contains good vertices of exactly one true region and removes ALL remaining good of it; later good extraction cannot be matched to same region. Match that extracted set to C_i. These assignments are proof witnesses, not known hidden labels recovered by the algorithm.

In a false round, small ball consisted entirely of at least ceil(M_min/2) BAD remaining vertices. They are removed and distinct across false rounds. Thus #false rounds F<=2B/M_min. Also a radius-4r ball of ANY center can meet good vertices of AT MOST ONE true region: if it met good vertices from two regions, center would be within5r of both corresponding ideal centers, placing those centers <=10r apart, contradicting >14r. Consequently a false round contaminates (removes good vertices of) at most one true region, and the total good vertex mass lost to all false extractions is <=F M_max<=2 C B.

At termination, any true region not touched by a false extraction and not matched to a good extraction has all its original good vertices still remaining, since good extractions remove no other region's good. If it had at least ceil(M_min/2) good vertices remaining, any such good vertex's radius-2r ball covers all those good points; the algorithm would continue. Hence it has more than M_min/2 original bad vertices (at least M_min/2 is enough). The number of such unmatched, untouched true regions is <=2B/M_min. Unmatched true regions that were touched by false rounds are at most F. Thus total unmatched true regions <=4B/M_min, of total volume <=4 C B.

For every matched true region, all its good vertices are either in its unique matched extracted set or were earlier removed by a false extraction. No good in some other good extraction. Define E_err to be the set of vertices NOT in the correctly matched extracted set for their own true region, counting every vertex of unmatched true regions and every omitted or misassigned vertex of matched true regions. (All false output sets and unassigned remainder are treated as unmatched; the matching aligns only the true good-round outputs.) The above gives

    |E_err| <= 4 C B + 2 C B + B = (6 C+1) B.                   (3)

The terms respectively unmatched true region volume, good vertices stolen from matched regions by false rounds, and all potentially incorrect bad vertices in matched regions. Overcount only weakens bound. Thus the extracted disjoint sets admit a partial one-to-one alignment with true regions that is correct on ALL BUT at most

    (6 C+1) * 1600 C n delta/a                                 (4)

actual vertices. If B=0, every dense extraction is good for one entire true region and no residue, so exact partition, but no generic claim B=0 for nonzero boundary ratio. Constants deliberately elementary, not optimized. One can also bound lost/extra sets by the F and unmatched counts above. This proof is robust to arbitrary geometry of BAD points; they may lie far from all true centers or create spurious dense balls, but every false round spends new actual bad mass. This is why no unjustified connected-component clustering of overlapping spectral balls is used.

## 5. Actual cut and physical row owner edit accounting

Consider any output partition formed by the extracted sets and some grouping of the remainder (unmatched sets kept as extra labels). Under the partial alignment, for EVERY pair of vertices outside E_err their equality/difference of region label matches the true partition exactly, because each good extraction matched to a distinct true region. Thus any edge whose classification as internal versus crossing changes must meet E_err. Number of such actual edges, counted with physical multiplicities, <=D |E_err|. In particular the total crossing-edge difference of these aligned partitions is bounded by that number; original true crossing inventory itself obeys sum_i boundary(C_i)=2#cross <=delta n.

For a physical incidence graph (actual row and material vertices, maxdegree3), remove from consideration every actual row whose own vertex belongs to E_err or that touches any material vertex of E_err. Number of these affected physical owners is <=|E_err∩ROW|+3 |E_err∩MATERIAL| <=3 |E_err| (or conservative 4 |E_err|). Every remaining actual row and all of its material labels lie in correctly aligned sets, so their whole same/different region incidence pattern agrees with the true one. This is genuine actual owner-row charging, no artificial edge edits counted multiple times. These totals provide a mathematical approximation guarantee and actual measurable output cuts/size statistics. We do not know E_err without the true comparison partition; it is an existential error certificate under the measured promise, not an algorithm claiming every output row is correctly typed.

This acquisition can be a preprocessor for nonlinear recourse with a separate robust region/menu oracle that tolerates the resulting O(error) actual owner corruption. The present theorem does NOT construct those menus from arbitrary approximately recovered subregions, or assume that deleting error rows preserves their exact local chart. If one can independently recognize/repair a measured local structure after such corruption, the owner bound is appropriate input; otherwise the forward solver implication is conditional. In particular the earlier dense-port coherent-clause highgirth randomized image has typed local retractions, but no claim HERE that its raw full graph satisfies the particular internal expansion/cut separation strong enough for this spectral theorem; that requires a separate actual expansion proof and parameter comparison. The theorem applies to ANY graph satisfying the stated hidden partition promises; no generic existence of those promises, exact recovery, low solver rank or NP inclusion. No raw replay or non-mathematical application.

## 6. Summary of measured assumptions and outputs

Input actual graph, k if wishing to verify low band dimension (ball extraction itself does not use k), rational internal gap lower a and boundary ratio upper delta with 2delta<a, comparable region size bounds M_min,M_max, inverse-polynomial gap for the explicit polynomial rational filter. Under existence of the genuine unknown partition, compute its low spectral approximation from actual graph, then actual disjoint vertex sets by deterministic greedy balls. True partition not supplied. Guarantee misassigned/omitted actual vertex volume O(C² n delta/a) and hence affected row owners O(D C² n delta/a), plus output block matching error counts described in §4. The measured gap/C constants may be large or unavailable; report output as conditional/UNKNOWN when appropriate. This theorem is a broader mechanical approximate cut-region acquisition tool, not restricted to a specially manufactured satisfiable graph, but not itself a global near-satisfiability algorithm.
