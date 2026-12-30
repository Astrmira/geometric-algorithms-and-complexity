# Sharp spherical metric-palette exponent for all 2k>d+1 up to the maximal trace threshold

Fix d>=2 and integers k with

    2k > d+1,   k <= K=floor((D-1)/2),   D=d(d+3)/2.

For every sufficiently large N there is a rational N-point spherical stock on which every k-subset is a strict exact ellipsoid trace with an SPD form arbitrarily close to identity, but any metric-shape palette covering all the k-subsets (even allowing unrestricted SPD forms) needs Theta_{d,k}(N^k) shapes. Centers and radii may vary, shape means a positive scalar class. For fixed d,k and fixed rational eta>0, the site and witnessing coefficient/center/squared-radius bit lengths are O_{d,k,eta}(log N). This resolves the intermediate d<k<K palette cardinality as well as maximal k, whenever the spherical all-subset feasibility range allows those k. The condition 2k>d+1 is essential to this proof; no conclusion for the remaining lower k is asserted from this method.

The proof extends the companion maximal-K result by allowing a fixed constant number of designated core k-sets per metric, rather than exactly one. A sunflower argument turns finite-dimensional linear-subspace avoidance into a constant capacity bound. It is self-contained and includes both parity cases of D.

## 1. Preliminaries: two local Chebyshev spaces and quotient by affine terms

Use the rational spherical curve and common local interval (0,t0) of the companion theorems. Let F be the dimension-D space of spherical quadratic restriction numerators, identifying a function with its numerator after multiplication by positive H^2. Let L be its dimension d+1 affine-linear restriction subspace. The full spaces F and L each have an ordered basis with every prefix Wronskian nonzero on (0,t0), by the elementary lowest-exponent Vandermonde leading-term and Rolle proof in the companion theorem. For L separately, divide its numerator family H^2,X_i H by positive H and eliminate H,X_i by lowest powers; shrink t0 if needed. Thus every nonzero f in F has at most D-1 zeros counted with multiplicity there, and every nonzero l in L at most d.

Let pi:F->V=F/L be the rational quotient recording the non-scalar quadratic shape component, dim V=s=D-d-1=d(d+1)/2-1. As before scalar metrics give zero quotient, and two actual same-shape ellipsoid powers have proportional positive quotient vectors after restriction to the sphere. Work with the fixed original rational numerator basis so pi extracts the quadratic coefficient coordinates after removing the scalar identity relation.

For any finite root set A in the interval, write W_A for the functions with double zeros at its points and U_A=pi(W_A). The Hermite evaluation rows on F and L respectively have maximal rank given by twice the number of roots or the dimension of the space, whichever is smaller, using the corresponding Chebyshev prefixes (if twice the number exceeds the dimension, the kernel is zero by zero count). In particular, dim(L intersect W_A)=max(d+1-2|A|,0). Whenever 2|A|>d, pi is injective on W_A. In our theorem 2k>d+1 so every W_S of a k-set has this injectivity.

We also need the following existing polynomial fact for a new subspace, not just these two prescribed spaces: for any fixed r-dimensional nonzero real polynomial subspace U, there exists a sufficiently small positive open interval where every nonzero element has at most r-1 zeros counted with multiplicities. Indeed choose a basis with distinct lowest powers by real row elimination, the same Vandermonde leading-term Wronskian proof applies, and then the same division-and-Rolle induction. The interval may depend on U and can always be chosen inside (0,t0). No uniform new interval over all U is asserted or needed.

## 2. Avoidance of one specified shape direction by one new petal

Fix a root set A with a=|A|<k and let p=k-a>=1. Fix any nonzero q in U_A. Take some f0 in W_A with pi(f0)=q. All functions in W_A with the same quotient q are precisely

    f0 + L_A,   L_A=L intersect W_A.

Let ell=dim L_A=max(d+1-2a,0). The real polynomial subspace J=span({f0} union L_A) has dimension ell+1, because f0 has nonzero quotient and cannot belong to L_A. From 2k>d+1 we have 2p>=ell+1: when 2a<=d+1 this is the integral inequality 2k-2a>=d+2-2a; otherwise ell=0 and p>=1.

Apply the local Chebyshev polynomial fact to J and choose any p distinct new parameters in its small interval within (0,t0), avoiding all previously specified finitely many parameters (including A). Call this petal P. No nonzero member of J can have double zeros at those p parameters, since that would require 2p>=ell+1 zeros, strictly more than allowed. In particular no f0+l can have those double zeros, since its quotient q is nonzero. Therefore

    q not in U_{A union P}.

This is an existence statement for a petal selected to exclude one nonzero q, with complete avoidance of previously specified finite labels. It does not require knowing q in a numerical algorithm and makes no generic-position assumption beyond the already distinct fixed A roots. If a is so large that L_A=0, the same proof applies to J=span(f0).

## 3. Generic stock excludes common quotient in any sufficiently large sunflower

Put R=s+1 (a dimension-dependent constant). An R-sunflower of k-sets means R distinct sets S_i=A union P_i with the same common core A (possibly empty) and pairwise disjoint nonempty petals P_i of size p=k-|A|. For any fixed abstract label pattern of such a sunflower, we construct one parameter assignment for which

    intersection_{i=1}^R U_{S_i} = {0}.

Assign distinct parameters to A in (0,t0) first. Start with V_0=U_A, of dimension <=s. If at some stage V_j is nonzero, choose a nonzero q in it; since V_j is contained in U_A, the preceding avoidance lemma permits assigning to the next petal p new distinct parameters excluding q from U_{S_{j+1}}, avoiding every previously used parameter. The new intersection V_{j+1}=V_j intersect U_{S_{j+1}} is a proper subspace of V_j. After at most s steps this intersection is zero. Assign any unused petals and unrelated labels distinct parameters arbitrarily; further intersections cannot enlarge it. Thus the claimed parameter assignment exists, even with fixed common core A and previously assigned labels. This proof does not assume pairwise disjoint target shape subspaces.

To obtain a single generic core stock satisfying the condition for every abstract R-sunflower, represent each such condition by a linear system on R full quadratic coefficient vectors f_i,

    Hermite_{S_i} f_i=0 for every i,
    pi(f_i)-pi(f_1)=0 for i=2,...,R.

The matrix entries are rational polynomials in the n core parameters; the Hermite row uses numerator value and derivative. Since pi is injective on each W_{S_i}, the system has zero kernel iff the intersection of all U_{S_i} is zero: any common quotient zero forces all coefficients zero, and any nonzero common quotient yields a nonzero solution. The preceding construction gives a parameter assignment making this matrix full column rank RD, hence there exists a nonzero maximal minor polynomial for this label pattern. Select one such minor for every R-sunflower pattern and multiply them and all (t_i-t_j). The product is nonzero. Number of possible patterns at most binom(n,k)^R, fixed d,k means polynomial in n, and individual degrees bounded in terms of d,k. A rational Cartesian grid in a fixed compact subinterval of (0,t0) with more values per coordinate than this degree contains a nonzero point of the product by elementary polynomial interpolation. Consequently n distinct rational core parameters with O_{d,k}(log n) bits can be chosen so that *every* R-sunflower of core k-sets has zero intersection of projected shape spaces. If no such pattern exists on a small stock the condition is vacuous; the claimed theorem is asymptotic.

This genericity argument avoids explicitly computing the minors, and does not infer their simultaneous generic nonvanishing from independent choices of the outer labels: nonzero-polynomial multiplication is what guarantees simultaneous avoidance.

## 4. Bracketing guards exclude an entire same-shape sunflower

Around each chosen core t_i add guards t_i-epsilon,t_i+epsilon in the common interval, distinct from all other sites (choose one sufficiently small positive rational epsilon). The entire 3n-site spherical stock still has every k-subset strictly feasible with near-I forms by the original Chebyshev trace theorem. Focus on designated targets consisting only of k cores.

Suppose, contrary to the desired conclusion, arbitrarily tiny positive epsilon permit some one metric shape to realize all designated targets of an R-sunflower, possibly with separate centers/radii. By finiteness pass to a sequence epsilon_j->0 with the sunflower fixed. Normalize each of its R restricted actual powers to unit coefficient norm by a positive scale. Pass to a common subsequence so all R vectors converge to nonzero functions f_i. For every selected core of each power, the negative core and two positive adjacent guard powers force two intervening numerator roots and hence a derivative zero between them. Uniform coefficient and derivative convergence on a compact subinterval yields double zeros at the core in the limiting f_i. Thus f_i lies in W_{S_i}, and pi(f_i)!=0 by injectivity. Before the limit all projections are proportional by same shape (if eventually scalar, they are all zero, which would contradict the nonzero limit projections). Their pairwise 2x2 minors vanish, so in the limit their nonzero projection vectors are proportional. This gives nonzero common intersection of the U_{S_i}, contradicting the generic sunflower condition. Hence some sufficiently small rational epsilon forbids such a sunflower for *every* SPD shape simultaneously. In particular scalar shapes are included; the compactness argument does not presume the original projection is nonzero.

### Quantitative inverse-polynomial epsilon

As in the maximal K proof, take coefficient infinity norm in the fixed rational numerator basis and let C bound the sum of the absolute first and second derivatives on a fixed compact interval covering all parameters. For an actual core-only guard witness f, the root and Rolle derivative arguments give ||Hermite_S f||_infty <=C epsilon ||f||_infty. The matrices [Hermite_S;pi] are all full column rank, and by genericity the joint matrices for every R-sunflower in section 3 have full column rank RD. Entries have polynomial-size rational numerators/denominators for the selected grid, and both dimensions D,RD are fixed in terms of d. Cramer's rule on a nonsingular square row submatrix therefore supplies uniform polynomial-in-n inverse bounds K1,K2>=1: ||f||_infty <= K1 max(||Hermite_S f||,||pi(f)||), and the max of norms of the R vectors <=K2 times the max of all Hermite and quotient-difference residuals. Specifically clearing each square matrix's denominators gives nonzero integer determinant and cofactor sizes bounded polynomially at fixed dimension, so no numerical singular value estimate is used.

Choose epsilon<1/(4 C K1 K2) as well as smaller than all grid spacings and interval clearances needed for distinct guards. The first bound forces any witness per core set to have nonzero quotient and norm <=K1||pi(f)||. For a one-shape sunflower normalize the R quotient vectors by positive scaling to one identical vector of infinity norm one. Their norms are then <=K1 and at least one (in fact each) >=1. The joint inverse bound would give

    1 <= K2 C epsilon K1 < 1/4,

since all quotient-difference residuals are zero and all Hermite residuals <=C epsilon K1. Contradiction. A single rational inverse-polynomial epsilon therefore suffices simultaneously. All guard parameters and physical site coordinates have O_{d,k}(log n) bits; the original rational finite-dimensional interpolation yields the same bit bound (with fixed eta contribution) for each near-I witness on the guarded stock.

## 5. Constant capacity by the elementary sunflower lemma

For k-uniform distinct set families, the following standard bound has a short induction proof: more than k!(R-1)^k distinct k-sets forces an R-sunflower. For k=1 this is immediate. For k>1 take a maximal disjoint subfamily; if it has R members they form a sunflower with empty core. Otherwise it has at most R-1, and the union of its sets (at most k(R-1) elements) intersects every member of the family. Some element belongs to more than (k-1)!(R-1)^(k-1) members. Removing that element from these distinct sets yields a (k-1)-uniform family to which induction applies; adding the element to the resulting sunflower's common core yields an R-sunflower in the original family. This proves the bound in the precise distinct-set convention used here (the classical Erdős–Rado sunflower lemma).

For each fixed SPD shape, its family of realizable designated core k-sets contains no R-sunflower by section 4. Therefore it has at most k!(R-1)^k designated targets, a constant depending only on d,k. Covering every one of binom(n,k) designated targets requires at least binom(n,k)/(k!(R-1)^k) distinct shape classes. Since N=3n, this is Omega_{d,k}(N^k). Every k-subset of the full stock is actually feasible by near-I shapes, so the trivial palette upper of binom(N,k) is valid. For arbitrary N add at most two further distinct rational parameters in the interval; the designated-target cap survives while all k-subset feasibility remains. This completes the tight exponent.

The earlier maximal-K proof remains useful for d>=3 at k=K because it strengthens the constant cap to exactly one designated core K-set per shape. The sunflower extension purposely uses a larger constant bound to cover intermediate sizes where pairwise projected subspaces may intersect. It makes no assertion about k with 2k<=d+1 or k>K, nor about any fixed two-metric contrast.
