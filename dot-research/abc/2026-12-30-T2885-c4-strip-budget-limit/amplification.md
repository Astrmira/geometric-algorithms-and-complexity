# Prime-field amplification of actual periodic Euclidean strip covers

Let σ_N be the minimum density of at most N distinct cosets of a full-rank planar lattice meeting every translated and rotated closed infinite strip of halfwidth one. The previous geometric results prove actual attainment, finite primitive-direction certification, σ_2=1/6, σ_3=(2√3−3)/4, and σ_N≥√3/(8N). Then a new exact amplification theorem is:

    for each fixed k≥2 and all sufficiently large primes p,
             σ_(kp) ≤ σ_k/p.                       (1)

The construction applies to any actual strip-cover stock with n≥2 distinct cosets, not just optimal ones, replacing n by k in (1) if n=k. It uses a finite-field projective-direction selection to build literal Euclidean point cosets and preserves every critical row gap exactly under scaling. Consequently the asymptotic strip-budget constant exists:

    lim_(N→∞) Nσ_N = C_* := inf_(k≥2) kσ_k,
    √3/8 ≤ C_* ≤ 1/3.                               (2)

In particular σ_(2p)≤1/(6p) for **every prime p≥5**, by an explicit amplified version of the two-coset rectangular optimizer. This realizes N times density 1/3, improving the earlier coarser square-boundary family constant (asymptotically one). The exact C_* is not claimed. These are ordinary infinite-strip statements; they do not interchange the unrestricted full-rotation finite-ellipse thin limit with the period budget N→∞.

## 1. Actual base row data

Write the base stock as P=∪_(i=1)^n (u_i+Λ), with u_i distinct modΛ, n≥2, period covolume D, and density σ=n/D. Fix a primitive integer basis of Λ, identifying v=m e+l f with its integer coefficient pair (m,l), and an arbitrary coset phase with lattice coordinates (α_i,β_i) mod1. The actual row period perpendicular to v is

    H_v=D/|v|.

Its actual circular normalized row projection phases are t_i(v)=det(v,u_i)/D mod1. The maximum phase gap g_v of these n phases satisfies H_v g_v≤2 because the stock meets all width-two strips. Call a primitive unoriented direction critical when H_v>2, equivalently |v|<D/2. There are only finitely many, since the actual lattice is discrete. All other directions already meet the period bound H_v≤2 irrespective of phase placement.

## 2. Select finite-field slopes avoiding critical kernels

Choose a prime p large enough that the projective line F_p² has at least n distinct one-dimensional subspaces not belonging to the reductions of the finitely many critical directions. For example p+1≥n+M suffices if M counts the critical unoriented directions. Every primitive integer vector has nonzero reduction modulo p, so each critical v forbids at most one projective line by the constraint det(v,w)=0 mod p. Select n distinct remaining lines, and for each i select a nonzero representative w_i with integer coefficient lifts in the original lattice. Thus

    det(v,w_i) ≠0 (mod p) for every critical v and every i,

while for any primitive v, not necessarily critical, at most one selected w_i has det(v,w_i)=0 mod p. This last property holds because the kernel of the nonzero linear determinant form over F_p² is exactly one projective direction.

## 3. Amplified genuine Euclidean stock and projection gap calculation

Take the new period lattice pΛ, covolume p²D, and take the np actual coset representatives

    u_i+j w_i,   1≤i≤n, 0≤j<p.                      (3)

They are pairwise distinct modulo pΛ: distinct i are already distinct modulo Λ; for fixed i the nonzero reduction of w_i generates p distinct elements mod pΛ. Thus the true density is np/(p²D)=σ/p. This is an actual subset of the original infinite periodic stock, selected by congruence classes of its real lattice coordinates. No artificially independent row phase labels are used.

Every primitive vector of the new period lattice is pv for a primitive v of Λ. Its true row period H'_v equals p²D/(p|v|)=pH_v. The normalized row projection phases for the stock (3) are

    t'_(i,j)=det(pv,u_i+j w_i)/(p²D) mod1
            = (t_i(v)+j det(v,w_i)/D)/p mod1,

where any real representative of t_i(v) may be used when the determinant increment is nonzero modulo p (the difference by an integer only changes the grid cyclic phase); in general use the literal det(v,u_i)/D. The increment det(v,w_i)/D is an integer, whose mod p is the finite-field determinant of coefficient vectors.

If it is nonzero modulo p, its j sequence permutes all residues, so that coset family contributes exactly the full p-grid with phase offset t_i(v)/p. For critical v all n families do this, and the combined collection of phases is exactly { (j+t_i)/p : 0≤j<p, 1≤i≤n }, allowing repeated projected phases as in the original. Its largest gap is exactly g_v/p, including across p-grid seams. Therefore the new physical gap is pH_v(g_v/p)=H_vg_v≤2. For noncritical v, at most one family degenerates and n≥2, so at least one complete p-grid remains, with largest gap 1/p; all other families only add phases. Its new maximum physical gap is at most pH_v/p=H_v≤2. This proves the row criterion for every primitive period direction, even those of arbitrarily large integer coefficients. By the already proved elementary bounded-witness lemma (nearest actual periodic row plus a primitive lattice vector from the Minkowski rectangle), the all-primitive row condition is sufficient for every real orientation of an infinite strip, without an irrational limiting loophole. Hence (3) is a true Euclidean strip cover, proving the amplification.

## 4. Explicit rectangular equality-base amplification

Take Λ with e=(3,0), f=(0,4), original phases 0,(1,2) in physical coordinates. Its D=12, σ=1/6. The critical primitive direction pairs in coefficient coordinates are exactly e,f,e±f up to sign: the corresponding vectors have lengths 3,4,5, and every other primitive vector has squared length at least 52>36. For every prime p≥5 choose lift slopes w_1= e+2f, w_2=2e+f. Their coefficient determinant −3 is nonzero modulo p, and their determinants against e,f,e±f are, up to signs, 1,2,3, all nonzero mod p. Formula (3) gives the literal stock

    p(3Z×4Z) + { j(3,8), (1,2)+j(6,4) : j=0,...,p−1 }.

There are exactly 2p distinct cosets of the period lattice (3p Z)×(4p Z), density 1/(6p). The four critical physical row gaps remain exactly two; every other primitive direction automatically has gaps ≤2 by §3. Thus its normalized strip-budget product (2p)·density=1/3 exactly. The proof does not assert that this enlarged stock is an optimum for 2p cosets; the upper is enough for (2).

## 5. Composite amplification and the full limit without prime-distribution theorems

For any fixed base stock with n≥3 distinct cosets, an additional refinement avoids relying on prime gaps. Choose two distinct sufficiently large primes P,Q. At each of these primes choose n distinct projective lines avoiding all critical direction kernels as in §2, and choose their nonzero representatives. Use the integer Chinese remainder theorem on the two coordinates to lift the i-th representatives at P and Q to one integer lattice vector w_i. For any modulus

    m=P^a Q^b,    a,b nonnegative integers,

replace p by m in (3). The resulting stock has exactly nm distinct cosets of mΛ: each w_i has order m in (Z/mZ)² because at each prime divisor one coordinate is a unit, and the original distinct phase labels are still distinct modulo Λ. For a critical primitive v all integers det(v,w_i)/D are coprime to both P,Q, so each projected j sequence is a permutation of the full m-grid. Their combined maximum gap is g_v/m exactly. For any other primitive v, at most one class has determinant divisible by P and at most one by Q, since at each field the selected projective lines are distinct. Hence at most two classes fail to give a full m-grid; n≥3 guarantees at least one intact. Its row gap is at most 1/m, enough for the noncritical directions. The identical Euclidean row argument gives density σ/m for nm cosets. This extension also includes prime powers and the modulus one. No assumption of a finite field of composite order is made: it is merely the unit criterion for multiplication modulo an integer combined with two prime-field kernel tests.

The multiplicative semigroup {P^a Q^b: a,b≥0} is asymptotically relatively dense: for every large real X the largest such m≤X obeys m/X→1. Indeed u=log P and v=log Q have irrational ratio by unique prime factorization. Given any ε>0 the residues of finitely many nonnegative multiples b v modulo u meet every circular interval of length ε. An elementary proof uses pigeonhole to find a positive multiple of v at signed nonzero distance δ<ε/2 from a multiple of u; consecutive multiples of this positive index, in their forward or reverse residue traversal, form a circle net of gap at most δ. For sufficiently large log X and all the finitely many b of this net, one can choose b with (log X−b v) mod u in [0,ε) and a=floor((log X−b v)/u)≥0. Then m=P^a Q^b≤X has m/X>e^(−ε). Let ε decrease to zero to prove the claim. This uses only logarithms, elementary irrational rotations, and unique factorization.

Now define C_*=inf_(k≥2) kσ_k, which lies between √3/8 and 1/3 by the row lower and k=2. For every N≥2, Nσ_N≥C_* by definition. Fix k≥2 and choose a minimizing σ_k stock (actual attainment was previously proved). It has n≥2 distinct cosets since σ_k≤σ_2=1/6<σ_1 (the one-coset row lower suffices). If n≥3, use this base with nominal budget K=k and density τ=σ_k. If n=2, first amplify by one sufficiently large prime p₀ using §§2–3, obtaining 2p₀≥3 distinct cosets, nominal budget K=kp₀ and density τ=σ_k/p₀. In either case Kτ=kσ_k, and the base now has at least three distinct cosets. Apply the two-prime composite amplification just proved. For large N choose m≤N/K in its semigroup with m/(N/K)→1. It gives at most Km≤N actual cosets of density τ/m. Hence

    Nσ_N ≤ (N/m)τ → Kτ = kσ_k in limsup.

Take the infimum over k to get limsup≤C_*. Together with the universal lower this proves the full limit (2), now using no prime distribution theorem beyond existence of arbitrarily large primes. The explicit prime family of §4 remains unchanged. No historical originality claim is made about the elementary field/CRT tools.

## 6. Finite ellipse scope

The amplified stock has actual period covolume p²D. The preceding bounded-witness conversion into closed finite ellipses of aspect κ yields the valid upper σ/p·[1+(p⁴D²+2)/κ²]. This is useful when κ≫p² but **does not** imply the same strip-budget density coefficient when p is comparable to κ. Conversely all finite-ellipse stocks obey the corresponding row criterion and must meet strips. Thus we do not claim this amplified family settles the unrestricted planar rotating-ellipse thin limit or the optimal full-rotation density. The result is a strong exact structure theorem about the finite-period-coset strip optimization itself.

## 7. Independent controls

The replay uses exact rational arithmetic. It builds actual two-coset rectangular and multiple square-edge periodic base stocks, exactly lists their critical period directions, selects finite-field projective directions (with all forbidden determinants checked), forms the actual amplified coset positions, checks the exact phase-grid seam identities and noncritical coverage in many primitive directions, including integer coefficients larger than the field modulus, and reconstructs actual real lattice-row stock points for strip queries. An additional independent composite-modulus bank checks CRT slope selection, exact full-grid/partial-grid unit identities and the two distinct degenerate-class case on genuine row phases. The proof, not the finite direction replay, certifies the universal unbounded direction class.
