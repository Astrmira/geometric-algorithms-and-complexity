# Complete rational converse: every continued-fraction depth at least three has true strict gain

Together with unrestricted-all-depth-two-clipped-reciprocal-spectral-dual.md and the earlier n=1,2 exact phases, this proves the COMPLETE rational arithmetic phase classification of the original A5 leading invariant. All rational fractional parts of canonical continued-fraction depth≤2 give D=E, all rational depth≥3 give D>E. The irrational converse is not proved here.

The new mechanism is a first-order transport perturbation using a tree's dual potentials and an exact singleton-type spectral identity. It supplies a genuine dominated-fair bank at every rational depth≥3, not just isolated numerical examples.

## 1. Statement

Let a=P/T∈(0,1) in lowest terms, and use the canonical finite continued fraction with last partial quotient≥2. Suppose its depth is at least three. Then for EVERY integer q≥1,

    D(q+a)>E(q+a).

Therefore actual normalized geometric leading value C(q+a)=(q+a)/D(q+a) is strictly smaller than the uniform Euclidean value (q+a)/E(q+a) on every integer saving sequence. One fixed rational table-bank construction can supply a strictly positive energy gap for all q simultaneously. The q=0 residual dominated-fair statement is also valid abstractly.

## 2. Actual Euclidean transport tree

We recall a precise recursive construction of the uniform Euclidean energy table at residual mean a. Let n=floor(T/P), R=T−nP. The base coprime case P=1 has one row of sum one and T equal column entries 1/T, a star. Otherwise R≥1 because P,T coprime and P>1. Attach n leaf columns of value a=P/T to EACH of the P rows, using nP of the T columns. The remaining row capacity is b=1−n a=R/T; the R remaining column margins are a. Divide all remaining masses by a and transpose. This is the same uniform transport construction for R rows, P columns and ratio R/P<1; gcd(R,P)=1. Since R<P the recursion terminates. Scale its entries by a and transpose back to obtain the connected core, then attach the n leaf columns per row.

Inductively this support graph is a single bipartite tree. The core tree contains every original row and all remaining columns; attaching leaves preserves connectedness and acyclicity. Every edge has strictly positive rational weight. The energy per T columns satisfies the exact Euclidean recursion

    E(a)=a³[n+E(b/a)]=a³ E(1/a),

with the integral/reciprocal base. This is precisely the uniform Euclidean E used in the established leading variational theorem. Denote the resulting actual table by A, the column raw energies by e_C=Σ_R A_{RC}², and their average by E0=E(a). Row sums one. All column margins a.

At depth≥3, b>0 and with m=floor(a/b)≥1 the next remainder

    c=a−m b

is strictly positive and smaller than b. In the core's recursive construction, EACH core column (original coordinates) has m incident leaf pieces of size b and at least one more positive piece of size at most c<b. These incident pieces go to distinct original row nodes. Thus every core column has at least two positive entries and square energy strictly less than the unsplit leaf energy a².

## 3. Same-energy leaves with differing column potentials

On the bipartite tree choose potentials A_R^pot for row nodes and ℓ_C for column nodes satisfying

    2 A_{RC}=A_R^pot+ℓ_C

on every positive edge. Such a solution exists uniquely up to the one additive gauge (choose one node's potential, propagate along the tree). All potentials can be chosen rational.

Take a core column having an edge of mass b to row R1 and a smaller positive edge to row R2. Their row potentials differ by twice the difference of these edge weights, since the same column potential cancels. The original n leaf columns attached to R1 and R2 all have mass a, and their corresponding ℓ potentials equal 2a−A_R^pot. Hence choose two distinct unsplit leaf columns C_+,C_− with

    e_{C_+}=e_{C_-}=a²,
    ℓ_{C_+}>ℓ_{C_-}.

This is the precise nonaffinity of energy and column potential at recursive depth≥3; the two leaves already have identical raw energy but distinct first-order derivatives. No optimization claim beyond using actual Euclidean support is needed.

## 4. Perturb one selected high-margin column on the tree

For each possible selected column C, prescribe a margin perturbation x for C and −x/(T−1) for every other column, so the total column mass change zero. The row sums stay one. There is a unique edge derivative vector supported on this SAME tree satisfying zero row-sum derivatives and the prescribed column derivatives.

For existence and uniqueness, orient edges between row and column nodes, convert the equations to a signed conservation system with total divergence zero, and remove a leaf recursively: its single edge derivative is uniquely determined by its required net flow, update the neighboring node and continue. This gives a rational vector for the specified rational coefficients. Equivalently the incidence matrix of a tree has rank P+T−1. Since every original edge has positive weight and there are finitely many selected columns, for all sufficiently small |x| the matrices A^C(x) with these linear corrections remain nonnegative (indeed strictly positive on the old support), with the same exact row-one constraints and designated margins. A rational x gives rational matrices.

Write S_C(x) for selected column C square energy, and B_C(x) for total square energy of A^C(x) divided by T. These are quadratic polynomials in x, with B_C(0)=E0 for all C. Differentiating total energy via the tree potentials,

    (d/dx)Σ_edges A^C_{RC}(x)² at 0
        =Σ_edges (A_R^pot+ℓ_C) (edge derivative)
        = ℓ_selected −Σ_other ℓ/(T−1).

The row potentials cancel by zero row-sum derivatives. Thus

    B_C'(0)=(ℓ_C−mean_C ℓ_C)/(T−1).

In particular the potential differences are not just formal optimality multipliers; they exactly predict the real derivative on these genuine row/column-feasible tables.

## 5. Bias label assignment, then exactly repair fairness without losing first-order gain

Use two fixed types: type A is one SELECTED column in each block, type B consists of the remaining T−1 columns. Proportions π_A=1/T, π_B=1−1/T. For each C form a candidate table A^C(x), relabel its selected column to the fixed type-A position, and nonselected columns to type B positions. All tables have the same designated type margins a+x and a−x/(T−1), respectively. We may independently symmetrize permutations inside type B.

Start with probability distribution w_C=1/T for all C at x=0. Transfer a small positive rational ε<1/T of probability from C_− to C_+. Since the two have exactly the same selected energy a², this modified strictly positive w still satisfies

    Σ_C w_C S_C(0)=E0=Σ_C w_C B_C(0).

However its expected column potential is strictly above the unweighted mean by ε(ℓ_{C_+}−ℓ_{C_-}), so

    Σ_C w_C B_C'(0)
        = ε(ℓ_{C_+}−ℓ_{C_-})/(T−1)>0.               (Gain)

We must preserve common type-average energy when x changes, not simply retain this favorable first-order derivative. For each C let f_C(x)=S_C(x)−B_C(x). The fair requirement is precisely Σ_C w_C(x) f_C(x)=0: the expected selected column then has energy equal to the overall average, and the average of remaining T−1 columns must equal it as well.

Choose two columns I,J with distinct base raw energies; an unsplit leaf and a core column suffice. Then f_I(0)−f_J(0)=e_I−e_J≠0. Keep all other label probabilities fixed and set

    θ(x)=−Σ_C w_C f_C(x)/(f_I(x)−f_J(x)),
    w_I(x)=w_I+θ(x),   w_J(x)=w_J−θ(x).

This exact rational function has θ(0)=0, is finite and continuous for sufficiently small x, and preserves probability total one and strict positivity by shrinking x. The fairness identity follows by direct substitution. Rational x gives rational probabilities and table entries. No implicit approximate fair adjustment is used.

The new common raw residual energy is

    e(x)=Σ_C w_C(x) B_C(x).

At x=0 all B_C(0)=E0 and w derivatives sum zero, so e'(0)=Σ w_C B_C'(0), exactly the positive Gain. Hence every sufficiently small rational x>0 yields a genuine strictly higher common fair residual energy e(x)>E0. Row sums and column marginals remain exact in every table, and all probabilities positive.

## 6. Singleton high-margin spectral identity: the bank is genuinely dominated, for every q

The prior argument by itself gives fair energy. The following exact 2-type identity verifies the true PSD condition, rather than assuming covariance slack under an uncontrolled label bias.

Append q pure unit rows per physical column in EVERY candidate table. The full mean becomes μ=q+a and common full raw energy E=q+e(x). Type A contains precisely one column per block; its full margin is m_A=μ+x>μ. Its type proportion π_A=1/T. The type-aggregated Gram diagonal B_AA (per T and averaged over tables) is EXACTLY the raw square energy of the sole selected column divided by T, hence B_AA=π_A E.

Recall the exact type covariance deficit

    F=p pᵀ/μ + E(diag(π)−ππᵀ) −B,
    p_i=π_i m_i,

where B is the actual row type-mass Gram normalized per T. Its A,A entry is

    F_AA= (π_A² m_A²)/μ + E(π_A−π_A²) −π_A E
         =π_A²(m_A²/μ−E).

Every actual table is row-one, so B·1=p, and the comparator also maps 1 to p. Thus the symmetric two-type deficit annihilates the constant vector; it is necessarily F_AA times the 2×2 Laplacian [[1,−1],[−1,1]]. Domination is equivalent to F_AA≥0.

Because e(x)≤a by the elementary total row-square bound, E≤μ. And m_A=μ+x with x>0 yields

    m_A²/μ > μ ≥ E.

Thus F_AA>0 for EVERY integer q≥0, for the SAME residual table bank and selected perturbation. There is no need to tune small covariance slack, to assume pure-core purification preserves PSD, or to bound the effect of a nonuniform type-label bias. The high-margin singleton structure verifies PSD directly. Repeating blocks preserves the identity (no row meets more than one type-A column within a block); within-type symmetrization is legitimate. Hence this is a true finite dominated-fair certificate as used by the variational invariant.

## 7. Consequence and scope

For each rational a of depth≥3 we have fixed some sufficiently small positive rational x and a finite rational table bank such that e(x)>E(a). Appending any q pure rows gives

    D(q+a) ≥ q+e(x) > q+E(a) = E(q+a),

and the exact unrestricted geometry equivalence gives the stated strict leading normalized improvement. This is uniform over integers q in the sense that one residual certificate and its strictly positive additive energy gap work for every q, though relative normalized gain shrinks as q grows.

Together with exact D=E for all depth≤2 ratios (integer and reciprocal base, n=1,2 and n≥3,m≥2 results), this completes the rational arithmetic zero-set classification. It proves both directions on the rationals, not just infinitely many examples.

For irrational a, rational approximants of depth≥3 do yield strict examples individually, but their energy gaps might go to zero. Continuity or density alone cannot prove a strictly positive gap at the irrational limit. A further uniform local-gadget or approximation argument is needed. The irrational converse remains explicitly open.