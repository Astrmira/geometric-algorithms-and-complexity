# B2 native incidence inventories: an exact first-moment type exponent and connected high-girth positive-gap existence

**Scope.** This is a finite combinatorial/probabilistic existence result about the original regular incidence inventory itself. It gives no procedure for deciding a supplied inventory, finding a legal cover, or approximating its minimum residual. In particular, neither the first-moment bound nor the switching argument is a statement about general complexity classes. The zero of the expected-count exponent is **not** asserted to be a sharp threshold for the actual minimum of a random inventory.

## 1. Exact row-type law

Let N be a multiple of three, and put three distinguishable stubs at each of N variable vertices and N row vertices. Uniformly match the two sets of 3N stubs. At this stage incidences can be repeated; each row has exactly three slots. Given a subset X of k variable vertices with 0 <= k <= N/3, mark its 3k stubs. Write n_j for the number of rows containing j marked slots (j=0,1,2,3). Thus

    sum_j n_j = N,  n_1 + 2 n_2 + 3 n_3 = 3k.

For the original weight-at-least-2N/3 complement convention, the parity residual is exactly D(X)=n_0+n_2: a row's number of complement slots is 3-j, which is odd precisely for j even. In particular the row multiplicities use slots even before simplicity is enforced.

Set p=k/N, q_j=n_j/N, rho=q_0+q_2. Let Z_q count X having the specified integer type in the uniformly matched configuration. The 3k marked stubs occupy a uniformly random 3k-subset of the row slots irrespective of which X was specified. Hence the exact expectation is

    E[Z_q] = binom(N,k) multinomial(N;n_0,n_1,n_2,n_3)
             3^(n_1+n_2) / binom(3N,3k).                 (1)

Indeed each row of multiplicity 1 or 2 has three possible slot selections and rows of multiplicity 0 or 3 have one. This is a counting identity, not a test of any unknown inventory.

Define h(p)=-p log p-(1-p) log(1-p) and H(q)=-sum q_j log q_j, with 0 log 0=0; all logs natural. The exponent in (1) is

    Psi(q)=H(q)+(q_1+q_2) log 3-2 h(p),
    p=(q_1+2q_2+3q_3)/3.                                (2)

In fact (1) <= (3N+1) exp(N Psi(q)): upper-bound the binomial and multinomial by their entropy exponentials and use the binomial lower bound exp(3Nh(p))/(3N+1). The latter follows from the largest term of the Binomial(3N,p) probability distribution, at the integer 3k. Stirling's formula supplies the matching fixed-type exponential rate along integer types.

## 2. Global maximizer of the low-residual exponent (rho <= 1/10)

**Theorem.** Fix 0 <= rho <= 1/10. Among nonnegative real row types q with q_0+q_2=rho, sum q_j=1 and p<=1/3, (2) has a unique maximizer at p=1/3, given by

    x = (1+12 rho-sqrt(1+24 rho))/16,
    q = (rho-x, 1-3rho/2+x, x, rho/2-x).                (3)

For rho=0 this is the all-singleton type. For rho>0 all entries in (3) are positive.

**Proof.** Set x=q_2, z=q_3. Then q_0=rho-x, q_1=1-rho-z and
p=(1-rho+2x+2z)/3. The admissible domain is exactly
x,z>=0 and x+z<=rho/2. In particular p>=3/10, q_1>=17/20 and z<=1/20. At fixed x and z>0, differentiating (2),

    d Psi/dz = log((1-rho-z)/z)-log 3-(4/3)h'(p)
             >= log 17-log 3-(4/3)log(7/3)>0,

where the last sign follows from the exact integer inequality 3*17^3>7^4. Continuity at z=0 covers the endpoint, with strictly positive derivative on the interior. Thus z=rho/2-x, including degenerate x=rho/2. There p=1/3. For rho>0, strict concavity of H along this nonconstant affine segment gives one maximizer. The derivative in x at fixed rho on the segment is

    log(q_0 q_3/(q_1 q_2))+2 log 3.

It tends to positive infinity at x=0 and negative infinity at x=rho/2. Its unique zero is 9 q_0 q_3=q_1 q_2, equivalently

    8 x^2-(1+12 rho)x+(9/2)rho^2=0,

whose smaller root is (3) (the other root is outside the segment). This proves the theorem. The rho=0 case has a single admissible point.

Define Phi(rho)=Psi(q(rho)) for (3). This is continuous on [0,1/10] and strictly increasing. For rho>0, differentiate holding x constant at its interior stationary value; the x derivative vanishes. The envelope derivative is

    Phi'(rho)=log(q_1^(3/2)/(3^(3/2) q_0 sqrt(q_3)))>0.

The positivity follows uniformly from q_1>=17/20, q_0<=1/10 and q_3<=1/20, because (17/20)^3 > 27*(1/10)^2*(1/20). At zero Phi(0)=(4/3)log 2-log 3<0, since 16<27.

Consequently the maximum over all types with D/N<=delta for 0<=delta<=1/10 is exactly Phi(delta). The expectation of the total number Z_{<=delta} of subsets obeying both weight and residual inequalities has exponent equal to Phi(delta) as N tends to infinity through multiples of three. The upper bound follows from at most (N+1)^4 admissible types in (1). For the lower bound at delta>0, fix 0<rho<delta, round n_2=floor(N x(rho)) and n_3=floor(N z(rho)), and set n_0=n_2+2n_3, n_1=N-2n_2-3n_3. These nonnegative counts give k=N/3 exactly, D=2(n_2+n_3)<=rho N<delta N, and q tends to (3). By Stirling the exponent tends to Phi(rho); let rho increase to delta. For delta=0 use n_1=N directly.

## 3. Numerical threshold of the first moment (rigorous numerical enclosure)

The included independent rational replay gives these exact outward intervals:

| rho | lower bound for Phi | upper bound for Phi |
|---|---:|---:|
| 0 | -0.174416047921515946 | -0.174416047921515945 |
| 0.03 | -0.008132899554782944 | -0.008132899554782943 |
| 0.03199889 | -0.000000006576178274 | -0.000000006576178273 |
| 0.03199890 | +0.000000033671578032 | +0.000000033671578033 |
| 0.1 | +0.211633108705922892 | +0.211633108705922893 |

There is therefore exactly one delta_star in (0.03199889,0.03199890) with Phi(delta_star)=0.

For every fixed 0<=delta<delta_star, the expected number of these subsets is exponentially small and consequently with probability tending to one the uniformly matched configuration has D(X)>delta N simultaneously for every |X|<=N/3. Positive Phi above delta_star gives only a positive exponential rate for the expectation; it does not prove the existence of a low-residual subset with high probability.

## 4. Connected simple, logarithmic Berge-girth instances with this same positive gap

**Corollary (pure existence).** For every 0<c<1/2 and 0<=delta<delta_star, for every sufficiently large N divisible by three, there exists a connected simple 3-uniform 3-regular hypergraph on N variables and N distinct rows with Berge girth at least c log_2 N and D(X)>delta N for every |X|<=N/3.

**Proof.** Choose c' strictly between c and 1/2 and delta_0 strictly between delta and delta_star. Set the even incidence target girth g=2 ceil(c' log_2 N). In the uniform configuration, count *simple* incidence cycles of length 2ell<g, including 2-cycles of parallel edges. Ordered distinct vertices on both sides give the upper expectation

    (N)_ell^2 * 6^(2ell)/(3N)_(2ell) = O(2^(2ell)),

uniformly for ell=O(log N). For ell=1 this counts the choices of two different stubs on each side and is an upper bound for parallel pairs. In general choose ordered pairs of stubs at each visited vertex (at most six choices), and the probability of the prescribed 2ell distinct pairings is 1/(3N)_(2ell). The displayed bound follows from (N)_ell<=N^ell and (3N)_(2ell)>=(3N)^(2ell) exp(-O(ell^2/N)). Summing the geometric series, the expected number of short cycles is O(2^g). With probability tending to one there are at most O(2^g log N)=o(N) short cycles, and g times this number is still o(N). By Section 3, with probability tending to one the uniform residual bound D(X)>delta_0 N holds, so there exists a configuration having both properties.

For completeness, use the following elementary switch repair (the same kind of switch is already used in the monograph's connected high-girth chapter). Choose one edge e=(u,v) on a short cycle. Choose another edge f=(u',v') not on any short cycle and whose endpoints are farther than g from both u,v. Such f exists: at most g times the current short-cycle count edges lie on these cycles, and the two degree-three balls exclude only O(2^g) additional edges. Both quantities are o(N). Replace the two edges by (u,v'),(u',v), retaining degrees and bipartition. No new simple cycle shorter than g is created. A cycle using exactly one new edge would contain an old path joining far endpoints. If it uses both, its other two paths either join u to v and u' to v' (the latter has length at least g-1 since f was on no short cycle), or join u to u' and v to v' (far endpoints). These cases exhaust the pairings of endpoints when the two new edges are removed. The short cycle containing e is destroyed. Repeat for at most the original number of short cycles. Each switch changes row slot counts at at most two rows, so the absolute change of D(X) is at most two for every X, simultaneously and without knowing X. The girth-repaired configuration has D(X)>delta_0 N-o(N).

Every cubic bipartite component of girth at least g has size tending to infinity: a ball of radius floor((g-2)/2) has the regular tree size. Thus there are o(N) components. A cubic bipartite component has no bridge, because cutting a bridge would require 3(|L intersect S|-|R intersect S|)=+1 or -1 in one shore S, by degree count. Take one edge in each of two different components, and perform the same cross switch. Removing either nonbridge leaves its component connected. New cycles must use both new edges and the two old alternative paths each have length at least g-1, so girth is preserved. After o(N) further switches the incidence graph is connected. The total additional residual change is o(N). For sufficiently large N this yields the claimed strict D(X)>delta N. The graph is simple because g eventually exceeds four; no parallel incidences and no two distinct row vertices share a pair of variable vertices, hence the induced 3-uniform hypergraph has distinct rows. Berge cycles correspond to half-length incidence cycles, so Berge girth is at least g/2 >= c log_2 N.

This proof uses randomness to establish existence only; it is not a statement that random repaired samples efficiently certify the residual property.

## 5. Independent controls and relationship to existing work

- The exact replay \`B2-uniform-regular-first-moment-gap-replay.js\` uses pure BigInt rational arithmetic. For logs, normalize y into [1,2] and expand log y=2 sum_{j>=0} t^(2j+1)/(2j+1) with t=(y-1)/(y+1)<=1/3. Each of 32 terms is rounded outward on a denominator 2^110. The positive remainder is bounded by the geometric sum 2 t^(65)/(65(1-t^2)). The square root in (3) is independently enclosed by integer square root at 84-bit dyadic scale. Rational interval arithmetic gives the strict signs and a decimal outward interval at nine rho values; global derivatives are verified by integer/rational inequalities. Display decimals are enclosures, not machine-float proofs.
- In 13 named sizes N=3,6,9,12,30,60,90,120,180,300,600,900,1500, the exact expected counts for delta=3/100 sum 2,237 admissible integer types using (1) and are each strictly below one; N=1500 has 1,628 types and expectation approximately 2.01355e-9. These are direct counts in the abstract matching probability space, not examples of selected unknown subsets in any supplied hypergraph.
- Independent literal slot-subset count checks at (N,k)=(3,0),(3,1),(6,0),(6,1),(6,2) cover 19,466 choices and agree type-for-type with the multinomial slot factor of (1).
- Existing main \`paper/geometric-transversals/chapters/20-connected.tex\` already includes degree-balance residual relations, fixed positive gaps in its own lift construction, and connected/girth switches. None of the switching technique is claimed new. The present distinct addition is the exact uniform-configuration low-residual row-type exponent, its unique elementary maximizer, and the rigorously bracketed ~3.19989% gap in the direct unconditioned regular model, retained after the standard switch repair. Main \`notes/20_kikuchi_concentration_and_high_girth_hardness.md\` begins with a different independently planted dense random model and high-girth gadgets. Searches for the exact uniform configuration/first-moment topic and the numerical value in main and the shared recent archive returned no matching result; this is a scoped repository novelty check, not a claim that first-moment methods are novel in the literature.
- No claim about the unrestricted minimum, an unknown optimum above delta_star, a decision rule, an algorithm, or any complexity-class implication is made.
