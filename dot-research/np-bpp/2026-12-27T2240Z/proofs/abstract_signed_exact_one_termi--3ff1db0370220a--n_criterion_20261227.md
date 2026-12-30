# Signed exact-one terminal projection: support-three Boolean equation classification and iterative local dimension criterion

Formal extension of supplied-reference terminal projection theorem. After that theorem, actual Boolean exact-one directions are precisely:
u∈{0,1}^h, D u=0, E u≤1,
with D integer homogeneous, E nonnegative integral reconstruction of all original flip directions, and actual terminal coordinate left inverse π E=I. This note makes further exact Boolean-specific reductions using mechanically acquired sparse linear consequences. It does NOT preserve whole nonnegative integer cone after Boolean-specific deductions.

## 1. Complete classification of homogeneous integer equations on at most three binary variables

Let nonzero row support size ≤3 with integer coefficients, variables distinct and each in {0,1}. Remove zero coefficients. If all coefficients have the same sign, every variable in support forced0 (includes support size1). For support2 with opposite signs, write α a=β b, α,β positive integers. If α=β, equivalent to equality a=b; otherwise only a=b=0. 

For support3 with mixed signs, multiplying by −1 and renaming puts it uniquely in form
α a=β b+γ c,
positive integers α,β,γ.
If a=0 both heads0. If a=1 the right-hand sum over two binary heads can be β, γ, or β+γ (nonzero case). The three possible nonzero states are:
- (a,b,c)=(1,1,0) iff α=β;
- (1,0,1) iff α=γ;
- (1,1,1) iff α=β+γ.
These exhaust by direct binary states. Since β,γ>0, the last equality cannot coexist with either individual one. If first two both hold, α=β=γ, and the allowed set exactly t_a=t_b+t_c in Boolean variables (owner-sum).
If exactly one individual equality holds, only its paired nonzero state and zero: owner equals matching head, other head forced zero.
If last equality holds, only zero and all-one: all three variables equal.
If none holds, all three zero.

Thus ANY nonzero homogeneous integer equation supported on ≤3 binary variables is exactly equivalent ON THE BOOLEAN DOMAIN to zero pins, equality identifications, or unit owner-sum of the type in previous SCC/DAG cone projection. This includes arbitrary coefficient sizes and signs after clearing denominators. It is not an equivalence over nonnegative real/integer variables in general (e.g. 2a=b over Boolean forces both zero, but not over nonnegative integers). No extrapolation of earlier cone-only theorem without this distinction.

## 2. Mechanical acquisition of sparse actual consequences

Do not restrict to explicit rows of D. For each coordinate subset J of size1,2,3 among current actual terminal coordinates, compute by exact rational Gaussian algebra the subspace
rowspan_Q(D) ∩ span_Q{e_j:j∈J}.
Every vector in it is an actual homogeneous linear consequence of all current D equations, hence valid on every actual Boolean solution. Find a rational basis of this intersection (≤3 vectors), clear denominators to make integer rows, discard zero. There are O(h³) subsets, polynomial acquisition. A basis of each subspace suffices for processing; every processed row has actual support≤3 and its Boolean consequence is certainly valid. No claim of enumerating every arbitrary long sparse relation or solving minimum-weight codeword.

We can alternatively use any explicit sparse rows of D; the stronger rowspace intersection test finds hidden local constraints canceled across large rows without requiring external target. Residual D itself is always retained and subsequently substituted, so neither linear rowspace equivalence nor integer/Boolean consequences beyond the processed relation need be guessed.

## 3. Iterative exact Boolean terminal reduction

At any stage maintain exact representation of original Boolean directions t=E u, current u actual terminal bits, D u=0 all residual integer equations, E nonnegative integer reconstruction, E u≤1 and an actual coordinate projection π with πE=I. Thus the current candidate language is EXACT. Initially obtain this representation from the supplied reference and previous owner-SCC projection theorem.

First apply all obvious Boolean capacity forced zeros: if any column j has E_{ij}≥2, then u_j=0 in every feasible Boolean word, since all terms nonnegative; remove that terminal coordinate and its column from matrices (zero insertion in reconstruction). May also remove exact nonnegative residual-cone inactive terminals by the active LP theorem if desired; they are necessarily zero on Boolean subset. Recompute actual remaining exact language.

Acquire any or all nonzero support≤3 consequences of current D, classify by §1. All such converted constraints are exact on Boolean words satisfying their original equations. Collect forced-zero units, pair equalities and unit owner-sum equations. Apply zero/equality identification and then the previous exact owner-SCC/nonnegative DAG projection theorem to THIS collected unit owner-sum subsystem (carrying zero/equality conditions). That theorem gives an integral nonnegative reconstruction u=F v from its terminal classes plus any residual integer equations of the collected subsystem. Since every desired original Boolean solution satisfies the collected subsystem, projection includes every desired actual word; it may include additional nonnegative points, but these are not accepted without remaining original constraints. 

Substitute into the entire current original D, retaining D F v=0 and any collected-subsystem residual equations if needed. (They are already consequences on actual desired points; keeping explicitly is safe.) Replace reconstruction by E'=E F and capacity by E'v≤1. Exactness:
- Any previous feasible Boolean u belongs to collected subsystem's nonnegative cone, hence uniquely maps to v via its actual terminal restriction; v is Boolean because selected surviving group representatives are actual u bits. All new constraints hold.
- Conversely if v Boolean satisfies ALL current residual equations and E'v≤1, then u=F v is nonnegative integral. Each u coordinate is an actual previous terminal value, hence appears as a row of E' (= previous identity row times F), so the retained complete reconstruction bounds force u_i≤1. Thus u Boolean, and original exact constraints recover. Any collected conditional identifications treated as actual necessary Boolean constraints, not arbitrary integer equalities on unsupported points.

Every primitive projection remains genuine: F has identity on its new terminal representative coordinates, including zero/equality removal (they are subsets of previous actual terminals). The composed E' has an actual original-coordinate left inverse obtained by composing the coordinate selections. Thus no fractions and no fake Boolean readouts. The residual integer lattice under newly imposed Boolean-necessary constraints can be represented primitively, but may be a strict subset of the original nonnegative integer cone lattice due to Boolean-specific classification (explicitly not claimed unchanged).

## 4. Termination and exact local dimension criterion

Whenever at least one nonzero sparse consequence is processed on the current live terminals, either it forces a zero or nontrivial equality, reducing terminal count, or it gives at least one genuine owner-sum on distinct live variables. Apply polynomial SCC/zero closure; if it forces zero or merges, progress; otherwise at least one nontrivial owner has a representative defining row and ceases to be terminal, again reducing count. If other constraints have already rendered the processed consequence taut after projection, they themselves made progress. Thus at most original h proper stages (plus zero/trivial cleanup). Capacity-forced terminal removal also strict count reduction. At each stage, rowspace sparse intersection checks O(h³) exact Gaussian tasks, local SCC projection polynomial, substitution polynomial.

Stop when:
- no residual equation remains nonzero after the current projections; or
- residual nonzero equations persist, but there is no nonzero support≤3 consequence in their real/rational rowspace and no further applied zero reductions.
Second outcome is honest unresolved dense residual, not evidence of infeasibility or exact dimension. Exact representation still valid, affine hull upper bound h−rank D and possible enumeration. No generic guarantee first outcome occurs.

If first outcome, remove any remaining capacity-forced zero terminals (coefficient≥2). Every reconstruction coefficient on surviving terminals then0 or1. Thus E u≤1 is exactly pairwise at-most-one on supports of each reconstruction row, equivalently independent-set language of a mechanically recovered conflict graph H. There are no residual equations. Every single surviving terminal is feasible by coefficient≤1, and origin feasible. Consequently the EXACT Boolean solution affine dimension equals number of surviving terminals (identity readout), and if this number bounded, all solutions can be enumerated on those bits. This is a local combinatorial criterion independent of any generic dimension assumption, stronger than expecting initial residual D=0; many small-support hidden linear relations may be eliminated first. If H has edges, language independent sets not necessarily full cube; affine dimension statement remains exact.

## 5. Explicit bit complexity and scope

At a stage with h current terminals, a unit owner-sum chosen representative DAG yields integer path-count coefficients in F bounded by2^h (paths branch ≤2, acyclic). Zero/equality merges coefficients0/1. Thus multiplying E or D by F increases coefficient bit lengths by at most h+ceil(log2(h+1))+O(1) using exact integer matrix multiplication. At most n stages, h≤n, total coefficient bit growth O(n²+n log n) above their original polynomial-size bit lengths. Sparse rowspace intersection computations use rational Gaussian elimination on these polynomial bit matrices; determinant bounds give polynomial numerator/denominator lengths. Clearing denominators of each basis vector of support≤3 also polynomial. Importantly these possibly larger sparse consequence coefficients are immediately classified into unit owner sums/equalities/zero, not multiplied into the reconstruction maps; original residual D retained and substituted, so no hidden uncontrolled coefficient cascade. All exact arithmetic polynomial in initial matrix representation size.

This is a structural closure/dimension theorem for supplied-reference signed exact-one Boolean systems. The underlying terminal E projection is actual and integral; Boolean-specific reductions preserve exactly Boolean solutions but may remove genuine fractional or integer nonnegative directions. They cannot be used as unconditional lattice equations on the original signed/nonnegative cone. No generic dense residual collapse, bounded dimension, or complexity lower bound. Pure formal mathematics.