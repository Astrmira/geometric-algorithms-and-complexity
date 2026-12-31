# Stronger two-phase physical certificates at fractions 4/7 and 5/8

This supplement gives exact rational fragment-pattern certificates proving:
- a substantially stronger actual nonuniform energy at μ=11/7 than the previously known three-type example, with only TWO margin types;
- a new distinct arithmetic defect ratio μ=13/8 with genuine strict improvement;
- both strict gaps survive at EVERY integer translation of their fractional part, not just one base level.

These are genuine physical lower bounds on the exact transport invariant D and hence upper bounds on the actual unrestricted geometry cost μ/D. No global optimum or phase-count lower is claimed.

## 1. The two explicit normalized fragment banks

For each case below there are two types A,B with proportion 1/2. The integer fragment values are divided by the stated grid d. Pattern counts are normalized per total T columns by dividing by one common frequency denominator N. A row marked A:k has that positive value k/d in a column of type A. All columns have one pure unit entry; add q−1 more pure rows per column later for integer q≥1.

### Case I: μ=11/7, margins (54/35,56/35), d=35, N=75264

Column pattern / frequency NUMERATOR:

    A [35,19]            28706
    B [35,21]            14302
    A [35,16,1,1,1]       1568
    B [35,16,4,1]         2033
    B [35,16,5]          17747
    B [35,14,7]           3550
    A [35,16,3]           7358

Row pattern / frequency numerator:

    [A:35]                               37632
    [B:35]                               37632
    [A:19,B:16]                          19780
    [A:16,A:19]                           8926
    [B:7,B:7,B:21]                        1775
    [B:14,B:21]                           3550
    [B:4,B:5,B:5,B:21]                    2033
    [A:3,A:3,A:3,B:5,B:21]                   207
    [A:3,B:1,B:5,B:5,B:21]                2033
    [A:1,A:3,B:5,B:5,B:21]                4704

All frequencies are positive, each type column count is N/2, row count is (11/7)N. All per-category slot counts match exactly; every row fragment sum 35 and each column sum 54 or 56. The actual fair energy per column is

    e1 = 76586/60025 ≈1.275901707621825,
    E(11/7)=437/343,
    e1−E(11/7)=111/60025 >0.

This beats the earlier physical three-type energy 562/441 strictly.

The raw type cross Gram per total T is

    B_AB=488573/6585600.

It satisfies the following STRONGER inequality rather than just the ordinary PSD threshold:

    B_AB − (μ−e1)/4 = 14123/46099200 >0.

### Case II: μ=13/8, margins (64/40,66/40)=(8/5,33/20), d=40, N=400

Column pattern / count numerator:

    A [40,24]           153
    B [40,26]            97
    B [40,16,6,4]         3
    B [40,16,10]         94
    A [40,16,8]           6
    B [40,14,12]          3
    A [40,16,4,4]        41
    B [40,16,4,4,2]       3

Row pattern / count numerator:

    [A:40]                      200
    [B:40]                      200
    [A:24,B:6,B:10]               3
    [A:24,B:16]                 100
    [B:2,B:12,B:26]               3
    [A:16,A:24]                  47
    [B:14,B:26]                   3
    [B:4,B:10,B:26]               9
    [A:8,A:8,A:24]                3
    [A:4,B:10,B:26]              82

Again all positive, exact type columns N/2, row count(13/8)N=650, all fragment category slots match, every row sum40 and columns sum64/66. The fair energy and uniform baseline:

    e2=13183/10000=1.3183,
    E(13/8)=337/256=1.31640625,
    e2−E(13/8)=303/160000>0.

This is a new genuine strict defect ratio beyond the previously proved 8/5 and 11/7. Its actual raw cross

    B_AB=321/4000,
    B_AB−(μ−e2)/4=143/40000>0.

## 2. Actual realizations and every integer translation

The counts above are explicit feasible points of the finite fragment program: entries grid 1/d and exact positive type/category slot compatibility. The colored-slot lemma constructs true sparse row-one tables by choosing T a sufficiently large multiple of N, matching like categories and eliminating duplicate cells. Exact resulting raw column energies/aggregate type moments are these listed values. Type-symmetrization then gives legitimate same-column-margin dominated-fair limits. The independent native verifier constructs explicit sparse stocks and checks every cell/slot/margin/energy, not just feasibility arithmetic.

For equal type proportions, write base ratio μ=1+a, margins μ−x, μ+x. After adding q−1 pure rows per column, new μ_q=q+a, margin displacement x unchanged, type cross overlap unchanged (pure rows have zero cross), fair energy e_q=e+q−1. The exact required type PSD condition is the scalar inequality

    B_AB ≥ (1/4)( (μ_q−x)(μ_q+x)/μ_q − e_q )
         = (1/4)(μ_q−e_q−x²/μ_q).

Since μ_q−e_q=μ−e, this is bounded above by (μ−e)/4. Both cases have the strictly stronger inequality verified above. Hence both actual patterns satisfy the required spectral cap at EVERY integer q≥1, with actual q pure rows per column.

The exact unrestricted value theorem and physical score transfer thus imply, for every fixed h and every integer sequence at the indicated ratio,

    D(q+4/7) ≥ q−1+76586/60025,
    C(q+4/7) ≤ (q+4/7)/(q−1+76586/60025),

and

    D(q+5/8) ≥ q−1+13183/10000,
    C(q+5/8) ≤ (q+5/8)/(q−1+13183/10000).

The uniform Euclidean baseline shifts by the same integer q−1, so the additive nonuniform energy gaps 111/60025 and303/160000 remain strictly positive at every integer level.

The previously proved two-margin continuous family at fraction3/5, these new two-phase certificates at4/7 and5/8, and the earlier actual three-type examples show that the phase phenomenon is not isolated to one fractional arithmetic ratio. The two/three phase universality conjecture and the stronger arithmetic-defect strictness conjecture remain unproved. In particular the exact degree-two residual obstruction at ratios m/(m+1) remains a distinct shape constraint; these new sheets include real rows with three or more fragments.