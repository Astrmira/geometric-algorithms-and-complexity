# Dense verified simple cographic native stocks: deterministic additive MaxCut and legal gap solver

2026-12-28 C7. Positive promise solver for verified FULL simple cographic cut-space native stocks with measured dense underlying graph; also quantitative raw-girth near-maximum corollary via actual kernel support. Uses Arora–Karger–Karpinski classical dense MaxCut exhaustive sampling/linearization idea (STOC 1995/JCSS 1999, primary authors' paper DOI https://doi.org/10.1006/jcss.1998.1605 and https://people.csail.mit.edu/karger/Papers/dense.pdf). Give elementary self-contained additive-error proof with exact LP penalty, finite pairwise-independent sample enumeration, deterministic conditional expectation, and explicit actual physical backfill. No new generic MaxCut or arbitrary cographic algorithm.

## 1. Deterministic additive MaxCut with measured n²/m exponent

First any simple undirected graph G with n vertices, m>=1 edges, accuracy 0<eta<=1. Goal cut value >= OPT−eta*m. Standard dense-sampling approach below gives deterministic time

    2^O(n²/(eta² m)) poly(n, input bit length),

not claiming novelty as generic approximation scheme. All actual computations deterministic.

Let q=2^ceil(log2 n), pad with isolated dummy vertices to q (q<=2n), index them by finite field GF(q). Fix s=ceil(8 q²/(eta² m)). If s>q, just enumerate all 2^n cuts of original graph and return exact optimum; n<=q<s=O(n²/(eta² m)), so this respects stated bound. Otherwise s distinct field positions t_1,...,t_s. Enumerate the q² affine sample sequences

    X_j = alpha*t_j + beta, j=1,...,s,

one for every alpha,beta∈GF(q), including alpha=0. Under uniform alpha,beta, each X_j uniform on field, any two distinct X_j,X_k independent uniform: map (alpha,beta)→(two values) invertible by distinct positions. Repeated sample vertices allowed (notably alpha=0). Existence/construction of finite field standard, brute monic irreducible degree log2 q enumeration and exact polynomial gcd tests costs poly(q), as preceding zero-isolation proof. Thus actual sample family deterministically enumerated; no random assumption needed in returned algorithm.

For each sample sequence enumerate all 2^s assignments of cut-side labels epsilon_j∈{0,1} to its positions. Duplicates with inconsistent guesses allowed harmless, correct optimum's guesses included. For each guessed sample define

    hat r_i = (q/s) sum_j 1{X_j adjacent to i} epsilon_j

for each original graph vertex i (dummies have no adjacency); this is explicit rational. For analysis fix an optimum cut label x_i∈{0,1} including arbitrary dummy labels, true r_i=sum_{u∈N(i)} x_u. Among guesses is epsilon_j=x_(X_j). With this true guess and pairwise-independent uniform sample, estimator mean r_i, and

    Var(hat r_i) <= q r_i/s <= q d_i/s.

Indeed each summand indicator times optimum bit is Bernoulli of mean r_i/q, pairwise independent across distinct sample positions so variances add and covariances vanish; scaling q/s yields bound. Thus expected absolute estimation error by Cauchy/variance bound is at most sqrt(q d_i/s). Sum over original vertices:

    E[sum_i |hat r_i−r_i|]
      <= sqrt(q/s) sum_i sqrt(d_i)
      <= sqrt(q/s) sqrt(n * 2m)
      <= q sqrt(2m/s)
      <= eta*m/2.

So at least one member of deterministically enumerated sample family, with its true optimum label guess, has total error E<=eta*m (even <=eta*m/2 possible by averaging). We do NOT need identify it or know optimum: process all guesses and retain best actual measured cut. Estimates for other guesses can be arbitrary; procedure always yields genuine cut, so cannot overstate optimum.

## 2. Exact linear penalty LP and deterministic rounding

For fixed guessed estimates let y_i∈[0,1] be hypothetical independent rounding probabilities, rho_i(y)=sum_{u∈N(i)} y_u. Define linear function in y for fixed estimates

    F(y;hat r) = (1/2) sum_i [ hat r_i + y_i(d_i−2hat r_i) ].

The actual expected cut when bits sampled independently with probabilities y is

    C(y) = sum_{uv∈E} [y_u(1−y_v)+(1−y_u)y_v]
         = (1/2) sum_i [ rho_i(y)+ y_i(d_i−2rho_i(y)) ].

Last equality uses sum_i rho_i=sum_i d_i y_i and sum_i y_i rho_i=2 sum_edges y_u y_v. For any y∈[0,1]^n,

    |C(y)−F(y;hat r)|
       <= (1/2) sum_i |rho_i(y)−hat r_i|

since coefficient of their difference is (1−2y_i)/2 of magnitude<=1/2.

Solve the following exact rational linear program in y_i,e_i:

    maximize F(y;hat r) − (1/2)sum_i e_i,
    0<=y_i<=1,   0<=e_i<=q,
    e_i>=rho_i(y)−hat r_i,   e_i>=hat r_i−rho_i(y).

Bound e_i<=q harmless since both rho_i and hat r_i in [0,q]; choose sufficient slack by absolute difference, always feasible. Objective rational input denominator s, polynomial-size coefficients, n variables each kind, standard exact rational LP polynomial bit time. Its attained objective at any feasible state is <=C(y) by previous absolute error bound. For true optimal cut vector x (binary), take e_i=|r_i−hat r_i|; then objective >=OPT−E because F(x;hat r)>=C(x)−E/2 and subtract E/2, and C(x)=OPT. Thus for the one good sample/guess above, LP optimum at least OPT−eta*m, and corresponding independent-rounding expected cut C(y) at least that. No assumption LP integral.

Derandomize rounding EXACTLY via method of conditional expectation: process vertices in order, evaluating actual expected cut under remaining independent Bernoulli probabilities. Fix current bit to 0 or1 giving larger conditional expected value. Original expectation is probability-weighted average of the two values, so one no smaller (even for y=0/1 choose one preserving or improving expected value). Compute expectations by the explicit edge product formula, substituting fixed bits, rational polynomial bits. Final actual cut value >=C(y), verified by counting original graph edges. Process all q² sample sequences and all 2^s guesses, LP + rounding each, return max measured cut. At least one meets OPT−eta*m by above proof. Total runtime q² 2^s poly(n,input bit lengths)=2^O(n²/(eta² m))poly. If eta rational, its encoding included; for fixed accuracy constant. No expectation on final answer, no random acceptance or numerical tolerance.

## 3. Verified actual cographic native transfer

Use earlier simple marked-triangle chart: actual proper square cubic N original rows/materials, full GF2 kernel exactly cut space of verified simple graph G on actual material edges. Thus m=N, every actual row a distinct marked triangle, each edge3 marked occurrences, allone odd reference. Under a vertex cut C, actual odd word x_e=1 iff edge uncut; selected weight W=N−|C|. Exact all rows1 iff |C|=2N/3: each marked triangle cuts either0 or2, sum across marked triangles=3|C|<=2N, equality iff all triangles split. Thus maxcut<=2N/3 always and exact YES iff optimum=2N/3.

Run above deterministic approximation with eta<epsilon/3, e.g. eta=epsilon/4 (assume fixed 0<epsilon<=1; if larger choose smaller positive eta). For actual measured cut c, form cut-chart odd word, true count3 rows

    Q3=(3W−N)/2 = N−(3/2)c.

Verify all actual row parity counts and actual physical selected weight (full kernel/cut representation verified, not invented edge labels). On true exact YES, c>=2N/3−eta N so Q3<=(3/2)eta N. Odd word overweight W−N/3=2Q3/3 integer; remove exactly that many actual selected material IDs, yielding legal W=N/3. Each removal toggles3 actual row parity incidences; before trim all rows odd. Thus true legal output

    D <= 2Q3 <= 3eta N < epsilon N

on exact YES. Always check final actual D and legal weight. On promised NO (ALL legal original words D>=epsilon N), no verified legal word with D<epsilon N can exist. Hence output below threshold decides promised YES; otherwise exact YES impossible by deterministic bound, classify promised NO. Outside promise, output below threshold is verified near witness, not necessarily exact, and large output still excludes exact YES under this verified subclass; no arbitrary fixed-gap conclusion. No general acquisition of favorable density or representation claimed. Classical polynomial graphic matroid recognition and actual representation verification from C3 prior graphic-readout charts may be used where available; this proof consumes verified graph/cut equality.

Measured subclass runtime for original stock N edges, n nonisolated graph vertices:

    2^O(n²/(eta² N)) poly(N).

If N/n² bounded below by positive constant, fixed epsilon polynomial. If N/n²>=1/(log N)^C for some fixed C, fixed epsilon quasipolynomial (2^{polylog N}). If graph sparse no such poly/QP assertion. This is genuine conditional positive gap solver using original row verifier, standard dense MaxCut idea rather than generic NP closure.

## 4. Near-maximum raw-girth corollary, not generic logarithmic girth

Assume actual bipartite row/material incidence graph has girth >=2g (define g accordingly, no ambiguity with original graph cycles). For each nonisolated vertex v of verified simple underlying graph, star cut delta({v}) is NONZERO actual homogeneous kernel word, weight deg_G(v). By earlier actual kernel support Moore argument (C3/Graph prior credited), any nonzero homogeneous word supports cubic pair graph (each touched original row has exactly2 supported materials, each supported material degree3). Its girth >=g. For l=floor((g−1)/2), ball nonbacktracking paths up to l have distinct endpoints since 2l<g; each gives cubic tree growth. Thus

    deg_G(v)>=M_g=3*2^l−2.

Equivalently graph's marked link of each vertex is exactly that cubic support graph on incident actual edge materials, so high raw girth forces high underlying min degree. Summing over nonisolated graph vertices gives n M_g<=2N. Since l>=(g−2)/2 for integer g, M_g>=2^l and M_g²>=2^{g−2}. Therefore measured density exponent bounded

    n²/N <= 4N/M_g² <= 16 N/2^g.

Plug into deterministic approximation runtime: 2^O(N/(eta² 2^g)) poly(N), alternatively actual measured n²/N often sharper. If g>=log2 N−C log2 log2 N−C0 for fixed constants, then n²/N<=16*2^{C0}(log2 N)^C, fixed epsilon quasipolynomial gap solver in this VERIFIED simple cographic subclass. Near-maximum specified half-incidence girth is much stronger than generic g=Omega(log N). For g>=c log2 N with fixed 0<c<1, only obtain exp(O(N^(1−c)/eta²)) poly(N) subexponential conditional bound, NOT quasipolynomial. If actual graph degree small, previous transport theorem excludes growing families; this corollary instead handles sufficiently dense high-degree underlying graphs. No graph-minor/topology or arbitrary odd chart extension.

No new stock or generic B2 solution. Standard AKK dense approximation credited, here exact derivation and deterministic sample enumeration with actual legal verifier and Moore transfer. Independent audit requested.
