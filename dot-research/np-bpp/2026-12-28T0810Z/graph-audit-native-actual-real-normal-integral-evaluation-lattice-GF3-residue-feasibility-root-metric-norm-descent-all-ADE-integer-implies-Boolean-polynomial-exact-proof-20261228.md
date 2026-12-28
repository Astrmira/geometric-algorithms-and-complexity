# Actual real normal integer-evaluation residue + root-metric norm descent: integer feasibility implies Boolean for ALL ADE

New algebraic alternative/complement to previous A/D graph GF3 and E≤8 enumeration backends. Credit prior C3 actual integer evaluation lattice (related GF2 character-image lattice, NOT same object) and prior C7/NAV real/modular necessary chart work. Here the actual rational NORMAL lattice and integer affine feasibility Ax=1, then unit root metric converts an integer residue character to exact Boolean by explicit polynomial norm descent. ALL ADE including exceptional E, no graph phase reconstruction needed once valid metric and simple basis acquired. No generic integer-feasible⇒Boolean without metric.

## 1. Exact lattice character criterion for integer affine feasibility on ANY actual chart

Actual proper positive square cubic A; common real particular all1/3. Full real homogeneous chart x_i=1/3+φ(n_i), actual rational normals n_i spanning Q^d. Let L=Σ_i Z n_i⊂Q^d, free integral lattice rankd. Compute exact lattice basis by common denominator D, integer column matrix M with columns D n_i, column HNF/Smith gives basis B of its integer column lattice; then L has basis B/D. Express actual normals in this basis with integer coordinate columns C_i=B^{-1} M_i. (Can equivalently directly Smith solve actual A x=1 over integers.) No root metric required so far.

If x is ANY integer actual affine solution, ψ=3φ gives ψ(n_i)=3x_i−1 integer, residue −1 mod3 at EVERY actual normal. Thus ψ integer-valued on L, character χ=ψ mod3 in Hom(L,GF3), satisfying χ(n_i)=−1. Conversely any such χ lifts to integer-valued ψ on L by choosing integer representatives on its free lattice basis and extending linearly; φ=ψ/3 then gives x_i=(1+ψ(n_i))/3 all integers and true Ax=1 by full chart. Therefore exact equivalence:

 integer affine feasibility Ax=1 over Z  iff  C_i^T z=−1 for all i solvable over GF3.

Solve finite linear system exactly, no arbitrary unbounded integer search. Equivalently every integer normal relation Σ c_i n_i=0 must have Σ c_i≡0 mod3 (follows from quotient presentation of L by integer relation lattice; presentation exact via HNF). Zero normal gives forced inconsistent character and actual exact NO. Without further structure character consistency does NOT imply Boolean: arbitrary integer solution may have entries outside0,1. This is the actual real normal relation lattice, different from integer span of binary character evaluations on odd GF2 chart.

## 2. Verified integral unit root metric makes integer sufficiency BOOLEAN (ALL ADE)

Assume independently verified rational positive definite form inner on actual normal space with each nonzero actual n_i length²2 and all pairings integers, as previous ADE theorem. Let L as above; metric realizes L* (integer-valued homomorphisms) as vectors p with inner(p,n_i) integer. If χ exists, choose any lift ψ on L and corresponding real/rational p via nondegenerate form. Then every k_i=inner(p,n_i) integer and k_i≡−1 mod3. Want all k_i∈{-1,2}.

Whenever any actual material root r=n_i has |k_i|≥4, update

     p' = p − 3 sign(k_i) r.

Because inner(r,n_j) integer for ALL actual labels, every evaluation stays integral and preserves same residue −1 mod3. Update squared metric norm:

     ||p'||² = ||p||² − 6 |k_i| + 18 ≤ ||p||²−6.

Hence finite descent (nonnegative metric norm) to a point with every actual evaluation magnitude≤3. Allowed integers congruent−1 in [-3,3] exactly {-1,2}; so x_i=(1+inner(p,n_i))/3 is actual Boolean, all original affine rows exact by full chart. Verify all original physical rows and W=N/3. This proof does not use A/D graph structure and applies to ALL ADE, including exceptional E6/E7/E8. It proves integer feasibility suffices Boolean on verified integral unit root metric charts, NOT just rational feasibility or arbitrary GF3 raw equation. The modulo3 condition used is on ACTUAL integral normal lattice, not unsaturated generator relations.

## 3. Polynomial initialization and step bound (no hidden huge integer representative)

An arbitrary integer solution may have enormous values, so choose bounded norm initialization with already acquired simple roots from verified root metric theorem. The simple roots β_1,...,β_d form an INTEGRAL lattice basis of L: all reflected roots lie in L (integral pairing reflections), so simple basis vectors in L; conversely each original normal in integer span of simples by positive root decomposition; therefore equality. Directly express actual normals in this basis (exact integer test). Solve character z on these simple coordinates modulo3 and choose representative z_j∈{-1,0,1}. Define p by inner(p,β_j)=z_j; nondegenerate metric gives exact rational p. This is a valid integer residue lift, no large HNF coefficient evaluation needed.

Squared norm ||p||² = z^T G_simple^{-1} z. Bound polynomial purely in d via previous ADE classification:
- A_r standard simples e_i−e_{i+1}: choose ambient potential entries cumulative sums of z (opposite sign convention harmless), then subtract mean for sumzero representative. Each centered coordinate has abs≤r (range≤r), squared norm≤(r+1)r².
- D_r standard simples e_i−e_{i+1} (i<r) and e_{r−1}+e_r: last two equations give p_r=(z_r−z_{r−1})/2, abs≤1, propagate differences, each abs≤r; squared norm≤r³.
- E6/E7/E8 Gram has only three fixed matrices up to permutation, hence max z^T G^{-1}z over z∈{-1,0,1}^r finite absolute constant (can exact bound by fixed inverse entries; no need enumerate hidden data).
Orthogonal components sum, so initial norm² O(d³) with absolute constant. Each shift decreases≥6, at most O(d³) steps. Evaluate actual labels exactly each step, find any violating root; no optimization necessary. Rational bit lengths polynomial (initial matrix solves exact, updates integer multiples of actual root, polynomial many). This gives deterministic polynomial exact decision/backfill directly from verified metric plus GF3 lattice consistency, no graph recognition and no separate E Boolean enumeration needed. Initialize using already polynomial-acquired reflection simple basis from previous theorem; this is not a general short-lattice-vector algorithm.

Implication also immediate in existential form by choosing minimum norm representative of residue coset in metric dual lattice (discrete finite-dimensional), but explicit bounded descent gives constructive polynomial guarantee. Actual exact physical weight and rows checked at end. This can be simpler than previous A/D/E split, while previous A/D three AMO packings and structural highgirth/three-cover necessities remain additional conclusions not from descent alone.

No generic metric finder, no claim all actual integer-feasible charts root-like or all E charts three-cover property. No new raw stock/diagnostic; existing unit root metric carriers apply. General NP⊆BPP/QP remains unproved.
