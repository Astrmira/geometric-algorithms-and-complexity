# C7: a simple exactly sharp common-span mark family at every odd number of labels

## Result

Under the retained-entering-donor hypothesis of the common-span mark theorem, M <= N-1. This upper bound is attained for every odd N >= 3. For every even N >= 4 the construction gives N-2. It uses rational cubic coefficients and distinct rational constant offsets of O(log N) bits. Both the old and new words are exactly

    0,1,...,N-1,0,1,...,N-1

on the entire real axis, with strict ordinary winner changes. Every specified mark has both entering and outgoing donors retained, exact equal positive width, strictly positive forward shift, and completely disjoint closed spans.

This is a sharper and simpler lower construction for the earlier restricted theorem. No unrestricted marked-pair upper bound is claimed.

## Construction

Fix N >= 3 and put

    h=1/(10N), x_j=j h (j=1,...,N-1), Delta=h/10,
    g(t)=t(t-2)(t-4),
    p_0(t)=0, p_j(t)=p_{j-1}(t)-g(t-x_j),
    d_j=j Delta.

The old adjacent difference is -g(t-x_j), and the new adjacent difference is Delta-g(t-x_j). Distinct leading coefficients are -j. The three roots of g are 0,2,4; the three roots of g-Delta are denoted r_0,r_2,r_4, with

    0 < r_0 < h/4,
    2-h/4 < r_2 < 2,
    4 < r_4 < 4+h/4.

To verify, use g'(t)=3t²-12t+8. On each argument interval [r-7/20,r+1/4] about r=0,4 it exceeds 4; about r=2 it is less than -3. Indeed the endpoints and the unique possible internal vertex t=2 certify each quadratic bound. Integration yields g(0+h/4)>Delta, g(2-h/4)>Delta, g(4+h/4)>Delta, and the stated positive or negative shift; degree three ensures these are all roots. The same derivative signs give simplicity.

## Whole-axis lower words

For t in [r-1/4,r+1/4], all t-x_j are in [r-7/20,r+1/4]. For r=0,4 the function g is strictly increasing on this common argument neighborhood. In either old or new bank the consecutive differences therefore switch from negative to positive as j increases: those j with t>x_j+u are negative, those with t<x_j+u positive, where u=r for the old bank and u=r_r for the new one. The cumulative chain has its unique minimum at the count of negative differences. The ties at x_j+u are exactly between labels j-1 and j, and are ordinary distinct simple winner changes. Consequently every label wins in increasing order in both upward bands.

For r=2 the adjacent differences switch from positive to negative as j increases. Every intermediate label then exceeds at least one endpoint strictly, except that all differences cannot vanish simultaneously because the x_j are distinct and the relevant g restriction strictly monotone. (If there is a zero difference, it is at the maximum transition, not an interior minimum.) The two endpoints exchange exactly once: p_{N-1}-p_0, or its perturbed version, has strictly positive derivative throughout this band, and opposite signs at its endpoints. Thus the lower winner switches simply from N-1 to 0. For times outside the three bands, every adjacent difference has the same nonzero sign because every shifted argument lies in the same root-complement interval; only the appropriate endpoint wins. This establishes the literal whole-axis word.

A common cut can be fixed at t=2, as all labels occur strictly in both upward bands, old and new.

## Marks

In old band r=0 or 4, label j for 1<=j<=N-2 has run

    (a,b)=(r+x_j,r+x_{j+1}).

In the new bank it has run

    (c,d)=(r_r+x_j,r_r+x_{j+1}).

The width in both cases is exactly h. The displacement rho=r_r-r satisfies 0<rho<h/4, so a<c<b<d. The entering donor is j-1 and the exiting donor j+1 in both banks.

Mark each odd j in 1,...,N-2 in both upward bands. Within a band, the following selected old start exceeds the previous selected old end by at least h, whereas the new end moves by less than h/4; hence the closed spans [a,d] are pairwise disjoint. The two upward bands themselves are disjoint. The total is

    M=2 ceil((N-2)/2) = N-1 for odd N, N-2 for even N.

Only the coefficients and offsets, not necessarily the algebraic new crossing times, are rational. Exact equal width follows algebraically from common root translation. This avoids unnecessary rationalizing of the roots, which would not be justified.

## Independent exact control

Run python check.py. It builds the real cubic coefficients by rational polynomial multiplication, checks the increment identity, derivative bounds and exact rational root brackets, verifies old and new strict minima at rational samples lying inside both old/new runs, old ties and outsider gaps, and the full collection of signs controlling all other increments at every new algebraic tie. The new ties themselves use the exact identity g(r_r)=Delta. Middle-band and exterior rational samples are also checked.

14 stocks N=3,...,10,17,32,33,64,65,129; 372 actual marks; 165,624 exact strict winner comparisons; 756 old ties; 53,374 derivative/root/sign checks. SHA-256 0793a8eda29c12013ae283f9549b2f9dbe7d2ed1a5ecc54154f83cb283e19aa9. Analytic proof, not extrapolation from this finite control, gives all N.
