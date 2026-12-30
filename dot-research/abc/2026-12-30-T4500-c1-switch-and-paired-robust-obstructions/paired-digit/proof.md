# Paired-digit sign-rank obstruction persists locally at shifted/scaled precision windows and through cloning

This is a robustness addendum to the six-label, 32-query sign-rank-six certificate for the original paired table, with k₀=12, m₀=4, a₀=20, b₀=16. It proves that the obstruction is not confined to the initial precision levels or a few special addresses.

## 1. Shift and odd dilation embedding

In a larger paired table choose nonnegative integers c,j₀ and an **odd** positive integer q, with
    k' ≥ c+12q,    m' ≥ j₀+4q,
    a'=k'+2m',    b'=k'+m'.
For each original label of layer i map its layer to i'=c+q i. Map original horizontal bit r to index c+2j₀+q r, and vertical bit r to c+j₀+q r. Query strings s,t are embedded by those same maps and every original precision j is mapped to j'=j₀+q j. Unmapped positions start at zero. The mapped indices fit the new bit lengths by the two inequalities above.

We must enforce every paired label equation u'_(i'+2h')=w'_(i'+h') for h'=0,…,m'. In the middle interval j₀≤h'≤j₀+4q, if h'=j₀+q h then it is exactly the mapped original pair. If h'−j₀ is not divisible by q, neither index is a mapped position: for the u index, divisibility of 2(h'−j₀) by odd q would imply divisibility of h'−j₀. Thus both bits are zero. For h'<j₀ set the horizontal paired bit to the vertical bit already present (if any); all these horizontal positions are strictly below the smallest horizontal read index i'+2j₀, so they never affect the tested comparisons on this label. For h'>j₀+4q set the vertical paired bit to the horizontal bit already present; these vertical positions are above the largest vertical read index i'+j₀+4q, so they are likewise untested. Missing original positions remain zero, including the required zeros below horizontal layer index i' and above vertical position i'+m'.

Now the horizontal read starts at i'+2j'=c+2j₀+q(i+2j), precisely the index corresponding to the original read. All read mapped bits match the original comparison, and read unmapped bits are zero. The below-read repairs do not matter. Similarly the vertical read goes through i'+j'=c+j₀+q(i+j), exactly the original vertical read, with the above-read repairs irrelevant. It follows that every one of the 32 actual queries has precisely its original six-label sign mask.

In particular q=1 works for **every block of five consecutive precision levels j₀,…,j₀+4 and any block of twelve consecutive layers** of the larger paired table. More generally any odd-step arithmetic progression of five precision levels is obstructed under the stated available layer count. There is no claim for an arbitrary set of five levels or for even-step dilation; in the latter case the extra intermediate pairing constraints need not be preserved.

## 2. Exact clone expansion and disjoint copied witness banks

For a mapped label, the horizontal bits at i'+1,i'+3,…,i'+2j₀−1 are all unpaired and below every tested horizontal read index. Choose them arbitrarily. This gives exactly B=2^j₀ distinct labels of that type with the same tested 32-column sign pattern. The six types remain distinct because their original mapped address bits or layer numbers distinguish them. There are six groups of B actual label columns in each such expanded witness bank.

Further choose arbitrary **common padding** in vertical bits 1,…,c and horizontal bits c+12q+2m'+1,…,a'. These positions are outside every paired constraint of the six mapped labels. All queries always read them, so set their query bits to the same common padding. There are
    2^c ·2^(k'−c−12q) = 2^(k'−12q)
distinct padding choices, each giving a witness bank of six B-label types and 32 queries. Different banks have disjoint physical address labels and query parameters. A query from one padding bank strictly misses every label in a different padding bank because some read padding bit differs. This is a statement about the exact designated table, not about arbitrary extra queries.

## 3. Robustness consequences, with the counted scope explicit

Within one expanded bank, if all 32 query rows are retained, deleting fewer than B original address columns leaves at least one address of every type and thus the original rank-six submatrix. More generally deleting columns or modifying sign entries, with total number of such operations <B, leaves at least one completely unmodified column of every type (a modified entry damages at most one column). Hence an exact ball3/affine4 sign representation of what remains requires at least B such modifications or deletions in that bank, if rows are kept. This is at least a 1/6 deletion fraction of its 6B columns when only deletion is allowed, or a 1/192 sign-edit fraction of its 32·6B within-bank entries when only sign edits are allowed. The same count adds over the disjoint padding banks.

A single removed query row may remove the sufficient certificate, and no robustness against arbitrary row deletion is asserted. The entry fraction just stated refers to the explicitly specified **within-bank** entries; there are many additional cross-bank negative entries and many unchosen rows/labels in the full table, so no constant uniform error fraction for the entire giant incidence matrix is inferred. This result also does not preclude a modified paired construction with a different set of digit constraints.

## 4. Exact controls

The replay embeds the original certificate into multiple translated and odd-dilated parameter banks, enumerates all hidden-bit clones and all padding choices for each tested bank, validates every new pairing bit and missing-bit zero, recomputes all original masks on every clone, and verifies cross-bank negatives. Five banks include q=1,3,5, offsets j₀ through 6, and 49 disjoint padding banks. They check 5,574 distinct actual clone labels, 82,206 legal pairing bits, 22,296 missing-bit checks, 1,568 distinct query rows, 178,368 within-bank exact mask signs, 1,837,056 cross-bank strict non-hit masks and all 49 complete antipodal class banks. This independently certifies the extension from the original integer witness.
