# Exact Walsh period quotient of ordinary parity profiles

An exact deterministic conditional query algorithm for the actual supplied graphic parity-flow chart. Unlike earlier star, hub, or residual-flow sufficient repair classes, this enumerates only the rank of distinguishable scaled-flow inputs, not the ordinary graph cycle rank or individual ordinary residues. No generic small rank is asserted.

## 1. Exact parity profiles and scaled integral flow

Let ordinary directed arcs have nonnegative integer bounds U_e; doubled directed arcs have even bounds 2K_e and require even flow. Fix actual integer divergence d, using a signed vertex-arc incidence matrix B (outgoing +1, incoming -1). Remove zero-capacity arcs. Write each ordinary count x_e uniquely as

    x_e = 2 y_e + p_e, p_e in {0,1}.

The actual scaled ordinary integer bound is 0<=y_e<=floor((U_e-p_e)/2); it is nonnegative because each remaining U_e>=1. Write doubled count 2q_e, 0<=q_e<=K_e. Original divergence holds exactly iff

    B_O p = d mod 2,
    B_O y + B_D q = (d-B_O p)/2.

The first equation is a GF2 linear system (written with residues); solve mechanically. Inconsistency proves exact original infeasibility. Otherwise obtain an affine parametrization on the FULL Boolean parameter cube t in GF2^h,

    p_e(t)=a_e + ell_e dot t mod2,

where the a_e are constants, ell_e actual distinct or repeated homogeneous linear readouts, and the chart t maps bijectively onto all feasible ordinary parity profiles. For an odd U_e, its scaled upper bound equals (U_e-1)/2 independently of p_e. For even U_e, its scaled upper bound equals U_e/2-p_e. Thus for fixed t the scaled true problem is an ordinary bounded integer network flow with actual integer RHS (d-B_O p(t))/2 and integer upper bounds; integral feasibility and backfill are polynomial in original bit lengths. No unit-capacity expansion is needed. The uncompressed algorithm has 2^h profiles.

## 2. Exact period subgroup and mechanical acquisition

Write the Boolean readout as an integer function on the cube:

    p_e(t) = [1 - (-1)^{a_e} chi_{ell_e}(t)]/2,
    chi_l(t)=(-1)^{l dot t}.

For each distinct normal l define an integer divergence-vector coefficient

    C_l = sum_{e ordinary: ell_e=l} (-1)^{a_e} B_e.

Then the full integer divergence tuple is

    B_O p(t) = (sum_e B_e)/2 - (sum_l C_l chi_l(t))/2.

The constant l=0 term may be merged into the affine constant. All actual directions are accounted, with signs and parallel arcs preserved. Define W as the GF2 span of:
- every nonzero l for which C_l is a nonzero VECTOR;
- every nonzero ell_e on a remaining even-capacity ordinary arc.

These are exactly the data-varying characters in the scaled-flow input tuple, which comprises the full RHS vector and every arc's individual scaled bound. Let r=dim W. Compute the coefficients by exact integer sums and rank by GF2 elimination. The common global period subgroup of this tuple is exactly W^perp:

If a shift u is orthogonal to W, every nonconstant retained character and every nonconstant even bound readout is unchanged, so the full tuple is identical at t and t+u for all t. Conversely, if the full tuple is unchanged for ALL t, then each even-capacity readout is unchanged, forcing ell_e dot u=0 for those normals; and uniqueness of the vector-valued Walsh expansion (apply orthogonality character by character on the full cube) gives C_l [chi_l(u)-1]=0 for every l. For C_l nonzero, chi_l(u)=1, hence l dot u=0. Thus u lies in W^perp. This is a global translation-period statement, not a claim different quotient classes always give different tuples at particular t.

Select any actual independent basis w_1,...,w_r of W. Enumerate its evaluations b in GF2^r, solving w_i dot t=b_i for one canonical t per class. All b occur because the w_i are independent. Equal evaluations ensure identical RHS and arc bounds. Solve the exact integral scaled flow on each actual representative. If feasible, decode ordinary counts 2y+p and doubled 2q, verify original divergence and capacities, and backfill the original supplied menu. If every class is infeasible, no original parity profile could work. This gives exact deterministic 2^r poly(bit size) time, polynomial for logarithmic r and quasipolynomial for r=O(log^2 input length). No assumption about source target or enumerating raw cycles. No universal rank bound.

One can additionally deduplicate coincident full input tuples across representatives, but r is mechanically acquired before such enumeration. The proof uses the actual signed incidence coefficients, not merely unweighted cycle support; opposite offsets can cancel or reinforce.

## 3. Strict growing connected odd-capacity cancellation control

Take k>=2 vertex-disjoint ordinary even cycles of arbitrary even length at least4, each consistently bipartite with all arcs oriented from its L to its R vertices. Every ordinary capacity is positive odd (capacity1 suffices). Join successive blocks by one doubled directed arc of capacity2, endpoints distinct across blocks, so the complete graph is connected; all directions and actual arc IDs proper. Set d(v)=+1 at every L and -1 at every R, and optionally add the integer divergence of a chosen doubled count2 on every connector. This preserves every ordinary parity equation, since connector contributions are even. The parity system on each cycle requires its two incident ordinary residues to sum to 1 mod2. Exactly two alternating residue words exist per cycle. Choosing between them is one free independent GF2 bit, so h=k grows arbitrarily; each ordinary vertex has exactly one selected residue in either phase. Hence the integer vector B_O p is the fixed +1/-1 bipartition demand, for EVERY combination. There are no even ordinary capacities. Therefore every nonconstant aggregate C_l is zero and r=0. One scaled network query suffices, with actual connector counts (even chosen as above) and zero scaled ordinary counts demonstrating exact feasibility. This is a nonzero-divergence, nonconstant-residue cancellation family on connected complete charts, not merely the all-zero residue phase.

The strictness is h versus exact tuple period rank r; it does not establish a separation from other specialized algorithms, nor a highgirth native incidence inventory. General parity-flow hardness remains compatible because r can grow linearly. In particular, isolated high-degree or dense ordinary graph cycles need not exhibit cancellation. The theorem applies only after actual supplied graphic chart and signed direction verification.
