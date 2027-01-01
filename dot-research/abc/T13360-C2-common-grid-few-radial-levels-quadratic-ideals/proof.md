# 253. Imaginary-quadratic lattice-circle counting excludes a full logarithmic factor for ordinary balls with few exact radial levels on a short common integer grid

## The theorem
Fix A>0 and alpha,beta>0. Let P be any stock of N distinct integer points in [-N^A,N^A]^3 (equivalently after one common similarity to a polynomially bounded integer grid). Consider any family of actual ordinary Euclidean balls, open or closed, each containing at least k sample labels, with

      N^alpha <= k <= N^(1-beta),

and suppose the following exact radial-level property holds uniformly over the family:
* all but at most delta_N k of a ball's included labels lie on the union of at most K_N concentric spheres with that **actual ball center**;
* delta_N->0 and K_N=N^(o(1)) as N grows.

The remaining labels may be arbitrary; the center and radius may be real of unrestricted precision and spread. Distinct distance levels can depend arbitrarily on the ball. Then the family admits a strong net drawn from P of size

         o( (N/k) ln(N/k) ),                            (1)

uniformly in the stated stocks, thresholds and families satisfying the given rate functions. In particular, a polynomial-threshold full-log ordinary-ball lower on short common-grid stocks cannot come from a family for which essentially all included labels are supported on only subpolynomially many exact concentric distance levels. This is a scoped result for actual ordinary balls, not shells as separate range queries, and not an upper for unconstrained C2 or arbitrary individually bounded rational denominators.

The arithmetic input is a uniform lattice-circle counting bound independent of the circle's real center/radius and of its plane orientation. We prove it directly by passing from an integer point circle to a positive definite integral binary form and factoring algebraic integer ideals in an imaginary quadratic field. The geometric counting input is main note103's existing sparse actual-ball-incidence theorem.

## 1. Uniform circle counting inside an integer cube

For any real circle C in R³ and H>=2, the number of its integer labels inside [-H,H]^3 is H^(o(1)), uniformly over all such circles; equivalently, for every eta>0 it is at most C_eta H^eta. A point or the empty intersection obeys the same bound. There is no restriction on the circle parameters.

If fewer than three labels occur, the bound is immediate. Otherwise choose three distinct integer labels p0,p1,p2 on C in the cube. They are noncollinear, since a straight line intersects a nondegenerate circle at most twice. Put v1=p1-p0, v2=p2-p0 and n=v1 cross v2, an integer nonzero vector of size O(H²). The circle plane is n dot(z-p0)=0.

The actual center o of C is the unique solution of the three independent linear equations
     2 v1 dot o=|p1|²-|p0|²,
     2 v2 dot o=|p2|²-|p0|²,
       n dot o=n dot p0.
The coefficient bounds and fixed dimension give a common positive integer denominator D<=H^C and numerators of size <=H^C by Cramer's rule (here and below C denotes absolute constant exponents, with harmless fixed factors absorbed for H>=2). In particular no bound on the original real circle parameters is presumed: existence of these three integer points *forces* the relevant rational circle center and plane.

For each included integer point p define the translated-scaled integer vector z=D(p-o). All such z satisfy
         n dot z=0,       |z|²=R
for the same positive integer R<=H^C, determined for instance by z at p0. The map is injective. Permute coordinates so the third normal coordinate c is nonzero, and write n=(a,b,c), z=(X,Y,Z). Eliminating Z via cZ=-aX-bY gives

     (c²+a²) X² + 2ab XY + (c²+b²) Y² = c² R.           (2)

This is a positive definite integral binary quadratic form, whose discriminant is strictly negative because c is nonzero. All coefficients and the right side are bounded by H^C. The map z -> (X,Y) is injective even though not every form solution need satisfy the integral Z divisibility condition.

For clarity let a0,b0,c0 be coefficients of any positive definite integral form and M>0 its right side here. Its discriminant b0²-4a0c0 is negative; write Delta=4a0c0-b0²>0. For a solution
    a0 X²+b0 XY+c0 Y²=M
the algebraic integer
        alpha=(2a0 X+b0 Y)+Y sqrt(-Delta)
in the imaginary quadratic number field K=Q(sqrt(-Delta)) has field norm

        Norm(alpha)=(2a0 X+b0 Y)²+Delta Y²=4a0 M.       (3)

The map into algebraic integers is injective, since the two real rational coordinates in the basis 1,sqrt(-Delta) recover Y and X. It is valid even when Delta has square factors: sqrt(-Delta) is an algebraic integer as a root of a monic integral polynomial, and the maximal ring of integers contains the displayed element. No primitivity or fixed-discriminant assumption for the binary form is necessary.

Use the standard unique factorization of nonzero ideals in the maximal ring of integers of a quadratic number field and the norm identity for principal ideals. For a positive integer t, the number of ideals of norm t in an imaginary quadratic field is at most tau(t), uniformly over the field, where tau is the usual divisor function. Indeed for each rational prime p^e dividing t, p either splits into two distinct ideals of norm p (giving at most e+1 exponent choices), ramifies into one prime ideal of norm p (one choice), or is inert of norm p² (at most one choice). Unique factorization and multiplicative ideal norms give the product bound. A principal ideal of norm t has at most six generators of norm t: generators differ by a unit, and the unit group of an imaginary quadratic field has order at most six. Thus there are at most

                          6 tau(4a0 M)                 (4)

possible alpha values in (3), uniformly even as the field varies. These are ordinary algebraic-number-theoretic facts about maximal orders (not unique factorization of elements in an arbitrary quadratic order). The divisor bound tau(t)=O_epsilon(t^epsilon) for every epsilon>0 can also be obtained directly from prime factorization: for all sufficiently large primes, e+1<=p^(epsilon e/2) for all e>=1, whereas the finitely many small primes each have sup_e (e+1)/p^(epsilon e/2) finite. Multiplication yields the desired bound, allowing even room in the exponent.

In (2) the input t=4a0 M is bounded by H^C absolute, so (4) proves the asserted H^(o(1)) uniform circle count. This proof uses only standard quadratic ideal factorization and norm facts. A supporting primary lecture-note reference is Rudnick, *Imaginary Quadratic Fields*, https://www.math.tau.ac.il/~rudnick/courses/analytic%20number%20theory%202022/imaginary_quadratic_fields.pdf ; the ideal-count identity is also discussed in the primary research article *Covering integers by x²+dy²*, https://www.cambridge.org/core/journals/journal-of-the-institute-of-mathematics-of-jussieu/article/covering-integers-by-x2-dy2/D767FC91FA688562345709324C5FD592 .

This uniform estimate is for a common integer lattice. For per-label arbitrary bounded rational denominators, clearing each point separately need not give a common polynomial-scale grid; the same conclusion is not asserted in that situation.

## 2. Exact radial levels force sparse intersections for actual balls

A physical ball satisfying the theorem has a marked set of all hits lying on its at most K_N exact concentric spheres and at most delta_N k exceptional included labels. The marked spheres can have arbitrary real radii (a zero-radius sphere is one point). For balls with different physical centers, two such exact-level spheres cannot coincide. Their intersection is either empty, a point or a real circle: subtract their sphere equations to get a nonconstant affine plane equation, and intersect with the first sphere.

By section 1 each circle contains at most N^(o(1)) labels of our actual common integer stock P in the polynomial box. This bound is uniform over both spheres and uses no precision restriction on their centers or radii. Counting pairs of exact levels gives for different-center balls B,B' in the given family

      |P intersect B intersect B'| <= K_N² N^(o(1)) + 2 delta_N k
                                  = N^(o(1))+o(k).       (5)

Since k>=N^alpha, the first term is o(k), so the whole bound is o(k), uniformly. Note why we needed a bound on exceptions as well as many marked points: the sparse-incidence theorem below concerns the entire true ball traces, not merely their chosen marked parts.

If more than one ball has the same actual center, keep a smallest true trace containing at least k labels among the given balls at that center. Such a trace exists because on a finite stock the distinct center-fixed open/closed traces are nested by radius (at a tied radius the open trace is a subset of the closed trace). A net for this retained ball automatically hits all original heavier nested traces with the same center. One can make this reduction even for an infinite range family: a finite stock has finitely many traces, choose one witnessing original ball for each distinct trace, then perform the same-center reduction among these representatives. Each retained trace obeys the level hypothesis since its witness was an original ball.

After this reduction, different retained traces have different physical centers, and (5) holds. All are actual ball traces. Closed traces can be replaced by open traces with the same label set using an arbitrarily small radius expansion around the same center (finite strict gaps to excluded labels), for applying the ordinary-open-ball counting theorem. The exact-level argument already gave (5); the minor strictification does not alter a single label or a pairwise overlap. No artificial rounding of the stock or witness curves is used.

## 3. Apply the sparse-incidence theorem and convert counting to a strong net

Use the previously established main repository note

        notes/103_sparse_ball_incidence.md, theorem (1),

which states: for fixed logarithmic bit constant A' and any epsilon>0, there is a constant zeta>0 and minimum k0 such that on any n sufficiently large distinct ordinary 3D rational stock of coordinate numerator/denominator bits <= A' log n, a family of actual open balls each containing at least k>=k0 labels and whose distinct traces intersect in at most zeta k labels has cardinality at most

                           (n/k)n^epsilon.

Our integer stock meets its bit assumption with a fixed A' depending only on A. The centers/radii in that theorem may be arbitrary. For every fixed epsilon, (5) is eventually smaller than its required zeta k (uniformly under the stated rate functions), and k>=N^alpha eventually exceeds k0. Thus the retained actual family has size

                           M <= (N/k)N^epsilon.         (6)

To make the net rather than merely count traces, independently choose each label with probability
                    p=(epsilon ln N+1)/k
(for large N this is below one under k>=N^alpha; for small N select the stock). An original retained trace is missed with probability at most exp(-pk)=e^(-1)N^(-epsilon). For each missed retained trace add any one of its actual labels. The expectation of the total selected size, counting repair multiplicities as an upper bound, is

       p N + M exp(-pk)
          <= (N/k)(epsilon ln N+1+e^(-1)).

So some actual strong net has at most this many labels, and it also hits every original trace removed in the center grouping. Since ln(N/k)>=beta ln N and epsilon>0 can be chosen arbitrarily small, this gives the little-o statement (1). The constants and the phrase "sufficiently large" may depend on epsilon,A,alpha,beta and the specified rate functions K_N,delta_N, exactly as is appropriate to the uniform asymptotic class. We do not claim a sublogarithmic net for arbitrary integer positions without the radial-level hypothesis.

## 4. Near-distance quantization and scope

A simple sufficient version of the radial-level hypothesis is a squared-distance band on a common integer grid when a ball center has common rational denominator d. For integer labels p,p', the difference of squared distances equals
       |p|²-|p'|² - 2 c dot(p-p')
and lies in d^(-1) Z. Hence any squared-distance interval of width W contains at most floor(d W)+1 distinct distance-squared values. If essentially all included labels lie in such an interval with dW=N^(o(1)), then they satisfy the theorem's exact radial-level condition. This observation concerns actual distance levels around the original center, not a proxy center obtained after approximate rounding. The main theorem itself needs no rational center bound. It does not assert that all geometrically thin or near-tangent balls have this few distance levels; the squared-distance interval may span polynomially many lattice levels. In particular the control of dW is a substantive remaining hypothesis, not inferred from coordinate bits alone.

The proof isolates an arithmetic limitation of one possible near-spherical/near-boundary low-overlap architecture. It complements the relative-clearance sparse incidence theorem in packet243 and does not contradict the high-overlap shell constructions in packets248–251 (those are two-boundary ranges and can contain polynomially many exact levels). Nor does the circle count resolve ordinary balls at the critical k=Theta(ln N) when the intersection bound N^(o(1)) can still be much larger than k.

## Exact control
The replay constructs real circles from integer point triples in randomly tilted integer planes, reconstructs their rational centers by exact linear algebra, checks exact integer-to-binary-form and binary-form-to-norm identities on all on-circle grid points, and tests actual pairs of rational-center concentric sphere level banks. A finite exhaustive positive binary-form enumeration also checks the injective norm identity and divisor upper on small variable discriminants. The uniform subpolynomial estimate relies on the standard ideal-count proof above, not on extrapolation of experiments; the ordinary-ball sparse count and the Bernoulli-repair net bound use the stated main103 theorem.
