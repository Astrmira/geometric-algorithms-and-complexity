# Fixed-margin spectral purification fails, even above the integer energy

This is a deliberate mathematical falsification control for the new pure-row spectral purification conjecture. It disproves a tempting STRONGER version that would require pure optimizers at EVERY fixed set of margins. It does NOT disprove the unrestricted D conjecture, which optimizes margins too.

## 1. Entire pure fixed-margin architecture impossible for every q≥1

Fix two types A,B each with limiting proportion 1/2, margins

    m_A=q+1/4,  m_B=q+3/4,  μ=q+1/2,

and integer q≥1. Any common fair energy e satisfies e≤f(m_A)=q+1/16 by the exact column square cap.

Suppose every actual table has at least q pure rows per column. Remove exactly q pure rows from every column. There are T/2 residual rows of sum one, residual column total masses 1/4 per type-A column and 3/4 per type-B column. Let t_j be each residual row's total mass in type A, so type B has mass 1−t_j and

    Σ_residual t_j = T/8.

The raw cross-type Gram B_AB per T full columns receives zero contribution from pure rows. By concavity,

    B_AB=(1/T)Σ_residual t_j(1−t_j)
         ≤ (1/2)·(1/4)·(3/4)=3/32.

But the exact two-type spectral dominance is equivalent to

    B_AB ≥ π_A π_B (m_A m_B/μ−e),

because B_iso−B has zero row sums and two-by-two scalar Laplacian PSD iff its off-diagonal value is nonpositive. Substituting e≤q+1/16 yields the necessary cross lower

    B_AB ≥ (1/4)[q+1/2−1/(16(q+1/2))−q−1/16]
          =7/64−1/[64(q+1/2)] >6/64=3/32,

strictly for all q≥1. This is impossible. The argument also holds in actual finite-type limits. Thus this fixed pair of margins admits NO dominated-fair pure-q architecture at any energy, independent of the grid or optimal residual assignment.

## 2. Actual dominated-fair feasible patterns at q=1 and q=2, energy>q

The stronger fixed-margin statement would be vacuously true if these margins had no legitimate general dominated-fair pattern. The following exact finite fragment certificates establish otherwise, with fair energies strictly above q.

Use grid denominator d=8. For each column pattern list its type, positive integer entries (divide by 8), and normalized count per total columns T. For each row pattern list the positive (type, integer value) fragments and its normalized count per T. These are genuine finite fragment SDP certificates from finite-fragment-sdp-for-dominated-fair-value.md: exact nonnegative count+slot equalities and the cap give actual simple row/column matched tables by the proved colored-slot lemma. They are NOT abstract moment vectors without physical realization.

### 2.1. q=1, μ=3/2, m=(5/4,7/4), fair e=25/24

Column patterns and normalized frequencies:

    A [8,2]                 1079/4365
    A [8,1,1]                217/873
    A [3,3,3,1]               37/8730
    B [7,7]                 1459/5820
    B [4,4,4,2]              202/1455
    B [1 repeated 14 times]  643/5820

Row patterns and frequencies (A1 denotes type A value 1/8, etc.):

    [A1,B7]                     1459/2910
    [A2,B1 repeated 6 times]    1079/4365
    [A3,B1 repeated 5 times]      37/2910
    [A8]                        2164/4365
    [B2 repeated 4 times]        101/2910
    [B4,B4]                      101/485

Exact column type counts both 1/2, row count 3/2, all row integer fragment sums 8, column sums 10/14 according to type, and every (type,value) slot count agrees. Both type diagonal energy averages exactly 25/24. Exact cross overlap B_AB=5/48 equals its required two-type PSD threshold

    (1/4)(m_A m_B/μ−e)=5/48.

Thus the spectral cap holds (at equality on its one type-centered contrast mode), and the legitimate general pattern has e=25/24>1 although pure q=1 is impossible at those margins.

### 2.2. q=2, μ=5/2, m=(9/4,11/4), fair e=81/40

Column patterns/frequencies:

    A [8,8,2]                  63/130
    A [3 repeated 6 times]      1/65
    B [8,8,5,1]                82/225
    B [3 repeated 7 times,1]   61/450

Row patterns/frequencies:

    [A2,B1,B5]                  1711/17550
    [A2,B3,B3]                  3397/8775
    [A3,B5]                        6/65
    [A8]                          63/65
    [B1 repeated 8 times]        883/17550
    [B3,B5]                      613/3510
    [B8]                         164/225

Again exact counts, sums, slots, fair diagonal e=81/40 and type cross overlap B_AB=9/80 equal its exact PSD threshold. Thus a legitimate general pattern with e>2 exists even though pure q=2 at these fixed margins is impossible.

These certificates are inferior to the unrestricted uniform energy at the same mean ratios (E(q+1/2)=q+1/4), so they do NOT refute the global purity conjecture. They do show that any proof of that conjecture must exploit optimization over margins, not merely preserve the originally given margin vector while extracting pure rows. In particular the exact scalar pure-row energy maximization theorem cannot be lifted to type-dominated fairness through a simple within-fixed-marginal PSD-preserving rearrangement.