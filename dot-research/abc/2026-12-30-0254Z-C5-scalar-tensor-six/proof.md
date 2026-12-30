# Sharp scalar-rank tensor method at threshold six and actual two-parallel-plane b6 lower coefficient 141/100

This follows and uses the definitions, local depth-path/shallow membership component argument, simple-gap injection, and finite exact scalar profile model in the previous sharp-four/five tensor package. It proves a sharp method upper at k=6, and a new true ordinary b6 lower bound on any two fixed distinct parallel planes. It does NOT prove that arbitrary two-plane ball-trace stocks obey that upper.

## 1. Additional lower-envelope incidence constraints

For an affine score table of N lines, let u_j(i) be component counts for label i's membership in lowest-j sets and a_j=Σ_i u_j(i)=c_j+j−1, where c_j counts distinct strict rank sets. Work in generic position as previously. A top1-occurring label is monotonically down then up in its depth walk and crosses at most twice at each rank. The number of top1-occurring labels is a_1. Thus there are at most 2a_1 actual rank-j crossings involving one of these labels.

Retain the prior C,E label types:
 - C: no top1, one top2 component and two top3 components;
 - E: three top3 components.
The prior proof explicitly assigns one distinct rank-three hull-label crossing for each C and two for each E, giving C+2E≤2a_1.

Define F to count labels with minimum depth two, exactly two top3 components, and NO simple gap between them (so u_1=u_2=0,u_3=2,g_3=0). Their unique gap must have at least two upsteps and two downsteps before returning to depth two; otherwise it would be simple. At the first depth-two interval at most two downsteps remain. At the last interval at most two upsteps have been processed. Thus the first state is (remaining downsteps, processed upsteps)=(2,0), the last (0,2), and the gap consists exactly of U U D D (U D would return prematurely). Both first-below labels are remaining downsteps and both last-below labels are processed upsteps; each pair contains at least one actual lower-envelope label. Choose one on each side. They are different labels (one down, one up) and cross the owner within the gap, at ranks three or four. This assigns two distinct rank-three/four incidences with top1-occurring labels per F owner.

The following general observation supplies the next charges. If a non-top1 label has minimum depth s>0, and u_j=s+1 for some j>s, then all s gaps between its lowest-j membership components use every crossing with a lower label at a minimum-depth interval as a gap-boundary event: at that minimum, say A downsteps remain and B upsteps have occurred (A+B=s); each later gap requires a remaining downstep and each earlier gap a processed upstep. Equality in their total s forces exactly A later and B earlier gaps, each consuming exactly one of these steps in its respective direction. Thus at least one of the s lower labels at the minimum (an actual lower-envelope label) crosses the owner at rank j, the corresponding gap-boundary exchange.

For K=4 define the integer hull-rank-four charge H(i) by:
 - 1 if min depth is one and u_4=2;
 - 1 if min depth is two and u_4=3;
 - 2 if u_4=4;
 - 0 otherwise.

The first two cases follow from the general observation. In the last case min depth must be three (otherwise the total number of gaps is at most the smaller minimum depth by the same argument). Four components require all four states (3,0),(2,1),(1,2),(0,3) at depth three; the first and last below sets are disjoint down/up labels and each contains a lower-envelope label. Each chosen one supplies a rank-four gap-boundary crossing. Therefore H=ΣH(i)≤2a_1.

The C, E, F and H-positive types are pairwise disjoint. This also follows directly from the complete length-eight path list: C has u-vector (0,1,2,1), E has (0,0,3,1), F has (0,0,2,2) with g_3=0, whereas H-positive types have u4≥2 with the indicated different preceding coordinates. All charged crossings above involve a unique non-top1 owner and a unique top1-occurring label, so charges of different owners never coincide; choices for one owner in the two-charge case are distinct as proved. Consequently the rank-three and rank-four counts together give the additional exact inequality

  **C+2E+2F+H ≤ 4a_1.**

These two new incidence inequalities are ordinary geometric consequences of actual affine line crossing order, not hypothetical polytope constraints.

## 2. Exact fixed-rank-six optimization from the same finite path model

At K=4 there are the same 20 distinct types (u_1..u_4,g_1..g_4) obtained from all 70 paths of four down and four up steps. Define each type's 0/1 indicators C,E,F and integer H exactly as above. For empirical type proportions λ in the simplex, require the SIX inequalities

 Σ λ(g_2−u_1)≤0, Σ λ(g_3−u_2)≤0, Σ λ(g_4−u_3)≤0,
 Σ λ(C+2E−2u_1)≤0, Σ λ(H−2u_1)≤0,
 Σ λ(C+2E+2F+H−4u_1)≤0.

The first three follow from the earlier simple-gap injection; the latter three were just justified. These are necessary for any actual generic affine table. As previously, exact rational optimization need only enumerate vertices of this simplex cut by six halfspaces. At a vertex with positive support size s≤7, at least s−1 linearly independent active inequalities combine with the simplex equation on that support; otherwise a small bidirectional perturbation stays feasible. Enumerate all supports, all s−1 chosen inequalities, and solve the nonsingular systems by exact determinant (fraction-free Bareiss) and Cramer's rule. Check positivity and every inequality. The replay enumerates exactly 657,800 active-support systems, retaining 817 feasible solutions and 335 distinct projected four-vectors.

For rank six, the cumulative component bound proved at all ranks gives a_5/N≤5−Σ_{j=1}^4 a_j/N. Thus for the nonnegative tensor objective we may adjoin to each projected four-vector v its upper fifth coordinate 5−Σ_{j=1}^4 v_j (nonnegative, since the first four sum≤4). This is an affine map, preserving the convex-hull representation. Maximizing the exact five-coordinate bilinear convolution on all ordered pairs of the projected vertices finds the maximum

  **v_1 w_5+v_2 w_4+v_3 w_3+v_4 w_2+v_5 w_1 ≤ 141/25.**

The only maximizing projected pair in this finite necessary-profile relaxation is the common vector (2/5,4/5,9/5,1,1). All inequalities and determinants are exact, and the code directly reports the stated counts and maximum. The vertex enumeration is a complete finite proof of the relaxation's upper bound, not a heuristic profile search. A bilinear objective takes its maximum over the two compact polytopes at a pair of vertices as explained in the earlier proof.

Since c_j≤a_j, for two independent scalar affine rank catalogs on m,l labels respectively the actual product of mixed rank subsets of total cardinality six has size at most (141/25)ml. This is a method-level upper, not a bound on noncatalog physical trace sets. Both group sizes are at least five for these exact formulas; small groups do not change the leading method conclusion.

## 3. The matching actual geometric lower

The prior new quinary period-five weight sequence (0,307,16,229,241)/100 has actual scalar lowest-rank profile (2/5,4/5,9/5,1) at ranks 1..4. The same explicit integer crossing formula shows that for gap d≥5 the crossing rank is d: with weight oscillation 3.07, the strict bounds for interior and exterior offsets apply. Thus rank five has one crossing per label in the limit, and the five-vector is exactly (2/5,4/5,9/5,1,1). The rank calculations are repeated independently in the supplied physical replay.

Use this SAME periodic table on both groups in the earlier exact 3D tensor construction (two orthogonal projected distance catalogs on fixed planes z=0 and z=1; independently chosen squared disk thresholds determine true sphere z and radius). Choose the common rational witness grid and coordinate scale for ranks through five, retaining every requested rank gap. For N labels in each group the true mixed six-trace count is at least their scalar catalog convolution. The normalized leading value is

  2*(2/5)*1 + 2*(4/5)*1 + (9/5)^2 = 141/25.

Therefore for total n=2N,

  **b6 ≥ (141/100)n² − O(n)**

on two fixed distinct parallel planes. Odd n is obtained by appending a sufficiently distant label and all fixed separations by similarity. This improves the preceding true b6 coefficient 11/8. The physical six-trace upper for arbitrary stocks on two plane/sphere surfaces remains the previously proved (9/4)n²+O(n), not 141/100. What is sharp here is the independent scalar tensor method: its k=4,5,6 leading coefficients are now respectively 13/16,11/10,141/100 in n² when groups are balanced.

## 4. Independent exact controls

The new local replay extends the earlier 33 arbitrary/periodic line tables by four specially constructed actual nine-line rational tables. Their owner has prescribed full crossing paths DDUUDDUU, DUDUDUDU, DDUUDUDU and DDDUUUDU; generic exact slopes chosen separately and roots at consecutive integer positions realize these literal paths. Thus the F non-simple gap and all indicated H-positive cases receive explicit nonvacuous tests rather than merely zero counters. The replay finds the actual lower-envelope label at a rational interval witness and verifies its rank-three/four crossing with that owner, exact top1 membership, no duplicated charges and the resulting global counts. It also checks the older simple-gap and C/E charges, all membership component/truncated-path equalities and the exact mixed-profile bounds across every pair of the line tables.

The finite rational profile optimizer is independently executable from a fresh 70-path generator and includes the exact support/active-equation identity check, all six inequalities and projection/convolution. Five new literal rational two-parallel-plane stocks with N=10,20,40,60,80 per group use the same quinary table on both groups; every requested scalar rank set is independently reconstructed from exact finite crossing positions and every true physical six-sphere trace checked at its literal rational center/radius. The largest n=160 stock exhibits 34,347 distinct verified six-traces (an actual lower inventory, not the complete unrestricted stock catalog).

No external packing hypothesis, unrestricted all-r upper, finite H16 resolution, or non-scalar method claim is used.

Exact aggregate:
{
  "A": {
    "stocks": 37,
    "prodChecks": 4107,
    "n": 996,
    "rankTests": 1059568,
    "pairTests": 20048,
    "localChecks": 40096,
    "truncChecks": 996,
    "gapChecks": 278,
    "profileChecks": 259,
    "extraCharges": 164,
    "FCharges": 2,
    "hull4Charges": 14,
    "setsChecked": 176976
  },
  "B": {
    "stocks": 5,
    "n": 420,
    "witnessed": 63679,
    "physicalChecks": 8507500,
    "rankChecks": 114700,
    "rankWitnessChecks": 575600
  },
  "C": {
    "tested": 657800,
    "feasible": 817,
    "vertices": 335,
    "max": "141/25"
  }
}
