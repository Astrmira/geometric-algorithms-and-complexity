# Reservoir absorption and compactification of the finite-rare flexible model

We establish an exact structural reduction for the flexible finite-rare short-row variational model (not unrestricted). Any chosen set of rare types may be removed and absorbed into the low budget while preserving ALL remaining rare types' source energies, by a covariance compression and real energy-flow rerouting. Thus vanishing-height or vanishing-budget rare groups cannot act as a hidden boundary relay that improves the limiting optimum of a fixed-r model.

For each fixed reciprocal n and integer R≥1, the supremum of the flexible-primary positive coefficient over **at most R** finite mesoscopic rare types is attained at a variational optimizer with some 1≤r≤R types having all heights and resource masses strictly positive, and D>0. The normalized coefficient is an algebraic real number (a finite semialgebraic optimization over rational coefficients); this does not give its explicit value, or claim that all R collapse to one.

## 1. Normalized exact model

Use S=sqrt(1−1/n), a_i=h_i/S>0, m_i=P_i h_i, D=1−Σm_i. Divide all energy variables by S. For each rare type let s_i=u_i/S+q_i/S be source, g_i its normalized low delivery, and x_ij normalized signed pair transfer. Write oriented f_(i→j)=max(−x_ij,0), so

    s_i+Σ_j f_(j→i)=g_i+Σ_j f_(i→j),  g_i≥0.

Define normalized pair cost B_ij=(a_i a_j/n)b_ij, B_ii=0, and low charge l_i=n a_i L_i/S. The actual flow caps and low cap become

    f_(i→j) ≤ 2 B_ij/a_i,      g_i ≤ 2 l_i/a_i.            (1)

The donor height a_i appears in the first cap because positive shift is bounded by recipient height and B scales product of both heights. The normalized short matrix is K_ij=n a_i a_j(C_sh)_ij≥0 entrywise. The model normalized covariance after multiplying original Q by n and rescaling low coordinate by1/S and rare by a_i is

    H_00=D²,
    H_0i=Dm_i−l_i,
    H_ij=m_i m_j−B_ij−K_ij,       H≽0.                    (2)

This is an invertible positive diagonal scaling for all positive heights.

Let θ_i=(1/n)Σ_patterns s_pattern j_(pattern,i) be its primary count in units of normalized virtual slots. Source caps satisfy

    0≤u_i/S≤m_i a_i,  0≤q_i/S≤2 a_i θ_i,
    Σ_i θ_i≤n−1.

The last follows each pattern j count≤n−ℓ≤(n−1)ℓ and total missing-slot budget Σ sℓ=n. Also every a_i≤1: since (C_sh)_ii≥Σ s_pattern y_i² and Σ s_pattern≤n, tail mass Jensen yields (C_sh)_ii≥m_i²/n. From H_ii=m_i²−K_ii≥0 we have a_i² m_i²≤m_i²; m_i>0. PSD also implies

    0≤B_ij+K_ij≤2m_i m_j (for i≠j),   0≤l_i≤2D m_i,    (3)

because |H_ij|≤sqrt(H_ii H_jj)≤m_i m_j and similarly |H_0i|≤D m_i. Diagonal K entries≤m_i² separately. All these facts are universal inside this exact model, without limiting height ratios imposed.

## 2. Exact absorption of an arbitrary chosen number of types

Let Z be any subset of rare types to discard and A its complement. Put new low budget

    D'=D+Σ_(z∈Z) m_z.

On every actual short pattern retain the same row coefficient and missing-slot count ℓ, keep only j_i,y_i for i∈A, treating discarded primary slots as low slots and discarded rare tail masses as low tail. This preserves all capacity, counts, retained type budgets and actual retained short interaction matrix entries exactly. Keep retained P_i,h_i, raw-tail/short positive source components, and B_ij for i,j∈A. 

Compress the original PSD matrix (2) by merging the low coordinate and all Z rare coordinates: test that entire block with one common coefficient, and keep the individual retained A coordinates. Its new reservoir diagonal is

    D'² − 2Σ_(z∈Z) l_z − Σ_(z,z'∈Z)(B_zz'+K_zz') ≤ D'².

Raise it to D'² by adding a nonnegative diagonal, preserving PSD. Its reservoir-to-retained mixed entry is

    D' m_i−l_i',   l_i'=l_i+Σ_(z∈Z)(B_iz+K_iz)≥0.

The retained rare block is unchanged. Thus the exact covariance requirement for the new smaller model is satisfied, with new low interaction charge l_i'.

It remains to preserve actual energy conservation and caps. The original nonnegative normalized pair flow with sources s_i and demand sinks g_i is finite. Decompose it into directed source-to-sink paths and cycles, and remove cycles. Remove all paths originating at Z sources. For each remaining path (origin active), if it ever enters Z, truncate it at the first entry, reinterpreting its truncated last edge as new low delivery from the immediately preceding active vertex. Otherwise keep the whole path ending in its original active low delivery. All retained source energies s_i are preserved EXACTLY by this operation. No retained original pair edge usage increases, so the pair capacities (1) remain valid. If opposite subflows were to arise, cancel them (original net direction was already unique per pair). The new low delivery at retained i is at most its original g_i plus total original outgoing f_(i→z) for z∈Z. Therefore

    a_i g_i'/2 ≤ l_i+Σ_(z∈Z) B_iz ≤ l_i'.

Thus the new low cap holds, sources and new sinks conserve on retained network, and all new covariance and short physical pattern constraints have been verified. This is a feasible smaller model with objective Σ_(i∈A) s_i. It is physically realizable as a coefficient via the previously proved strict density and construction. No claim that directly deleting columns from an arbitrary original array preserves real fairness is made; this is an exact transformation of the already-proved variational model.

## 3. Boundary groups carry vanishing source

For any subset Z with all a_i≤η, its total source is at most

    Σ_(i∈Z) s_i ≤ η[Σ m_i+2Σ θ_i] ≤ η(2n−1).

Hence at fixed n all vanishing-height types carry vanishing source energy, no matter how large their original P_i=m_i/(S a_i) or their relay usage may become.

For a subset Z with min a_i≥η>0 but total m_Z=Σ_(i∈Z)m_i small, sum the exact flow conservation over Z. Internal flows cancel, incoming from outside is nonnegative, so

    Σ_(i∈Z)s_i ≤Σ_(i∈Z)g_i +Σ_(i∈Z,j notin Z) f_(i→j)
              ≤ (4/η) m_Z[D+Σ_(j notin Z)m_j]
              ≤ 4m_Z/η,

using (1),(3) on each outgoing edge and low sink. Thus even if tiny-budget types had many potentially high short-primary gains, they cannot realize finite source delivery at a nonvanishing height. This is precisely where actual fairness/transfer capacity is needed, and is not implied by the short virtual moment alone.

Combine these bounds: along a sequence with fixed number r, take coordinatewise limits of m_i,a_i in compact [0,1]. Remove every type whose a limit is zero, and every other type whose m limit is zero. Their summed source tends to zero (finite types ensure the other heights bounded below). The exact absorption transformation of section 2 discards only this vanishing energy; all active source is preserved, and remaining parameters are bounded away from the m,a boundaries. In particular the apparent boundary strategy of routing energy through very small-height groups cannot exceed the optimum of a reduced model: a zero-height group with substantial resource simply becomes legitimate extra low budget, and still costs actual PSD charge when reached by active flow.

## 4. Compact optimizer for fixed rare-type bound

Fix R≥1 and maximize normalized positive model objective over r≤R. It is bounded (e.g. source cap Σs≤2n−1), and positive by the actual one-rare construction. Choose a maximizing sequence, take a subsequence with fixed r, and use the above boundary absorption. At least one retained type remains: removing all would imply objective→0. After relabeling, active a_i,m_i are bounded away from zero and above by one. Thus P_i=m_i/(S a_i), h_i=S a_i also bounded positive; D∈[0,1]. 

Short pattern canonicalization allows at most a fixed finite number of (ℓ,j) for this n and r, at most binom(n+r,r+1); use zero coefficients for absent shapes. Each pattern s≤n and tail vector lives in compact simplex. This follows after reservoir absorption too, by merging identical new shapes using their conditional mean and PSD improvement. All source and flow variables are bounded by caps and (3), because active a_i bounded below. Covariance, capacity, matching and conservation constraints are continuous closed conditions on these bounded remaining variables. Take a compact subsequence to obtain an attained variational optimizer with r'≤R positive m_i,h_i. If D=0 at limit, (3) forces l_i=0 and hence g_i=0, objective0, contradiction. Therefore D>0 at positive optimum. Some covariance inequalities or pattern slack may be equalities; the exact physical strict density result proves its coefficient is attained as a supremum of actual physical sequences, not necessarily by a single finite strict array at that endpoint.

The normalized model uses only rational constants for fixed n after S factors removed: a_i,m_i,D, s, y, B,l, normalized u,q,flow variables, with polynomial inequalities after multiplying cap (1) by positive a_i. The short block K is polynomial with rational a0=1/n; PSD is equivalent to nonnegativity of all principal minors. The finite union over pattern sets and r≤R is semialgebraic over rationals, as is its projected objective range. By real closed field quantifier elimination its bounded maximum (or supremum) is algebraic. Multiply by algebraic S for the unnormalized coefficient. This proves computability in principle, not practical complexity: quantifier elimination can be enormously expensive.

## 5. Scope and remaining multi-height question

The theorem eliminates a substantial family of possible boundary mechanisms and shows that to exceed the homogeneous one-rare exact coefficient in a FIXED-r finite-rare flexible model, an attained optimizing model with genuinely distinct, nonzero active heights and masses must exist (possibly with nontrivial rare transfer). A very-small-height relay or a zero-budget tall rare group cannot hide a finite gain. This is stronger than simply observing no numerical counterexample near finite parameter interiors.

It does not imply a uniform bound on the number r needed for the unrestricted optimum, nor does it prove the original unrestricted optimum is inside the flexible architecture. A sequence with growing numbers of active types, and entirely different nonpure or infinite-scale mechanisms outside this exact model, is not covered by the fixed-R compactness result.

