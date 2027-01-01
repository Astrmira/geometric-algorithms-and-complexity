# Sharp local phase transition at first quotient n=4 for the fair-only relaxation

This result concerns the larger FAIR-ONLY transport class (true row-one tables, actual margins, common type-average column energy, NO covariance domination), rather than the true unrestricted geometric D itself. The latter requires PSD and was proved uniformly locally rigid for every depth-two phase in uniform-local-depth-two-variance-gap.md. The new theorem identifies exactly when the weaker scalar/fair relaxation first admits a symmetry-breaking local improvement.

Fix n,m≥2, b=1/(nm+1), a=m b, K=n a²+b², E0=aK. Full mean μ=q+a, integer q≥0. Finite type proportions π_i, residual deviations δ_i with Σπ_iδ_i=0, ε=max|δ_i| and V=Σπ_i δ_i²; actual full margins q+a+δ_i and common full raw energy q+e. There is NO actual pure-core assumption, no fragmentation restriction.

**Theorem:**
- n=2 or 3: there exist constants ε0>0, c>0 depending only n,m such that for EVERY finite type fair-only bank with ε≤ε0, e≤E0−c V. Thus every nonuniform pattern in the entire near-uniform sup-margin neighborhood is strictly worse, even absent covariance.
- n≥4, every m≥2: there are actual two-type finite rational fair-only banks with arbitrarily small positive nonuniform deviations and e>E0. They may be constructed with q actual pure rows and exact Euclidean count architecture. Such local improvements necessarily violate PSD by the already proved full spectral variance-gap theorem.

This is a sharp local transition in the RELAXATION: the true spectral-constrained geometric invariant remains locally stable at all n. It does not establish unrestricted global D=E for n=3 or n≥4. n=1,2 global fair-only exact phases were already proved independently.

## Part I. Full unrestricted fair-only local upper for n=2,3

### 1. Import the unrestricted price and virtual decomposition

Use the exact same type-dependent price, column charge, compact branch-box row decomposition and notation of unrestricted-near-uniform-local-spectral-rigidity.md and uniform-local-depth-two-variance-gap.md:

    φ_i(s)=(s−r_i)_+/(1−r_i),    r_i=a+δ_i,
    ψ_i(s)=s²−Ks−(2/a)δ_i s(s−b)−η_i φ_i(s),
    η_i=1−K−(2/a)(1−b)δ_i>0.

Every actual full column of margin q+r_i has Σφ≤q. Original total price per column count T is e−E0+(2b/a)V+G, where G≥0 is weighted charge deficit. Virtual row vertices preserve entrywise expectations and charges, with price increase J≥c_min times total per-T entry variances. Pure vertices price zero; bad vertices price≤−κ<0; good vertices have n threshold entries r_i and one small b−L with remainder label D (L=sum n threshold deviations, D=small label deviation). All nonzero vertex support sizes≤n+1.

Write N_bad for expected bad row count per T, H=G+J+κ N_bad. Good vertex expansion is exactly

    F*=(−3+2b/a)Σ_big δ_j²+L²+(2b/a)D L
           −(2/a)(Σ_big δ_j³+D L²).

Weighted counts B_w=Σ_good expected Σ_bigδ_j²/T and S_w=Σ_good expected D²/T. The argument in the uniform local theorem BEFORE the PSD step proves, with no covariance hypothesis: if one assumes e≥E0−c_prior V for any chosen fixed c_prior>0, then

    H=O(V), |e−E0|=O(V), B_w+S_w=O(V),
    B_w=(1−b)V+O(ε V), S_w=a V+O(ε V).                (Base)

We emphasize why this is available in the fair-only class: upper bound good vertex price by C(B_w+S_w); charge gives weighted pure count qV up to O(ε²H), weighted good mass aV+O(εV+ε²H), all good entries≥b/2, so absorb ε²H. Weighted mass and energy then solve the two scalar frequency equations. No score/PSD argument has yet occurred.

We now replace the PSD step by a TRUE column-incidence recovery argument, which controls the cross term in Good expansion even for unstructured actual columns.

### 2. Recover discrete modal categories from row Jensen variance

For each actual row with virtual random vertex v, replace its entire vertex by zero if it is bad, calling the modified random vector ṽ. Then across all rows per T,

    Σ E||v−ṽ||₂²/T≤N_bad,
    Σ_j Var(ṽ_j) aggregated per T ≤2J/c_min+2N_bad=O(H).

The second inequality is Var(X+Y)≤2Var X+2Var Y, applied entrywise; bad rows are nonnegative row-one so ||v||₂²≤1. Also Σ E|v_j−ṽ_j|/T=N_bad.

Every non-bad cell of a virtual row belongs to one of four categories: zero (incl absent bad vertex), pure value 1, threshold value r_i=a+δ_i, or small value b−L in [b−nε,b+nε]. For fixed n,m and small ε these ranges are separated by a fixed positive gap γ, because 0<b<a<1. For any particular cell let category probabilities be p_1,...,p_4. Choose its MODAL category, any deterministic tie rule, with probability p_max. Two independent copies of ṽ_j differ by at least γ whenever their categories differ. Hence

    Var(ṽ_j)=(1/2)E(ṽ_j−ṽ_j')²
              ≥(γ²/2)(1−Σ p_k²)
              ≥(γ²/2)(1−p_max).

Thus total modal mismatch Σ(1−p_max)/T=O(H). Summing per-category absolute discrepancies of modal 0/1 indicators from their expected indicators costs at most twice this sum. This holds independently of number of actual row pieces, total labels, or q.

For each cell let w_j be the conditional expected value of ṽ_j given its modal category. This is defined since p_max>0. It is exactly 0, exactly 1, exactly r_i, or in [b−nε,b+nε] according to category. The difference |Eṽ_j−w_j|≤1−p_max, and E[v_j]=actual x_j. Consequently the total mass discrepancy

    Σ_actual cells |x_j−w_j| /T = O(H).                (MassError)

This is a modal analytical approximation to columns, not a newly constructed physical row-one table.

### 3. Almost every actual column has the original discrete incidence pattern

For each actual column C of type i, let P_C^e,B_C^e,S_C^e be expected counts of pure, threshold, small categories in its virtual rows. Let P_C,B_C,S_C be modal counts. Their total absolute discrepancies divided by T are O(H). Since charge is preserved and good vertices have zero charge, each column satisfies

    P_C^e≤Φ_C≤q,
    (1/T)Σ_C(q−P_C^e)=O(G+N_bad)=O(H),

where Φ_C is actual column charge. Indeed bad vertices' total charge≤their row mass and the gap q−Φ_C is paid by the weighted G term. Thus

    (1/T)Σ_C |P_C−q|=O(H).

Let E_C=Σ_{cells in C}|x_j−w_j|. By MassError its per-T sum is O(H). Call a column regular if P_C=q and E_C≤b/8. Otherwise exceptional. Since modal P_C is integer and Markov bound applies to E_C, exceptional fraction is O(H).

For ANY column, its modal nonpure mass is at most r_i+|P_C−q|+E_C from actual total q+r_i. Every modal nonpure piece is at least b/2. Hence

    B_C+S_C ≤ (2/b)[r_i+|P_C−q|+E_C].

On exceptional columns their total nonpure counts per T are O(H), even if q is large, and the same holds for expected nonpure counts (their modal count discrepancy already O(H)).

For a regular column, the bound shows B_C+S_C≤C(n,m) constant. Its modal pure mass q exactly, so

    |a B_C+b S_C−a|
       ≤ E_C+|δ_i|+B_C|δ_i|+nε S_C
       ≤ b/8+C(n,m) ε < b/2

for sufficiently small ε. Since a=m b, this is an integer multiple of b in absolute value, hence must vanish:

    m B_C+S_C=m.

Only two nonnegative integer solutions exist: (B_C,S_C)=(1,0), the regular UNSPLIT type; or (0,m), the regular SPLIT type. This recovery comes from actual column mass and exact charge/variance control, not an assumed incidence architecture.

### 4. Exact asymptotic sign of the weighted small cross

Let W_C^e be expected sum of small virtual values in C, and M_C^bad its expected removed bad mass. Every good small value in C is b−L, so

    Cross=(1/T)Σ_good expected D L
          =(1/T)Σ_C δ_i (b S_C^e−W_C^e).             (CrossIdentity)

For a regular split column, S_C^e=m+O(mismatch_C). The actual mass identity is exact under virtual expectation:

    q+r_i = P_C^e+r_i B_C^e+W_C^e+M_C^bad.

Here B_C=0; summing |P_C^e−q| and B_C^e over regular split columns is O(H)T, and total M_C^bad/T=N_bad. Thus over regular split columns,

    Σ |W_C^e−r_i| /T=O(H).

The weighted CrossIdentity contribution is therefore

    −(1/T)Σ_regular split δ_i² + O(ε H),

since b m=a.

For regular unsplit columns S_C=0, expected small count summed there is O(H)T. On exceptional columns expected nonpure counts, hence small counts, also total O(H)T. Their entire cross contribution is O(ε H) since |δ_i|≤ε, W_C^e≤S_C^e and b<1. Hence

    Cross=−(1/T)Σ_regular split δ_i²+O(ε H).

On the other hand the weighted small count S_w=(1/T)Σ_C δ_i² S_C^e equals m times that same weighted regular split count, up to O(ε² H) by modal mismatch and exceptional count control. Base gives S_w=aV+O(εV). As a/m=b and H=O(V), we obtain

    Cross=−b V+O(ε V).                                 (CrossBound)

This recovers the split-column constraint in a uniform weighted form, with no PSD and no restriction on actual row fragmentation.

### 5. Fair-only negative quadratic exactly for n≤3

For each good vertex, Cauchy gives L²≤n Σ_bigδ_j². The exact cubic remainder in Good has absolute value≤C ε Σ_bigδ_j², hence by Base its total O(ε V). Original price is bounded above by good virtual price after discarding pure=0 and bad≤0. Combining CrossBound and Base,

    e−E0+(2b/a)V
       ≤ (n−3+2b/a) B_w +(2b/a)Cross +O(εV)
       = [(n−3+2/m)(1−b)−2b/m]V+O(εV).

Therefore

    e−E0 ≤ [(n−3)(1−b)−4b/m+O(ε)]V.                (FairCoefficient)

For n=2,3 the constant term is strictly negative. Choose c_prior=c=((3−n)(1−b)+4b/m)/2>0. If e<E0−c V we already have the claim; otherwise Base applies with this c_prior and FairCoefficient for sufficiently small ε contradicts e≥E0−c V when V>0. At V=0 the exact scalar charge+vertex proof gives e≤E0. All constants uniform in type number, weights, q and deviation shape; actual fixed-margin finite bank limits handled as in the prior theorem.

For n≥4 the sign bound need not be negative; the next construction proves failure of fair-only local rigidity for EVERY m≥2.

## Part II. Genuine local fair-only improvements for every n≥4,m≥2

Let ℓ=floor(m/2), p=nℓ/(nm+1)=nℓ b∈(0,1/2), c=(1−p)/p>1. Two type fractions π_L=p, π_H=1−p, deviation labels d_L=−c, d_H=1. Residual margins r_L=a−c x, r_H=a+x for sufficiently small nonzero rational x.

Make each residual row have n large unsplit pieces, with k low-labelled and n−k high-labelled, and one small piece b+j(k)x, where j(k)=k/p−n. Each split column receives m such rows. For high split group choose ℓ rows with k=n, m−ℓ with k=0. For low split group change exactly one of those k=n rows to k=n−1, all others unchanged. Since Σ k=nℓ=p(nm+1) for high, and one less for low, their summed j coefficients are exactly 1 and −c; their small fragment total is the desired r_H or r_L.

Let X_L,X_H be split counts per T, Σ X_i=b; total low unsplit demand generated by the groups is (nℓ−1)X_L+nℓ X_H=nℓ b−X_L=p−X_L, exact, and the high count likewise. Assign each large occurrence to its own unique unsplit column. All row and column margins are exact; all fragments positive for sufficiently small |x|. Add q pure rows per column if desired.

For type i let V_i be sum of j(k)^2 in its m-row split group. Using the explicit compositions,

    V_H=n² m c+n(c−1),
    V_L=V_H−2n c/p+1/p²,
    π_L V_L+π_H V_H=n² m c−(n−1)(c+1).

As previously derived in uniform-phase-fair-symmetry-breaking-spectral-rigidity.md, let Δ_i=r_i²−[m b²+2b d_i x+V_i x²]. Exact common fair residual energy e and split proportions solve

    e=[Σ_i π_i r_i²/Δ_i−b]/[Σ_i π_i/Δ_i],
    X_i=π_i(r_i²−e)/Δ_i.

They are rational for rational x; continuity from x=0 gives X_i=π_i b at zero and strictly between zero and π_i near zero. Choose T a common multiple of all rational denominators to build the literal table, using the exact supply above. This is not a relaxation of row feasibility.

Its fair Taylor expansion is

    e=E0+t x²+O(x³),
    t=(−3+3b−4b/m)c+b Σ_i π_i V_i
      =[n−3+(4−2n−4/m)b] c−b(n−1).

For m=2, ℓ=1 and c=(n+1)/n; t=(2n³−6n²−7n−1)/(n(2n+1))>0 for n≥4, proved earlier via n=4+s positive polynomial. For m≥3, the bracket is positive and c>1, giving

    t> n−3−(3n−5+4/m)b
      ≥ n−3−(3n−5+4/3)/(3n+1)>0.

The last inequality after multiplying 3n+1 is 3n²−11n+2/3>0 for n≥4 (at n=4 it's 14/3, increasing thereafter). Thus all n≥4,m≥2 have true fair-only e>E0 for every sufficiently small nonzero rational x. The earlier n4,m2 exact T2520 witness is one explicit instance.

By the full unrestricted local spectral rigidity theorem, these improved banks necessarily fail the actual covariance constraint for small x; alternatively the quadratic variance calculation for their exact architecture already proves that.

This establishes the sharp n=4 local transition across ALL depth-two phases in the fair-only relaxation, while true covariance forbids local gain at every first quotient. It explains why the full fair-only dual succeeded for n=1,2 and why a similar global scalar/fair argument is impossible for n≥4. Whether n=3 enjoys global fair-only equality, and whether true global D=E for all n≥3, remain separate open problems.

## Explicit second physical witness with m=3

At n=4,m=3 take x=1/390, a=3/13, b=1/13, low fraction4/13, high fraction9/13. Residual margins are 9/40 and 7/30; split groups k=(3,0,0) and (4,0,0) contain small pieces (11/120,1/15,1/15) and (1/10,1/15,1/15). At T=20696 columns the exact split counts are 17 low and 1575 high. The 4776 actual residual rows have five positive entries each. Common fair residual energy is 3017/59700, strictly greater than 111/2197 by 1649/131160900. Raw cross is 5509/776100 and required cross at q=0 is 126777/3363100, strictly higher by 154357/5044650. Thus it fails the PSD constraint for all integer translations, since required cross is nondecreasing in q as earlier proved. Literal sparse table construction is included in the exact verifier. This is a real m=3 witness independent of the earlier m=2 example.