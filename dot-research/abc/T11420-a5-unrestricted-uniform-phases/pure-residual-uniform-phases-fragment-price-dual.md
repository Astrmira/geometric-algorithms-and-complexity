# Exact fragment-price dual for ALL pure residual architectures at a=m/(m+1)

This is an independent strengthening of the degree-two residual graph theorem. It proves the uniform Euclidean fair energy for these fractions WITHOUT any restriction on residual row degree, residual column fragmentation, covariance, or type count. Its sole architecture assumptions are the existence of the integer pure core and residual margins at most one. A separate subsequent theorem removes even those assumptions; they are retained explicitly here to isolate this dual.

## 1. Statement and price function

Fix integer m≥2. Put

    a=m/(m+1), b=1/(m+1), A=a−b,
    K=a²+b², e0=aK, β=2b−3K<0.

For a pure-q actual row-one finite-type fair bank at mean q+a, remove q exact pure unit rows per column and suppose every actual residual column margin lies in [0,1]. Let e be the common limiting residual energy per column. The residual row-count ratio tends to a, and residual fixed margins have arbitrary finite limiting types. There is NO assumption of residual rows having two fragments or of any type spectral dominance.

**Theorem:** e≤e0. Uniform residual stars attain e0, hence this entire pure-row residual class has exact value q+e0=E(q+a). The case m=1 (a=1/2) is already exact by the individual column square cap E=f; the dual below is for m≥2.

Define a piecewise fragment PRICE p on [0,1]:

    p_s(t)=t³+A t²−a²t                 for 0≤t≤1/2,
    p(t)=p_s(t)                        for 0≤t≤1/2,
    p(t)=−p_s(1−t)                    for 1/2<t≤1.

The discontinuity at 1/2 is intentional. Pure unit entries and zero entries both have price zero.

For 0<t≤1/2, p_s(t)<0 because t²+A t−a² increases in t and its value at 1/2 equals −(a−1/2)²<0. On nonnegative u,v with u+v≤1/2,

    p_s(u+v)−p_s(u)−p_s(v)
      = u v [3(u+v)+2A] ≥0.

Thus p_s is superadditive on its used interval (strict for u,v>0). If a real row has no entry >1/2, its sum of prices is nonpositive. If it has one large entry t>1/2, all other entries total 1−t<1/2, and their prices sum≤p_s(1−t), exactly canceled by p(t). There cannot be two >1/2 entries in a row. Therefore for EVERY nonnegative row-one partition, with arbitrarily many fragments,

    Σ_row p(entry) ≤0.                                  (RowPrice)

## 2. The column lower bound

The key analytic lemma is the following.

For every residual margin r with sqrt(e0)<r≤1, there is a positive number c=c(r) such that EVERY nonnegative column partition (v_j) of total r obeys

    Σ_j p(v_j) − c Σ_j v_j² ≥ β(r−a) − c e0.            (ColumnPrice)

No restriction on the number of positive pieces. This coefficient depends only on the fixed column margin, not on its choice of pattern or on any other column.

### 2.1. Choice and positivity of c(r)

Let x=r−a, P0=a²−e0=a b A>0, Γ=r²−e0=P0+2a x+x²>0, and

    J=2b A+(2+b)x−x².
    c = [p(r)−β x]/Γ = 1−x J/Γ.                       (Coeff)

Since r≥sqrt(e0)>1/2, the price p(r) here is from the large branch. The exact expansion behind Coeff is

    p(a+x)=P0+(2b−K)x−(1+b)x²+x³.

We record bounds used below.

If x≥0, then x≤b, J>0. The numerator p(r)−βx is positive because p(r)≥0 and β<0 (at x=0 it is P0>0). Thus 0<c≤1. Moreover c≥A, since

    [c−A]Γ = 2b P0+2b x−(2−b)x²+x³ >0

for 0≤x≤b (the middle two terms sum≥2b x−2x²≥0).

If x<0, write v=−x>0. Since sqrt(e0)/a=√(a+b²/a)>3/4 for a≥2/3,

    v≤a−sqrt(e0)=P0/(a+sqrt(e0))≤(4/7)b A.            (vBound)

Also b A≤1/8, so

    J=2bA−(2+b)v−v²
       ≥b A[2−4/3−(16/49)(1/8)]>0.

Consequently c>1>A>0. This proves every c(r) positive and, in both sign branches, c≥A.

### 2.2. Small-piece lower envelope

Put

    L(c)=min_{0≤s≤1/2}{ s²+(A−c)s−a² }.

For every small fragment s≤1/2,

    p_s(s)−c s² ≥ s L(c).

Since c≥A, writing k=c−1, the minimum is
- at s=(c−A)/2 if c≤2a (=A+1), value −a²−(c−A)²/4;
- at s=1/2 if c≥2a, value −a²+1/4+(A−c)/2.

We prove

    H(r):=r L(c)−β x+c e0≥0,                           (Small)

with strictness whenever x≠0. This will establish ColumnPrice for all-small columns.

When c≤2a, substitution of c=1+k, A=1−2b, K=a²+b² gives the convenient exact expression

    H=2a A x + k(a² A−b x) − r k²/4.                 (H)

Indeed c−A=2b+k, K−b=aA, and β=2b−3K.

**Branch x≥0.** At x=0, c=1 and H=0. For x>0 put R=J/Γ (positive), k=−x R. Since

    2Γ−aJ=x[a(2−b)+(2+a)x],
    2Γ−rJ=x[2−5b+5b²+A x+x²]>0,

we have rR≤2. Divide H by x² and use b−1/2=−A/2:

    H/x²
      = a A[a(2−b)+(2+a)x]/Γ + bR−r R²/4
      ≥ (A/Γ)[a(a(2−b)+(2+a)x)−J/2] >0.

The final bracket is

    [a²(2−b)−bA] + [a(2+a)−(2+b)/2]x + x²/2,

all coefficients positive for a≥2/3, b≤1/3 (first ≥20/27−1/8, second ≥16/9−7/6). The second displayed 2Γ−rJ positivity follows 2−5b+5b²>0 and x≥0. This is an exact analytic proof, not a sampled discriminant.

**Branch x<0 with c≤2a.** Use v=−x and 0<k≤A. From the first identity 2Γ−aJ and vBound,

    k=vJ/Γ
      = 2v/a + v²[a(2−b)−(2+a)v]/(aΓ)
      ≥ 2v/a + 4 v²/(3Γ)
      ≥ 2v/a + 4 v²/(3 P0).

Indeed a(2−b)−(2+a)v≥(4/3)a, since a(2/3−b)≥2/9 and (2+a)v≤3/14 by vBound, bA≤1/8. Also Γ≤P0 since r<a.

Now H as a function of k is

    H(k)=−2aA v+k(a²A+bv)−r k²/4.

For k in [0,A] its derivative is at least a²A−r A/2≥aA(a−1/2)>0. At k0=2v/a (which lies ≤k≤A),

    H(k0)=(2ab−r)v²/a² ≥−(A/a)v².

Using the strengthened k−k0≥4v²/(3P0), the derivative lower gives

    H(k)≥−(A/a)v² + [aA(a−1/2)]·4v²/(3P0)
         = A[2/(3b)−1/a] v² >0,

since a≥2/3 and b≤1/3.

**Branch c≥2a.** This only occurs x<0. The capped small envelope gives

    H(c)=r[−a²+1/4+(A−c)/2] −β x+c e0.

At fixed r, its derivative in c is e0−r/2≥a(K−1/2)>0. Thus lower at c=2a, which is exactly H(k=A) from H. Write

    H(A)=A[ A a(a−1/4) − (7a−3b)v/4 ].

By vBound, the subtracted term ≤A b(a−3b/7)<A ab; and a−1/4>b because A≥1/3>1/4. Hence H(A)>0. This completes every case of Small, with strictness for r≠a.

### 2.3. A large piece plus arbitrary small fragments

Let a column partition of total r≤1 contain no fragment >1/2. Then summing the small lower envelope and Small gives ColumnPrice directly.

Otherwise it has exactly one large entry P∈(1/2,r]. All other entries total r−P and are small, giving

    Σ p(v)−c Σv² ≥ g(P)+(r−P)L,
    g(P)=−p_s(1−P)−c P².

The function g(P)+(r−P)L is strictly concave on the entire CLOSED interval [1/2,r] when g at the left endpoint is understood as its large-branch limit: its second derivative is −p_s''(1−P)−2c=−6(1−P)−2A−2c<0. Therefore its minimum is at an endpoint. At P=r it equals

    p(r)−c r² = β x−c e0

by the definition of c. At P=1/2 the large-branch value is −p_s(1/2)−c/4≥p_s(1/2)−c/4≥(1/2)L (p_s(1/2)<0), so g(1/2)+(r−1/2)L≥r L≥target by Small. Concavity proves ColumnPrice for all possible P, irrespective of the size or number of remaining small fragments. This also handles the intentional price jump at half exactly; a literal 1/2 entry in an all-small partition uses the earlier small branch.

At r=a, c=1 and the all-small lower is sharp only when all positive fragment sizes equal b (the unique minimum of the quadratic s²+(A−c)s−a²), hence exactly m pieces. A one-large partition is sharp only at P=r (unsplit), by strict concavity and the strict half-endpoint inequality. For r≠a the Small gap is strict, and likewise every partition other than the exactly unsplit large one has strict slack in ColumnPrice. This equality characterization is supplemental; the upper theorem below needs only the inequality.

## 3. Sum the actual row/column inequalities at fair margins

Suppose a candidate pure residual fair limit had e>e0. Every limiting residual margin r_a obeys r_a²≥e (single-column energy cap), so r_a>sqrt(e0). Hence all actual type margins for sufficiently large dimensions lie inside the domain of ColumnPrice; c(r) is finite positive and converges on each of finitely many positive-density types. Apply it to EACH true column of each true residual table, with its actual fixed type margin, not its expected energy.

Summing over columns and comparing RowPrice summed over rows gives

    0 ≥ (1/T)Σ_all entries p
      ≥ β (M_res/T−a)
         +(1/T)Σ_columns c(r_i)(E_col,i−e0).

Average over the actual table mixture and let dimensions grow. The first term vanishes by true residual ratio. The second tends to

    (e−e0) Σ_a π_a c(r_a)>0

by actual fixed-type fair energy and c(r_a)>0. Contradiction. Thus e≤e0 without any PSD condition.

For the exact upper, uniform actual residual stars with aT unsplit margin a columns and bT split margin a columns (each m fragments b) pair row (a,b), achieving e0. Real q pure rows supply integer part and a single uniform margin type has the required dominated covariance by symmetry. Therefore q+e0 is the sharp value over the entire pure-core residual class. No nonuniform fair mechanism with more complicated row fragmentation can surpass it.

For completeness equality e=e0 also forces limiting margins uniform. If a type has margin exactly r_0=sqrt(e0), its column square cap is saturated in average, so its largest entry tends to its entire margin in average: Σ squares≤r·max(entry). Since r_0>1/2, almost all its energy is carried by one large entry approaching r_0 and the remaining mass tends zero. Its average price consequently tends to p(r_0), as small prices are bounded by a constant times fragment mass. At the boundary Γ=0 and x<0, the numerator in Coeff equals −xJ>0 by vBound, so p(r_0)>β(r_0−a), a strict dual gap. For other nonuniform r>sqrt(e0) use ColumnPrice normally; Small is strictly positive when r≠a, and the concavity endpoint proof bounds any non-unsplit one-large gap below by H(r)(r−P)/(r−1/2). Since r²−E_col≤2(r−P) (and all-small gap≥H), type fair energy e0<r² forces positive average gap. These strict gaps contradict RowPrice under the common zero-deviation mean. Thus all positive-density types have r=a. At that margin, equality in the row superadditivity and column price requires the uniform one-large-unsplit / m equal-small-split pattern in the limit; for exact geometric equality it is the usual stars.

This proof is a standalone dual for pure residual arrays with real margins≤1. The next theorem's full-column extension handles arbitrary nonpure integer-core tables and high margins separately.