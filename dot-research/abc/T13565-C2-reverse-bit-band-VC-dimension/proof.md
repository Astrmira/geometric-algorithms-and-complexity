# 259. Exact VC dimensions and convexity of reverse-bit annular digital-band traces

This is an independent combinatorial structure theorem for the deterministic reverse-bit digital stock underlying the actual two-boundary shell construction. It deliberately separates the abstract trace system from physical single-ball realization: it proves that the simplest VC-dimension obstruction cannot rule out the latter. It does not construct actual ordinary balls at general depths.

## 1. Trace family

Let words w∈{0,1}^n label the 2^n reverse-bit stock sites. A query consists of two binary reference words x and y in the original and the right-to-left reading order, respectively. Let i(w) be the first mismatch index of w with x from the left, and j(w) the first mismatch of rev(w) with y. If there is no mismatch on one side the word is excluded. For a layer-sum 2<=L<=n define

    B(x,y,L)={w: i(w)+j(w)=L,
                w_(i(w)) = w_(n+1-j(w))}.

The two mismatching data bits must agree, which is the equal-sign rule in the preceding positive annular-product construction. Because L<=n the two mismatch positions do not coincide. The query bits opposite these data bits are thereby fixed. The system is exactly the strict shell/slab digital band trace family on the reverse-bit stock at those L, from packets 249 and 254/255; only the combinatorial rule is used below. Query words may be extended arbitrarily after the L-th bit, since no included word uses either mismatch index beyond L-1.

Let B_n be all such ranges for all L<=n, C_n all prefix and suffix cylinders (including full and empty as convenient), and A_n=B_n∪C_n. A cylinder is the set of words with a specified complete prefix, or specified complete suffix. Let K_n be the critical range family with L=n.

**Theorem.** VCdim(A_n)<=4 for every n, hence VCdim(B_n)<=4. The bound is attained even by B_n for every n>=6. Also VCdim(K_n)<=3 for every n, and is attained for every n>=4.

There is a stronger trace convexity statement used in the proof: if an original band hits words in several different layers i(w), then selecting its extreme two layers and any intermediate layer in a new band forces the new band to contain *all original hits between those extremes*, unless the selected extremes are not distinct original layers. The statement also holds when the new range is a prefix or suffix cylinder. This is a rigidity of the trace architecture, not a metric or oriented matroid theorem for actual balls.

## 2. Two-word endpoint identities

For two distinct words u,v write a(u,v) for the left-first difference index and b(u,v) for the right-first difference index. If an original band with layer sum L contains them at layers i(u)<i(v), then

    a(u,v)=i(u),  b(u,v)=j(v)=L-i(v).                          (1)

Indeed v matches the left query through position i(u), at which u mismatches, while u matches the right query through position j(v), at which v mismatches. All earlier comparison positions agree on each corresponding side. This identity does not depend on the equal-sign rule.

Two words in the same layer i share their first i bits and last j=L-i bits, since these bits are uniquely prescribed by the left and right mismatch pattern (including the mismatched bits). Conversely any word sharing those first i and last j bits of an included word belongs to that same layer of the same range. The equal-sign rule is then inherited. In particular on the critical family L=n, a layer has at most one word: these two fixed prefixes/suffixes jointly specify all n bits.

## 3. Three-layer convexity

Fix an original band with L=L0. Choose included words u,v,w at layers i_u<i_v<i_w and write j_t=L0-i_t for each. Let B' be another band of layer sum L' containing u,w and v. Use i'_t,j'_t for the new mismatch indices.

First suppose i'_u=i'_w. The common prescribed first i'_u and last j'_u bits shared by u,w lie strictly before their first disagreement and strictly before their last disagreement in the right reading order, respectively. By (1), i'_u<i_u and j'_u<j_w. Every original hit with layer between i_u and i_w shares the first i_u-1 bits and last j_w-1 bits of the original query, hence the same new prescribed prefix and suffix. All such original hits belong to B'.

Next suppose i'_u<i'_w. By (1) for u,w and the original/new ranges,

    i'_u=i_u,   j'_w=j_w.

The new layer of v cannot be strictly before or equal to that of u: in the former case their first difference would be i'_v<i_u instead of the original i_u; in the latter case they would share the first i_u bits despite differing at i_u. Similarly it cannot be strictly after or equal to that of w, using their right-first difference j_w and the last prescribed bits. Thus i'_u<i'_v<i'_w. Apply (1) to v,w and u,v, respectively:

    i'_v=i_v,   j'_v=j_v.

Their sum forces L'=L0. Consequently the new layers and both mismatch positions of u,w are exactly their original ones. Now consider any other original hit z with layer t between i_u and i_w. If t equals an extreme, it shares its first and last prescribed bits with the corresponding extreme word, and hence hits the new range. If i_u<t<i_w, the new left query matches w through t because it matches w through i_w-1. The original left query does so as well. Thus the first new mismatch of z is still t, with exactly its original mismatched bit. The new right query matches u through the right mismatch position L0-t of z, just as the original query does, since L0-t<j_u. Its second mismatch and data bit are also unchanged. In particular the equal-sign rule is preserved. Thus every such z is included.

Finally suppose i'_w<i'_u. For the same pair u,w, (1) gives i'_w=i_u and j'_u=j_w. If i'_v differs from i'_w, the first disagreement of v,w must equal the earlier of these new layers, at most i_u. But originally a(v,w)=i_v>i_u, contradiction. So i'_v=i'_w, hence v is before u in the new range. The right-first disagreement of v,u must be j'_u=j_w by (1). Originally it is j_v>j_w, again a contradiction. This reversed-order case cannot include any original middle-layer word.

For a prefix cylinder containing u,w, its prescribed length is strictly smaller than a(u,w)=i_u; all the words at intervening original layers share this prefix. For a suffix cylinder the same argument uses b(u,w)=j_w. Thus the conclusion also holds for cylinders. The proof is valid for an arbitrary selected substock, not just the full digital sequence.

**Consequence.** If a set S of words is fully contained in some band and represents at least three distinct layers of that band, then S cannot be shattered by the enlarged family A_n unless |S|=3 (one word in each of three layers). Indeed choose one representative of the minimum and maximum layer and a representative of a strict intermediate layer. Any new query containing these three includes the entire S by the established convexity. The pattern including these three and excluding any fourth word is impossible.

## 4. Two-layer quotient

Suppose S is fully cohit in some original band with exactly two distinct layers, with nonempty groups U,V at i_U<i_V and corresponding j_U>j_V. For every u∈U and v∈V, (1) gives

    a(u,v)=i_U,  b(u,v)=j_V.                                 (2)

Consider another band B' containing at least one word from each group, say u,v. We show its restriction to either group is a prefix or suffix cylinder on that group, with the whole group allowed. This statement includes any other labels of that group not in B'.

If the two words are at the same new layer, the same argument as in section 3 shows every original S word is included: the new prescribed left and right bits lie strictly before their first-and-last differences (2), hence all S shares them.

If u is at an earlier new layer than v, then i'(u)=i_U and j'(v)=j_V. Any other included u'∈U must occur earlier than v: if later, their first difference would be i'(v)>i_U despite (2); if same layer, they would agree through i'(v), again contradicting (2). Thus every included U word has the same first mismatch i_U, with the left prefix condition automatically shared by all U. The right mismatch must be j'=L'-i_U, so membership in U is precisely one fixed suffix condition through j' (including its prescribed mismatch bit). This condition is sufficient because both mismatch locations and their signs are then the same as that of the chosen u. Thus the induced U subset is a suffix cylinder. Likewise included V words must occur after the chosen u (if before or in the same layer, (2) contradicts them); their right mismatch equals j_V, so V membership is a prefix cylinder.

If v occurs earlier than u, then i'(v)=i_U and j'(u)=j_V. Any included U word is strictly after v: if before, their first disagreement (2) would give its layer i_U=i'(v), impossible; if equal layer, the disagreement at i_U contradicts the shared prescribed prefix. Thus j'=j_V for all included U and the right condition is already shared by all U (which shares at least j_U>j_V bits). The U subset is a prefix cylinder. The analogous argument with V gives a suffix cylinder. This exhausts cases. When a new range is already a cylinder the claim is immediate.

On any three words in a group, the intersections of prefix cylinders are laminar: two such intersections are nested or disjoint. Therefore that family can realize at most one of their three possible two-word subsets. The suffix-cylinder family can likewise realize at most one. Their union cannot realize all three pairs. If S were shattered and one group held three labels, require each pair among those three to be included together with one fixed label from the other group, excluding the third. All resulting ranges must meet both groups and the quotient statement applies, contradiction. Hence a shattered cohit two-layer set has at most two words per group, and at most four words total.

Combining sections 3 and 4:

    Any A_n-shattered set cohit by a B_n range in two
    or more distinct layers has size at most 4; if it
    has size 4, there are exactly two layers, each
    with two labels.                                           (3)

This includes the critical range family as a special case. Since at L=n every layer has at most one word, shattering four by K_n would require an original full-range witness of four distinct layers, impossible by section 3. Thus VCdim(K_n)<=3.

## 5. Full-level VC upper bound even after adjoining cylinders

We give a separate trimming argument to handle the possibility that the all-words witness uses just one layer, or is a cylinder rather than a band in the enlarged family.

Suppose S is any set of at least two distinct words. Remove its longest shared prefix and longest shared suffix, of lengths P,Q. They do not overlap: the trimmed nonempty core has length m=n-P-Q>=1 and there is at least one original varying bit. The core words S' have varying first and last bits by maximality. Restriction of the entire A_n family to S, under this strip operation, lies in the restriction of A_m to S'. Indeed a prefix or suffix cylinder becomes a corresponding cylinder or full/empty. For a band query, if its first left mismatch falls in the shared prefix, that mismatch index and its bit are identical for every S word. Membership then requires a fixed right mismatch index (their sum L is prescribed), with a single right-prefix pattern including the required mismatch bit and sign. This is a suffix cylinder on the core, or full/empty when the right prescribed bits reach beyond variable core bits. Likewise a mismatch in the shared suffix reduces to a prefix cylinder. Otherwise the query agrees with the common prefix and suffix. Any hit must have i>P,j>Q and i+j=L<=n, so both mismatches lie in the trimmed core. Their shifted indices satisfy 2<=(i-P)+(j-Q)=L-P-Q<=m, and the same signed-band rule holds on the core. In all cases nonhits with a missing mismatch stay excluded as required; e.g. a fixed left mismatch requires an actual right mismatch at the prescribed finite right index. Thus shattering descends to A_m.

Suppose for contradiction S of five words is shattered by A_n. Trim as above and work on S' with both first and last bits varying. At most two removals of a single word can destroy variation of one of these two bits: the first bit can become constant only if its unique minority label is removed, and the same holds for the last bit. Thus at least three distinct four-label subsets T=S' with s removed still have both bits varying.

Each such T is realized as a pattern on S' by shattering. Neither a nonempty-length prefix cylinder nor a nonempty-length suffix cylinder can include T because its first and last bits vary, respectively. The length-zero cylinder includes all S', not this proper subset. Thus T is cohit by some band. Moreover T itself is shattered by A_m by restriction.

Since the first bit varies on T, its band layers include one with i=1 and one with i>1; a layer with i>1 agrees with the first query bit, while i=1 disagrees. Similarly last-bit variation forces j=1 and j>1. In particular it is cohit in at least two distinct layers; (3) requires exactly two layers of two labels each. Their extreme indices must be i_min=1 and j_min=1. Consequently the two groups' (first bit,last bit) pairs are

    (1-x_1, y_1)        and        (x_1,1-y_1),

respectively. These are opposite corners of the binary square, with exactly two labels of each corner. The case L=2 cannot span both bits, since it has only one layer; here L>=3.

The two possible pairs of opposite binary corners partition the four corners. Any two of the successful four-subsets T intersect in three labels, so they must use the same opposite pair. Their union is S', showing every S' label belongs to that one pair of types. Since each T has two labels of each type, S' consists of three labels of one type and two of the other. Remove one of the latter two. The resulting proper four-subset still spans both endpoint bits, but now has type counts 3 and 1, contradicting the necessary 2 and 2 counts above. Therefore no set of five words is shattered by A_n. By restriction no larger set is shattered either. This establishes VCdim(A_n)<=4 and hence the same for B_n.

## 6. Exact lower witnesses and padding

Read binary strings as integers with a fixed word length n. For a query specified by x,y integers of L bits, append zeros to their right to obtain length n. The table below specifies actual band queries realizing every mask on four words (0,55,63,16) at n=6; mask bit i indicates the word in that position.

    mask   x   y   L
      0    0   0   3
      1    2   6   3
      2   24   0   5
      3    2  56   6
      4   12   0   4
      5    2  28   5
      6    0   0   2
      7    2   4   3
      8    6   8   4
      9    2   2   2
     10   18  56   6
     11   24   2   5
     12   10  28   5
     13   12   2   4
     14    6  12   4
     15    4   2   3

Similarly at n=4, critical L=4, the three words (3,6,12) are shattered by these queries (x,y), listed in mask order 0..7:

    (0,8), (0,4), (2,2), (0,2),
    (4,0), (14,14), (2,0), (0,0).

The independent exact digital mismatch checks in the native file verify every table entry. Both witnesses extend to all larger n while preserving the same four or three word labels interpreted with extra leading zeros: prepend n-n0 common zeros to each data word and to each left query; retain the old length-n0 right-reading query and append zeros after it. Increase L by n-n0. For any old hit the left mismatch shifts by n-n0, the right mismatch is unchanged, and the two bits are unchanged. For any word with no old right mismatch, its new right mismatch (if any) is beyond the n0 old positions, and if it also has a left mismatch that index is >=n-n0+1, so their sum would exceed n. An old missing left mismatch remains missing. Every other pair of mismatch sums shifts by exactly the leading padding. Thus each trace on the chosen labels is unchanged, and criticality L=n is preserved when L=n0 initially. This proves VCdim(B_n)=4 for n>=6, and VCdim(K_n)=3 for n>=4.

## 7. Relation to physical embedding

Ordinary balls in R³ have VC dimension four. This theorem shows that even the all-threshold signed reverse-bit digital-band trace family passes that necessary condition, while the critical band actually has VC dimension only three. Therefore the prior small exact ordinary-ball realization at n=4 (packet 255) does not face a simple five-label shattering obstruction at greater depth. Nor does the positive result prove a low sign rank, a paraboloid-lift certificate, or actual ball realizability: VC dimension by itself is not a sufficient geometric characterization. The multi-layer rigidity may help a constructive recurrence or a stronger oriented-matroid obstruction later. No single-ball C1/C2 closure is claimed.

The proof is for the reverse-bit stock (one word and its reversal). It does not automatically transfer to the Pascal digital sequence version in packet 254, whose two bit-coordinate flags are different, nor to the full Cartesian saddle product (where many independent labels share prefix pairs). Only the stated combinatorial stock is treated.

Native controls check the exact witnesses/padding, the three-layer closure and two-group cylinder quotient for every pair of queries at small depths, and independently exhaust all 5-subsets at smaller depths in the enlarged family. The analytic proof establishes all n.
