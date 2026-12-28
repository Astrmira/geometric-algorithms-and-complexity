# Actual positive row-private-slack source: linear fractional projection and weighted stable-set optimizer; physical 21-cloud one-log typed highgirth repair

2026-12-28 C7. A genuine source class beyond matching for the earlier bounded-occurrence physical cloud fractional projection bridge. This class includes arbitrary bounded-degree bipartite shared conflict graphs, no graph expansion premise. Exact fractional correction is LINEAR (not entropy); each row has at least one private logical label to absorb its residual independently once shared conflict weights reduced. True target convex hull and exact signed linear optimizer proven directly. Contrasts with the integral incidence-tree square-root obstruction (bounded occurrence, no private slack at internal rows). No new stock or generic projection property.

## 1. Actual positive source and literal shared/private structure

Let actual source have M proper distinct positive triples of logical variables. Call variable shared if it occurs at least twice, private if exactly once. Verify EVERY actual row contains at least one private label. Thus each has 0,1, or2 distinct shared labels, plus respectively 3,2, or1 private labels. No private label belongs to any other row; all labels degrees>=1. Let d_max be maximum logical occurrence degree. Build actual conflict graph G on shared labels, adding an undirected edge exactly for any row with two shared labels. Deduplicate parallel edges only for graph feasibility/optimization; retain all original row IDs and private objective charges. Assume this measured graph bipartite (can mechanically check by BFS, isolated labels any shore). No assumption G connected/expanding; for connected source physical connected compiler follows separately. A non-bipartite G may still be solvable in some instances but this certificate does not assert so.

True exact source word consists of any independent subset of shared graph, with each row containing a selected shared label setting all its private bits0, and otherwise selecting exactly one of its own private labels. Both directions follow from actual row sum1; every independent shared assignment extends because each row has at least one private label. This covers zero/one shared rows too, with no fictitious graph edges. Empty shared graph is allowed.

For any q in cube [0,1]^source, denote its actual linear equation residual
    E=sum_rows |sum_{v in row} q_v-1|.
We will construct a point q' of TRUE exact source convex hull at L1 distance <=(d_max+2)E. No assumption on an unknown target.

## 2. Linear fractional projection to true target convex hull

First reduce only shared coordinates until every actual shared row sum<=1. If a row's shared sum exceeds1, choose a positive shared coordinate in it and decrease by the minimum of its current value and this row's overload, keeping in [0,1]. Repeat; the currently selected row becomes non-overloaded or one shared coordinate becomes zero. Decreasing cannot create any overload elsewhere, so at most polynomially many selections (each row or variable event once if processed greedily). Let T=sum_shared decreases. Each step reduces total positive overload of actual shared row sums by at least the amount removed. Since initial private fractions nonnegative, initial sum of positive shared overloads <=E. Hence
    T<=E.                                                              (1)
The resulting shared fractions a satisfy box and every actual conflict edge a_u+a_v<=1. No row with 0/1 shared needs a decrease.

For each actual row r, keep these shared fractions and adjust ONLY its private fractions in [0,1] monotonically to sum t_r=1-sum_{shared v in r} a_v in [0,1]. Private set nonempty, so sufficient add/remove capacity, exact L1 cost equals absolute change of total private mass. Actual initial residual and shared reductions yield
    |t_r - sum_{private i in r} q_i|
       <= |1-sum_{v in r}q_v|+sum_{shared v in r}(q_v-a_v).
Sum over all rows, each shared decrease appears d_v times and all private labels separate, obtaining total private correction <=E+d_max T. Full correction therefore
    ||q'-q||_1 <= E+(d_max+1)T <=(d_max+2)E.                          (2)
The coordinates q' satisfy all actual linear source equations. Importantly it is a point in the TRUE Boolean exact target convex hull, not an arbitrary fractional relaxation.

To prove integrality, for bipartition of G use single common uniform threshold U in [0,1]: select a left shared label v when U<a_v, select a right label v when U>1-a_v (tie events zero; finite rational menus can use subintervals). For each actual edge (u left,v right), a_u+a_v<=1 precludes simultaneous selection. Every shared marginal is a_v, including isolated vertices. The law therefore consists of genuine independent sets with exactly these marginals. Given a shared draw, each row with a selected shared label sets all its private labels0. In row r with none selected, choose one private label i with probability q'_i/t_r. This is valid because t_r is precisely probability no shared selected (the actual shared selections in row are mutually exclusive), and private fractions sum t_r. At t_r=0 the event has zero mass, no division needed. Conditional choices independent across private rows. Every sampled full source word is exact, every variable marginal equals q'_v. This is a direct true law proof and works for any real feasible q (set E=0, no adjustment), so entire real source hard-equality cube polytope is integral. No generic integrality from acyclic incidence or signed 2SAT alone.

## 3. Actual arbitrary signed linear optimizer

For any rational source linear objective to minimize, weights w_v on shared/private labels, in row r let mu_r=min_{i private in r} w_i, retaining an attaining actual label i_r. Conditional on shared independent-set assignment z, optimum private objective in that row is
    mu_r (1-sum_{v shared in r} z_v).
This exact formula includes arbitrary signs, zero/one shared and duplicate conflict edges with separate actual private rows. Thus global minimum exact source objective is
    sum_r mu_r + min_{z independent in G} sum_{v shared}
                                (w_v - sum_{r contains v} mu_r) z_v.
If a shared coefficient positive it can be set0 without worsening cost (independent-set family downward closed). For remaining negative coefficients maximize nonnegative savings, equivalent to weighted minimum vertex cover on the induced bipartite graph. Weighted bipartite VC via standard min s-t cut: left vertex capacity its weight from source, right vertex capacity its weight to sink, actual graph edges infinite capacity (use 1+sum weights), read minimum cover as left on sink side and right on source side. Zero coefficients can be omitted harmlessly. Exact rational weighted optimization polynomial input bits; backfill actual best private label in each row where no shared selected. No unseen source assignment, no arbitrary MaxIndependentSet claim on nonbipartite graphs.

In particular exact phase weights from actual physical Hamming backfill in earlier cloud theorem are arbitrary rational signed differences, so this backend suffices. Projection (2) itself is also constructive rational with fixed denominator growth polynomial (all operations addition/min and actual q fractions).

## 4. Actual physical 21-fold cloud compiler and typed highgirth near repair

Apply the previous verified general cloud fractional transfer proof
B2-native-actual-positive-occurrence-cloud-bounded-degree-fractional-affine-projection-transfer-private-split-convex-hull-bipartite-matching-one-log-loggirth-typed-near-exact-proof-20261228.md, §§1–3
to this source (or any actual image with independently verified same partitions, row ownership and connected clouds). Actual N0=21M proper square cubic. Use d=d_max. For actual typed final width L, physically legal x with D even defect rows, epsilon=D/(N0L), actual fiber fractions p have R_payload+R_int=R<=2D/L. Actual singleton-to-logical discrepancy A<=3d R_int, residual E<=(R_payload+A)/3<=d R. Apply (2), T_source<= (d+2)E<=d(d+2)R. Then singleton-copy fractional correction C_s<=A+3d T_source. True conditional physical private splits give a point p' in full actual physical target convex hull with
    ||p'-p||_1 <=(5 C_s+R_int)/3
                  <=[5d+5 d^2(d+2)+1/3] R.                           (3)
All physical private split groups disjoint, actual desired group pair sum=1 minus its source phase; mixture reconstruction from true source law yields those actual physical marginals. In particular real exact physical polytope integral as well: at R=0 no changes and every feasible physical fractional point is a true law. Exact true raw repeated target optimizing Hamming is acquired by conditional costs for each cloud phase, then §3 weighted independent set optimizer and literal private split backfill. It yields verified true exact physical word; no generic source recovery from raw.

For the accepted C3 IID simultaneous-entropy event with retained actual typing, measured s same-type switches, put epsilon'=(D+2s)/(N0L), Gamma_L=12 ln(L+1)/L. Prior hbar<=40 epsilon' ln(e/epsilon')+5 Gamma_L (epsilon'<=1/3). Linear objective at p' and (3) imply exact actual output y with
    dist_Ham(x,y)/(N0 L)
      <= [10d+10 d^2(d+2)+2/3] epsilon
           +80 epsilon' ln(e/epsilon')+10 Gamma_L.                    (4)
No entropy factor in fractional source projection itself. Entropy event controls actual fiber ambiguity only, no second logarithm. As usual rank/girth checks alone do not imply all-word entropy; typed decoder supplied, prior accepted probabilistic scope. For direct actual base (no lift), p Boolean so hbar=0, and (3) proves truly linear nearest-exact Hamming <=[10d+10d^2(d+2)+2/3]D on every legal word, deterministic actual optimizer. This strictly contrasts with previous tree square-root obstruction. On odd-width measured exact-rank typed lifts the entire real hard polytope repeats integral base by prior C3 real split, although this proof uses actual physical convex hull already. If epsilon'>1/3 use trivial distance<=N. No general guarantee on nonbipartite shared graph, source with no private slack, unbounded d, arbitrary raw unknown chart, or arbitrary B2.

## 5. Growing actual nonmatching calibration

Take ANY connected simple cubic bipartite graph H on n vertices per shore, not necessarily expanding (e.g. ordinary connected growing cubic prism ladders with bipartition when appropriate). Create shared variable x_v per vertex, and one fresh private label s_e per underlying edge e=uv, with actual positive row (x_u,x_v,s_e). Each shared label occurs3 times, each private1, source M=3n rows all proper distinct, incidence connected. Its exact targets are INDEPENDENT SETS of vertices, not perfect matchings of edges; each s_e=1-x_u-x_v, exact. Every subset of one shore is feasible source, giving at least 2^n true logical words without assuming a particular optimum. The logical exact affine cube polytope inherits true integrality and arbitrary linear optimizer above. Degree bound d=3, projection (2) gives cost<=5E without expansion or entropy.

Use literal 21-fold native clouds with connected two partitions on each degree d=1 or3 cloud as in prior tree proof. Counts N0=63n; physical connected proper square cubic. Every logical exact source word has sum_v d_v z_v=M, and 2d_v independent actual private split pairs per degree-d_v cloud when its bit0. Thus total independent free positive splits 2 sum_v d_v(1-z_v)=4M=12n for every logical exact source word. Actual physical exact count at least 2^(13n) (per-source phase distinct). Exact weighted solver still uses only the actual conflict graph and phase costs, not this exponential menu. Equation (4) constant first term <481epsilon, plus same single entropy term on jointly-good typed highgirth lift. Direct base linear repair <=481D. This is a genuinely nonmatching exact source family with many free splits and growing rank; no arbitrary source hidden. No raw sample or further tune, no fixed-gap NO claim, no general NP implication.

Independent mathematical audit requested.
