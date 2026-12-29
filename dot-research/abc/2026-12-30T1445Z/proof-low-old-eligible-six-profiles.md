# All ordinary-neighbor corners eligible at degree three; two short positive multi-M faces cannot contribute net weight

## Degree-three eligible-corner sharpening

In an individually contact-irredundant normalized stock, let A be a remaining degree-three old. For any face-corner occurrence of A (including a nonsimple or bad face) with two boundary requirements h,k, suppose the boundary neighbor B across ordinary h is an actual old word (suppressed S or unsuppressed of arbitrary degree) and is whole-word-compatible with k-negative. Then this corner can be counted as eligible, without needing k ordinary or B suppressed. Every such eligible corner, together with all pure and good ordinary-pair corners, totals at most one at A.

Indeed its near-boundary artificial diagonal along A--h--B in the chosen face wedge has the original noncrossable property: any actual A-source signed conflict path avoids every other A direct-contact coordinate (by semantic irredundance) and if its source is h leaves via M and cannot revisit that coordinate. Hence it cannot cross the thin diagonal, which may only cross comparison wires incident to h. The target B is compatible with both adjacent A requirements and directly contacts h, exactly the needed artificial-star hypothesis. If two distinct corners were selected at degree three, their boundary contact pairs together contain all three A direct requirements. Their two target old labels must be distinct: if the same target word B were compatible with both pairs, it would be whole-word-compatible with each A requirement, and pair consistency with A's feasible direct triple implies both A and B witnessed in one state, contrary to disjointness. The two near-boundary diagonals can be chosen internally disjoint in their distinct local wedges (also when the face repeats), as in the existing irredundant eligible theorem. The distinct-target block of two consecutive corners now violates the exact shortest alternating signed-route argument. This proves the degree-three extension.

Call a bad corner counted by the extended local condition eligible. In the D=0 regime sum their count N_bad jointly with every pure and good corner. The stronger exact global inequality remains

    P+W_good+N_bad<=r,
    2n−4t<=W_bad−N_bad−2c_0.

An individual **ineligible** degree-three old corner therefore obeys, whenever its boundary neighbor across an ordinary pole exists, the full-word incompatibility of that neighbor with the other adjacent boundary negative. This conclusion uses only the absence of eligibility at that corner (not an all-pure or zero-residual assumption); it is the virtual-neighbor rule. If the other neighbor is an S word, it is exactly outer negative incompatibility by pair consistency. If both adjacent W edges represent remaining low olds, it is the full-word incompatibility in the direction of whichever corner is ineligible. The same count can equivalently be understood as residual capacity after all pure and good corners.

## Every O1,M2,S4 octagon has an eligible corner

Let a bad reduced facial walk have O=1,M=2,S=4,B=0,length8. Assume its one degree-three old corner A is ineligible.

A repeated M with immediate reversal at its leaf q gives the boundary block p--M--q--M--p and a remaining expanded W walk of five old paths (one A,four S) with hidden occurrence order p,h1,h2,h3,h4,p. All h_i occurrences are ordinary. For the two consecutive W paths between h1 and h3 at least one is S; the virtual-neighbor or two-S rule yields F(h1,h3). The gate occurrences p,q,p are consecutive, so gate-free occurrence descent forbids every exterior E from h1 to any boundary pole except q (choose a gate-free arc within the W chain, including to p). A full F(h1,h3) cannot be exterior and must have a first interior comparator preceded by some exterior incompatible prefix. Only q is possible, hence h1-negative forces p-negative. The W word connecting p and h1 then has a redundant p requirement, contradiction. This includes repeated ordinary vertices, and if h3 equals h1 or p the incompatibility itself immediately contradicts individual or adjoining-word feasibility. The physical q leaf cannot occur in W.

Any nonempty repeated M split leaves total length6 in the two remaining lobes, each at least four because no other M dart remains and immediate C/S reversal impossible. Contradiction. Other repeated C/S edges after removing the repeated-M case similarly split two nonempty lobes, neither able to reverse any edge immediately, each length>=4, total6, impossible. With no repeated edge, repetition of a vertex would split into two simple four-cycles, O1,M2,S4 in total. The old cannot repeat; the unique lobe containing the old is the type-one O1,M1,S1 (the O1,M0,S2 cycle has incompatible outer endpoint negatives required by its old), leaving a forbidden O0,M1,S3 cycle. The latter has an S path of length three with endpoints a,d matched: the first two S words force F(a,c), hence c-negative implies d-negative, making the final S word redundant. Thus the octagon is simple.

Compress all old paths to W. There are two nonempty W runs separated by the two distinct M sides; they have lengths 1+4 or2+3. In either case the shorter run consists entirely of S paths (otherwise the longer run would have at least three consecutive S). Write the long run from q to r and short run from s to p, with p--q and r--s matched.

For 1+4, let its intermediate long hidden poles h1,h2,h3. Both the first and last pairs of W edges contain an S (there is only one A). Therefore virtual outer incompatibilities give F(q,h2), F(h2,r), forcing any h2-negative witness to have both p,s negative. An actual old word adjoining h2 has such a witness, and then overlaps the shorter S(s,p). Contradiction.

For 2+3, the short double S makes F(s,p). The long run q,u,v,r has F(q,v),F(u,r). Thus its middle W word with both u,v negative forces both p,s negative, contradicting F(s,p).

So the initial assumption of no eligible corner fails. Such an octagon has w=1 but consumes at least one eligible corner; its net contribution w−N_bad,F<=0. This is a local theorem and imposes no pure saturation, global paid count, or simple-boundary hypothesis.

## Every O2,M2,S4 decagon has an eligible corner

Assume both remaining degree-three old corners of this decagon are ineligible. Every adjacent W pair containing an S obeys the same virtual outer-negative rule as in b5-two-M-zero-deficit-decagon-analytic-proof, and adjacent remaining old pairs obey the same two directed whole-word incompatibility rules. Its repaired matching-leaf case and remaining physical repeated-edge / repeated-vertex lobe exclusions rely only on virtual-S, contact irredundance, and existing conditional side splices; no degree-three old's actual pure corner is used after establishing the virtual-neighbor rules. Its simple 1+5,2+4,3+3 W-run proof consequently also applies unchanged. Contradiction. Thus w=2 for this face requires N_bad,F>=1, giving net contribution at most one. This conclusion holds for arbitrary degree-three normalized stocks, independent of other faces and global pure deficit.

## Consequence for nine paid pairs

Assume the already established reduction to t=9,n=19,D=b=0,X=4. Any positive bad face has length>=8, using at least four excess; if there are two positive faces, both are length8 O1,M2,S4, each with net contribution <=0 by the octagon result. So a remaining candidate needs exactly one face of positive net weight at least two.

Its length is at most12 and its exact occurrence tuple O,M,S has w=O+S−2M, with M>=2, S<=2(O+M), ell=2O+S+M. The O=0 case has w<=0; O1,M2,S>=5 is impossible by the three-positive-run argument of the through-eight proof. Length10 O2,M2,S4 has net weight <=1 by the new decagon theorem. The precise remaining inventory tuples are therefore

    ell=11: (O,M,S,w)=(2,2,5,3), (3,2,3,2);
    ell=12: (1,3,7,2), (2,2,6,4), (3,2,4,3), (4,2,2,2).

These six inventories are **necessary possibilities**, not claims of realizability. The length11 cases have one other unit of (ell−4) excess in the whole stock; length12 uses it all. The first, third and fifth of the six need respectively at most 1,0,1 eligible corners on the displayed bad face to leave net contribution at least two; the others require at most w−2 as well. All prior zero/negative bad facial weights and any other bad eligible corners can only tighten these requirements.

For an independent small local control, see the separate simple one-old three-M run argument in the next note. The t=9 ceiling remains unresolved pending exclusion of these residual face inventories including their nonsimple occurrences.
