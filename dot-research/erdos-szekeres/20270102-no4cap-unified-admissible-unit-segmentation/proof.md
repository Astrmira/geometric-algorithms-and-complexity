# Unified exact admissible segmentation for single, rectangular pair, and arbitrary-length column-supported units

This integrates all previously proved unit inequalities into one compatible potential, rather than pretending that their distinct control populations establish universality. It is a complete sufficient theorem for any stock admitting the stated segmentation. The general no-four-cap weighted conjecture remains open.

## 1. Common activated state, potential, and boundaries

Within any consecutive zero-anchor regular-row block, let L_y be the actual maximum same-row A_rp with r tight and p later (absent if no such edge). At unit start y let B be the greatest L from preceding rows of this block, initially absent; b=max(0,B-y). When still relevant, require a witness r,p of this actual maximum with r native to its own origin row (before its next zero anchor) and p before the current unit's zero anchor. An older maximum already activated remains so; a new maximum that expires before the next unit needs no outgoing witness. After a unit update B by the actual maxima of all its rows, not a hand-chosen lower value.

If B>=y and an activated witness of this maximum also has e_p>B, set sigma=1, else sigma=0. This is actual geometric rectangle coverage through column B+1 during lifetime through row B. Use the common potential

    Phi(b)=1/2-2^(-b-1)
    c(b)=2^(-b-2)
    Psi(b,sigma)=Phi(b)+sigma*c(b)<1/2.

Each admitted nonterminal unit proves W_unit-|unit|<=Psi(next)-Psi(current). Each actual terminal unit clears entering Psi. Interiors between arbitrary separator rows of mass<=1/2 telescope and reset as in the zero-anchor separator theorem. Thus any accepted segmentation proves W_regular<=D and W<=D+1, regardless of fees or population.

## 2. Admitted unit types

1. **Singleton.** Use the exact zero-anchor singleton plus rectangle-credit conditions already proved. Newly active maximum must have a native source and early p before next anchor. For old sigma=1, new M=b+1 and enlarged-prefix bad decay, require outgoing sigma'=1; otherwise ordinary barrier/rectangle cases apply. The previous proofs cover weak zero anchors, bad-decay escape, and terminal repayment.
2. **Pair.** First zero anchor tight, second may be weak. M=max(1,b,L_y-y,L_(y+1)-y). Allow oversized tails in either row according to the complete rectangle-both-tail extension. For a nonterminal pair with M>=2 and any oversized point, require outgoing sigma'=1. Native-source activation must occur before the next unit anchor but may be delayed into the second row's gap. Terminal pair and M=1 special cases use their proved unconditional repayment. Incoming rectangular coverage is included.
3. **Long unit m>=3.** Use the arbitrary-length column-supported unit hypotheses: M=max(m-1,b,L values relative to start), all its e<=y+M, every later-row occupied complete positive prefix has a valid surcharge witness (old activated barrier or first-row equal-column point with native tight predecessor r and A_rp>=target row), and all necessary terminal zero support or lone tight top. For old sigma=1, any target row still within lifetime <=B may additionally use that existing rectangle through column B+1 even when its absolute column exceeds B. Future maximal barrier witness must be native-source and activated before the next unit as usual. The artificial minimum m-1 merely provides enough numeric column range for the unit; it is never propagated as an unproved barrier.

The next subsection shows that the long unit uses the *same augmented Psi*, not an incompatible unflagged potential.

## 3. Compatibility proof: long units with entering rectangular credit

Let unit start k, length m>=2, relative column ceiling M>=m-1. Without entering rectangle, the earlier long-unit source envelope is U1=1+2^(-b-1)-2^-M. Every later nonterminal row j=1,...,m-1 has nominal Uj=1-2^(-(M-j+1)) because its positively occupied complete prefix is surcharged and a prefix hole pays all subsequent possible extra. These estimates do not assume native physical placement of the target prefixes. The geometric supports include all earlier old barrier points before the block, and the equal-column source witness can physically arrive late but precedes its equal-column higher-row target.

With entering sigma=1, source row's complete prefix is covered through b+1. If M>=b+1, the stronger first-row lower-prefix estimate saves exactly c(b)=2^(-b-2) relative to U1. If M=b, retain the ordinary envelope. Later nominal estimates are unchanged; any use of the old rectangle through B+1 respects its lifetime y<=B.

The ordinary sum bound is

    W_unit <= m + 2^(-b-1) - 2^(m-1-M),

with the additional saving c(b) when old sigma=1 and M>=b+1. If M>=m, actual b'=M-m and the ordinary right side equals m+Phi(b')-Phi(b). If old sigma=0, outgoing rectangle credit can only help. If old sigma=1,M>=b+1, the extra source savings pay the old credit completely; outgoing sigma' optional. If old sigma=1,M=b>=m, the current rectangle persists through the next anchor because next row<=B, so c(b')>=c(b); the ordinary Phi inequality is already at least as strong as the required Psi inequality. Finally if M=m-1, next relative barrier is zero, and ordinary geometric sum includes a further 1/2 saving beyond m-Phi(b), enough to clear any old credit (even when M=b=m-1 and flag expires). If the artificial minimum exceeds actual maximum the latter case applies and we do not activate the artificial value.

At terminal long unit, last top row has effective mass<=1/2 from supported surcharge including offset zero, or its lone tight zero anchor. Replacing the ordinary last-row nominal gives total at most

    m - Phi(b) - 2^(m-2-M),

and the same source credit saving when M>=b+1. If old sigma=1,M=b, the displayed spare 2^(m-2-b) >= 4 c(b) for m>=2, hence entering augmented Psi is cleared. This proves full compatibility, including transitions out of a rectangle that arose from an oversized pair, and transitions into future rectangles.

## 4. Exact segmentation algorithm

For a chosen all-zero block, precompute actual row maxima L_y and their native-source witnesses, and the running maximum B at every row boundary. The running B depends only on preceding rows, not on which units were chosen. At each boundary its flag is likewise determined by whether there exists an eligible prior witness of that running maximum with e>A, already before that boundary and still in lifetime. Thus unit eligibility and potential are boundary/interval properties; no hidden state from a particular chosen path is required. The existence of an admitted incoming path ensures any still-relevant maximum has its valid activation witness.

Run dynamic programming on positions: directed edge y→y+m iff a singleton, pair or long-unit condition holds. For long units check every required source/old support, column bound and outgoing activation, not merely measured total weight. A path covering the block gives the complete proof by summing the local potential inequalities. For sparse separators choose a partition of zero blocks and separator rows, reset B and sigma at each new block, and apply this same test independently. The verifier exercises all-zero blocks directly; separator-level resets are already separately proved. A naive all-length implementation evaluates O(D^2) candidate intervals with polynomial-time state/support checks; the algorithm's cost is after exact geometric ranks/state extraction. This is a sufficient test rather than a universal segmentation guarantee.

## 5. The prior unique long-only failure is now covered

The previous long-unit-only replay had one unadmitted all-zero block out of 4,870. It was not a missing source-column combinatorial obstruction. Its exact actual table is

    P=((0,910466),(1,17303),(2,697362),(3,479026),(4,332042),(5,397472))
    E=(3,8,2,10,3,3)
    t=(3,8,2,9,2,1)
    D=2
    lambda=(0,1,0,1,2,3)
    e=(0,1,2,10,3,3)
    row maxima (L0,L1)=(2,absent).

The row-zero barrier maximum is delayed to its carried point with e=2, so singleton-only activation fails, while row one is top and has a point of e=10 far above the former pair/long column envelope M=2. This is exactly a terminal oversized-target pair, already admitted by the rectangle-credit pair proof with no outgoing flag requirement. It is now explicitly included in the integrated replay and accepted.

## 6. Exact integrated controls

The native-compatible verify.js recomputes actual GP/no4cap signs, legal pair ranks and backward A/lambda/e states, activation witnesses and rectangle flags, every unit condition, DP path, and exact dyadic Psi inequalities. It independently compares with singleton-only and length<=2 possibilities and records genuinely long-required partitions. It includes repeated long-delay families, earlier oversized-pair/rectangle motifs and their mixed actual cup-shear concatenations, plus the previous unique failure.

Across 1,836 random actual integer stocks at three legal modes plus 211 targeted constructions (5,719 legal tables), 5,015 all-zero blocks are eligible for segmentation and all 5,015 are covered in this corpus. Of these 4,835 admit singleton-only, 120 require pairs but not long units, and 60 require genuinely longer units. Chosen paths contain 813 long units with maximum length 33, 126 long units with entering rectangle credit, 567 true long source-column support checks, 652 two-row units, 357 terminal pairs, 128 late-pair activations and 188 oversized-target pairs. Every exact potential and weighted check passes. Selected paths happened not to exercise a positive-prefix old rectangle support in a long unit; their old-rectangle potential switching is directly exercised. Earlier dedicated pair controls exercised both-row oversized mixture, and their proof is unchanged by the path priority here.

The proof and replay integrate the sufficient unit types, **not a universal existence proof of segmentation**. Remaining open are dense missing-zero rows, arbitrary long units lacking the required source/old support, and unrestricted late/oversized geometry outside the admitted interval tests. The emerging first-occupancy vacant-column credit idea can expand these long unit conditions, but is not asserted in this package.
