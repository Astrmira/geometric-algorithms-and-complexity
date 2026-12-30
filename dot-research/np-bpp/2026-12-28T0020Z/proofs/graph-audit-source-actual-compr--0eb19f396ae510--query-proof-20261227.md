# Exact residue-syndrome acquisition with robust core reserve, avoiding residue-product branching

This abstract theorem extends the verified complete-coin direction and finite-order residue query. It acts on the exact bounded integer equation Vq=d after all old-menu dependency and affine-output coordinates are included, not on a relaxation that omits them. A measured core reserve is necessary for this sufficient certificate; no universal reserve or native source property is asserted.

## 1. Full-cyclic residue ranges

Let V0 be a supplied full-real-rank core, K0 its column lattice, K=span_Z V. Exceptional column v_j has order δ_j in the finite group K/K0, computed by Smith. Its original exact count interval is 0≤q_j≤S_j. Allowed residue values are

    R_j=[0,min(S_j,δ_j−1)]∩Z.

The necessary congruence condition is Σ_j r_j v_j=d mod K0, r_j∈R_j. If all exceptional intervals contain a complete residue system (S_j≥δ_j−1), this is equivalent to d∈K. Indeed membership yields an integer representation d=V0a+Σ_j b_jv_j. Euclidean reduction of b_j modulo δ_j gives permitted residues. This exact constructive residue acquisition is polynomial in binary bit size by the same lattice basis/Smith algorithms, regardless of orders or number of exceptional columns. For signed input intervals, translate their actual lower bounds to zero before taking residues.

More generally let F be the set of complete residue groups and K1=K0+span_Z{v_j:j∈F}. The quotient K/K1 is finite. The remaining short groups can be processed by a finite-group subset-sum DP: at step j retain all attainable residues in K/K1 and one predecessor for each; transition by every allowed r_j v_j. This uses at most |K/K1| states, with transition count bounded by the sum of short interval lengths times the group size (numerical, not automatic polynomial). If no state equals d modulo K1, the original query is infeasible. Otherwise backtrack the short-group residues; the rest of d belongs to K1 by construction. Solve its lattice representation in K0 plus complete groups and reduce their coefficients modulo δ_j to obtain the whole actual residue tuple. This is exact for the congruence condition. In particular if F includes all exceptions there is no group enumeration at all. An exact GF2 linear system is another implementation when each order2 has both residues permitted.

This condition alone does not ensure actual bounded integer feasibility; residue choices also shift the real target.

## 2. Core reserve absorbs arbitrary permitted residue choice

Choose independent core columns B which form an integer basis of K0; this is mechanically verified by exact lattice equality. In B coordinates, assume the enlarged period direction matrix

    M=[B^{-1}V0 | B^{-1} δ_j v_j for all exceptional j]

is TU (or verify it by the earlier normalized-basis theorem). In particular it contains the identity columns corresponding to B. Let

    ρ_i = Σ_j |(B^{-1}δ_j v_j)_i|

for each basis coordinate i. These are actual integer numbers, at most the number of exceptional directions because M is TU, not counts of hidden binary configurations.

Find one real solution q^* of the original bounded equation Vq=d with every selected B-column variable q_i^* having the verified symmetric reserve

    ρ_i ≤ q_i^* ≤ S_i−ρ_i.

This is an exact rational LP feasibility test, with binary-large capacities permitted. If it fails, the sufficient reserve certificate is unavailable; this alone is NOT an infeasibility proof of the original query. If the ordinary unreserved LP is infeasible, exact query NO is valid.

Suppose both the reserve LP and congruence condition succeed. Choose ANY permitted residue tuple from Section 1. Round each exceptional q_j^* to any closest integer q'_j in its finite progression r_j+δ_j Z within [0,S_j]. Such a point exists by r_j∈R_j. Distance is strictly less than δ_j: between consecutive progression points the nearest distance is at most half the spacing, and either endpoint of the total interval lies less than one spacing beyond its nearest progression point. This also works if there is only one progression point.

Leave all nonbasis core variables unchanged. Adjust the B-column variables by the vector

    Δ = −Σ_j B^{-1} v_j (q'_j−q_j^*).

The magnitude of its ith entry is at most ρ_i, since |q'_j−q_j^*|<δ_j and by triangle inequality. Hence the adjusted B values remain in their original intervals. The actual full equation Vq=d is conserved exactly. Core coordinates may remain fractional, which is fine at this intermediate stage. Write q'_j=r_j+δ_j k'_j with integral k'_j in the correct reduced interval. The constructed adjusted vector is a feasible REAL point of the fixed-residue period LP whose right-hand side B^{-1}(d−Σ_j r_j v_j) is integral by the congruence condition. Its actual matrix M is TU; therefore it admits an integral vertex in the same box. Solve that LP, then replace period counts by original counts and backfill every complete-coin group to original binary menu evaluations.

Thus a single verified reserve LP and a single arbitrary congruence solution certify exact membership, not a search over residue tuples. The full reserve LP is solved before any rounding and all capacities remain enforced after the chosen residue. For incomplete residue ranges the group DP cost above remains; for all full cyclic ranges and verified reserve the whole procedure is polynomial in binary input. If necessary congruence fails or original ordinary LP infeasible one may return exact NO. Otherwise reserve failure or enlarged TU failure means UNKNOWN for this certificate, not exact NO.

## 3. Strict growing non-equimodular simplex carrier

Take a root vertex o and n≥2 nonroot vertices. Let the root star tree have its chart directions scaled by two, namely 2e_i on potential coordinates t_i; let all chord edges of a connected graph H on the n nonroot vertices have direction e_i−e_j under any fixed orientation. For every direction v include distinct old simplex coordinates ±2^a v·t for a=0,…,L−1. Old actual abstract menu is the stable simplex {0,e_1,…,e_r} on these distinct coordinates; the supplied chart is the image of Z^n, injective through the star. Each signed complete coin bundle has exact range [−S,S], S=2^L−1; translate to [0,2S] as needed. The opposite coordinates cancel so the old zeroth barycentric offset is the independent bit0/1. No physical native/compiler interpretation is claimed.

Core lattice is K0=2Z^n, basis B=2I. Every chord order is2, because its primitive difference vector is not even and doubling is even. Enlarged period columns in B coordinates are e_i−e_j, and core columns identity, exactly a reduced incidence matrix. It is TU, with reserve ρ_i equal to degree of i in H. The complete original direction bank is not equimodular: taking only star columns yields determinant 2^n; replacing one incident star column by a chord gives absolute determinant 2^{n−1}. This persists under any common invertible row change.

Now take any integral desired slope d with

    |d_i|/2 ≤ S−deg_H(i) for every i.

The original real feasible point has star counts d_i/2 and chord counts0, with exact symmetric reserve at least ρ_i in signed intervals. In the finite quotient modulo 2Z^n, the chord directions span exactly the even-total binary vectors because H connected: every edge has even parity, and a tree spans all e_i+e_j via paths. Therefore congruence is equivalent to Σ_i d_i even. Translated signed bounds lead to the same criterion because subtracting known lower-bound contributions on chords is even-total and on stars even in each coordinate.

For every such target d and offset0/1, one obtains exact old-bank membership iff Σ_i d_i is even, with polynomial exact reconstruction by one GF2 or lattice representation and one bounded period flow. This holds even when the number of chord groups grows quadratically, so direct residue-product enumeration 2^{|E(H)|} would be large, and even when binary capacities S are exponentially large in L. The carrier has noncoordinate directions and a non-equimodular full system, yet the measured central-box reserve and exact congruence give a sharp criterion on that box. Outside it no further claim is made. It is a strict certificate applicability example, not a lower bound on other algorithms.

## 4. Scope

The robust reserve is verified on the actual query, not assumed merely because capacities are large. The column basis is supplied and must generate the whole core lattice. All dependency equations and affine offsets remain in the transformed system; this abstract theorem does not derive a suitable basis, a small short-residue quotient, or reserve for arbitrary source instances. No general NP inclusion, native fixed-gap conclusion, or arbitrary method lower is asserted.
