# Mechanical actual discrepancy rank and exact restoration of a deleted incidence relaxation

2026-12-28 C7. Exact upgrade of the actual factor-incidence owner-local edge-copy relaxation, not merely a near/paid-owner result. Computes affine hull of true attainable COPY DISCREPANCIES by exact separable linear optimization, then reattaches only an injective set of discrepancy coordinates. Conditional on measured small rank and previous complete explicit/aggregate menus. No generic small rank, factor topology, or arbitrary raw solver.

## 1. Actual feasible relaxation and exact discrepancy coordinates

Use prior verified actual original owner-factor partition (or exact overlapping row cover), chosen necessary class literal bank preserving every true exact target, shared boundary classes and disjoint private interiors, complete true local exact-one menu for each factor with actual private witness. Let F be the actual factor-incidence graph. Fix any edge deletion set E' with certified retained graph F−E' of width w. For each deleted incidence e=(B,c), factor B's full local menu uses its own local bit beta_e for c, independent of the one global shared class bit b_c. Retained incidence bits must agree. Let Z be the finite nonempty set of feasible relaxed assignments of GLOBAL shared bits plus all FULL factor menu patterns (private witness choices do not affect discrepancies).

For each z∈Z define

    delta_e(z)=b_c−beta_e ∈ {-1,0,1}, e=(B,c)∈E'.

Write m=|E'|, D={delta(z):z∈Z}⊆{-1,0,1}^m. If original exact target exists, its class assignment and matching local patterns induce z with delta=0. Conversely if any feasible relaxed z has delta=0, all local boundary assignments agree with original global phases, so actual private witnesses jointly backfill a true original exact word. Even if row owners overlap, every actual row covered, each private label confined to one factor, shared labels global; all original rows exact. Thus true exact feasibility iff 0∈D. No assumption legal near word, objective gap, or affine closure suffices in itself.

If relaxation empty, exact NO already. An isolated global shared vertex still has a freely chosen bit in Z (or its verified constant if represented as such), so its discrepancies are accounted. No missed incidence coordinates.

## 2. Exact optimization oracle on actual finite discrepancy set

For any rational vector mu∈Q^m,

    mu·delta = sum_shared c (sum_{e=(B,c)∈E'} mu_e) b_c
                 − sum_B sum_{e=(B,c)∈E'} mu_e beta_e.              (1)

This is a separable shared-vertex/factor contribution on the retained graph, despite discrepancies involving deleted edges. Hence prior exact incidence-state DP optimizes it without reattaching edges.

For explicit complete factor menu, active factor state is full local pattern, add its second term at factor forget. For verified finite commutative aggregate menu, use previous partial retained product DP. For each B, deleted-copy fold stores minimum attained sum −mu_e beta_e per reachable deleted contribution product plus a predecessor witness. Adding one deleted bit tries 0/1 and keeps optimum for each product; future cost additive and acceptance depends only on combined product. At factor forget choose accepted deleted product minimizing its local cost. Shared class forget adds first term in (1). Child costs add at join, disjoint forgotten vertex sets; each term counted once. Reconstruct actual optimizing full z, hence actual delta witness. Maximize by negating mu. Negative costs harmless; rational comparisons exact. This is the same separable optimizer as prior signed selected-incidence legal minimization, with arbitrary mu rather than one fixed actual weight.

Input objective rational bit lengths polynomial imply exact DP arithmetic polynomial bits: clear common denominator of mu, objective sums at most m bounded integer coefficients in absolute value; each term once. For finite commutative monoid K=max(2, max state size) or explicit full menu domain bound K, runtime K^O(w+1) poly(input, mu bits, witness output). No arbitrary weighted high-rank deleted-code oracle assumed (ordinary small state suffices).

## 3. Deterministic affine hull acquisition without enumerating Z

Obtain one actual feasible relaxed assignment by zero objective; let delta0∈D. Maintain a rational direction space V spanned by collected witnessed differences delta−delta0. Initially V={0}. Compute a basis of V^perp over Q by Gaussian elimination. For each basis functional mu of V^perp, minimize and maximize (1) over all feasible relaxed z. Every collected point has value mu·delta0. If either optimum differs from this value, take its actual optimizing delta witness and add delta−delta0 to V: it is outside V because mu vanishes on V but not on this difference.

Repeat until all annihilator basis directions have both optimum values exactly mu·delta0. At termination every actual delta differs from delta0 by a vector annihilating all V^perp, hence belongs to delta0+V. Conversely all collected points are actual feasible discrepancies, so delta0+V is exactly aff(D). Dimension k of V is measured (not guessed). At most m independent direction additions, O(m^2) exact DP optimizations overall plus polynomial Gaussian steps. All stored discrepancy differences have entries in {-2,-1,0,1,2}. Standard exact determinant/minor bounds on such integer matrices imply rational Gaussian annihilator bases of polynomial bit length in m (numerators/denominators of minors bounded by (2 sqrt(m))^m), so no exponentially growing oracle coefficient representation. Actual optimum values/witnesses certified by exact DP, not numerical separation.

If 0∉delta0+V, conclude exact NO: all attainable discrepancies lie in this affine hull and exact would require zero. This is a necessary actual certificate, not merely a probabilistic bound. If 0 in affine hull, it follows aff(D)=V (a linear subspace), but this by itself does NOT imply attainable zero or even 0∈conv(D). Continue.

## 4. Exact coordinate reattachment

Choose k coordinates J⊆E' so coordinate projection p_J:V→Q^J is injective. Given basis column matrix for V of rank k, choose k linearly independent rows by Gaussian pivots; square submatrix nonsingular, hence projection injective. For k=0, J empty and V={0}.

Reattach precisely the original factor-incidence equality edges e in J (require the local copy phase now agrees with global shared c). Treat them as retained constraints; previous copied incidences outside J remain independently local. This new relaxation's feasible states correspond exactly to old z∈Z with delta_e=0 for e∈J, since full local menus unchanged and only those consistency constraints added. Hence for any new feasible state its old full discrepancy belongs to V and p_J(delta)=0; injectivity forces delta=0 on EVERY deleted incidence, including those still not reattached. Its actual backfill is a true exact original word. Conversely any original exact target satisfies the additional equalities. Thus solving this selectively reattached graph gives exact feasibility decision and exact physical witness, not just legal near.

How to retain width complexity: start the given tree decomposition of F−E'. For each e=(B,c)∈J, add only its BOOLEAN shared-class vertex c to EVERY bag. The factor vertex B was already present somewhere, so new edge covered. Shared c's bags now all connected; other vertex bag subtrees unchanged. At most k distinct new Boolean vertices per bag. Factor vertices per bag do not increase (still at most w+1), and original bag Boolean vertices at most w+1. New width at most w+k, but more precisely domain-state bound only multiplies by 2^k, not K^k. Reconvert to nice decomposition without increasing these per-bag factor/class count bounds. For explicit menu DP check reattached binary edge compatibilities. For aggregate DP process these now-retained incidence contributions at their unique edge introductions and recompute deleted fold with the remaining omitted labels. Exact complete menus unchanged. No arbitrary large-arity expansion into primal clique.

Thus reattachment runtime 2^O(k) K^O(w+1) poly(input, witness cost), with acquisition O(m^2) times original exact DP cost. For fixed w, K polynomial in N, whole actual input polynomial in N, and measured k=O(log N), this is deterministic polynomial EXACT solver (no fixedgap promise needed). Even for arbitrary w,k, this is the measured complexity statement. If k large, no efficient claim. If m zero, acquired rank zero and retained solution already exact.

No need preserve legal approximate objective during acquisition: zero discrepancy gives all original row counts1 and automatically exact legal W=N/3. Original exact targets survive initial necessary class representation and every successive constraint; no existence-only pins or heuristic class exclusions. Always independently check all original physical row sums on returned exact witness.

## 5. Scope and boundary

The hull is of actual feasible retained assignments including true local menu constraints, not of an arbitrary raw linear relaxation; exact repeated min/max witness acquisition is essential. Small discrepancy rank may occur despite many removed incidences, but is not implied by deletion payment, excluded-minor topology, aggregate state size, or highgirth. Prior owner-weight near method remains valuable if k is large. This is separate from the convex-hull question 0∈conv(D): affine membership only triggers coordinate reattachment, not immediate feasibility. Further convex face restriction could reduce rank but requires separate exact oracle/bit proof; none claimed here.

No generic arbitrary-factor acquisition, no general NP/SAT solver, no new raw stock. Independent audit requested.
