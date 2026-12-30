# Arbitrary signed paired digits still require five-dimensional balls in large tables

This closes the arbitrary binary sign-offset variant of the original paired-digit dimension obstruction, in an asymptotic window. The obstruction is exact, independent of metric precision, point spread, or the embedding formula. It does not settle the unrestricted 3D/4D strong-net questions, nor arbitrary modifications of the paired construction.

## 1. Statement and scope

Use the original paired-address construction with k layers, m precision steps, a=k+2m and b=k+m. Replace the pair equations by arbitrary binary offsets

    u_(i+2h) XOR w_(i+h) = beta(i,h),    1≤i≤k, 0≤h≤m.

For each layer i every address satisfying these equations is a label, with missing horizontal bits below i and missing vertical bits above i+m zero. The query (j,S,T), 0≤j≤m, hits exactly when U and S have identical suffixes starting at i+2j, and W and T have identical prefixes ending at i+j (bit index r has binary weight 2^(r−1)).

**Theorem.** There is an absolute finite M such that, for every k≥4M and m≥3M and every function beta, the entire signed table has sign rank exactly seven and minimum exact Euclidean-ball realization dimension five. In particular, changing the diagonal/anti-diagonal choice separately at every layer and precision cannot reduce this dimension to four or three. The lower bound is existential in the large-window threshold M (a finite Gallai number); no small optimal threshold is claimed.

This variant is natural because the original combinatorial matching step still works with either sign: at each paired two-bit split one of the two complementary diagonal/anti-diagonal matchings is legal. The theorem only concerns the table containing **all** legal labels and all designated queries. It neither rules out deleting suitable labels/queries nor proves a universal geometric net lower bound for another mechanism.

## 2. A real even-step certificate

The original 7-column 64-row rank-seven certificate used k=14,m=8 and seven layer indices (1,1,14,4,13,10,9). Direct even-step stretching of its old bit addresses can fail, because previously free horizontal bits acquire intermediate paired partners. The attached explicit certificate instead has k0=28,m0=16,a0=60,b0=44, all layer indices doubled and all 64 query precisions doubled, with **new** actual addresses. It is an unsigned table at this doubled scale, not a formal stretched picture.

The replay reads 7 genuine labels, validates all 119 pair equations and the missing-bit conditions, and checks 448 literal suffix/prefix signs; min(mask,127−mask) takes every integer 0…63. Thus every antipodal seven-sign class occurs. These concrete addresses, not the search used to find them, are the certificate.

We will use a local dilation by any even integer q=2d, with layer shift c≥0 and query-precision shift j0≥0. Let u0=c+2j0 and w0=c+j0. Original base layer i and precision j become i'=c+q i and j'=j0+q j, where the displayed doubled certificate has corresponding layer 2i and precision 2j. For each even r=2t of the doubled horizontal coordinate use U'=u0+qt. For each odd r=2t+1 use U'=u0+qt+1. For each vertical coordinate r use W'=w0+dr.

All three maps are strictly increasing. Every tested horizontal cutoff is u0+q(i+2j), and every vertical cutoff is w0+q(i+j). Hence all read-vs-unread comparisons at mapped positions are exactly the original certificate comparisons. In particular, the odd horizontal positions stay odd relative to the layer: i'−u0 is even, so no such mapped odd position is ever paired. This intentional choice of an unpaired integer position within each gap is the crucial distinction from naive even dilation.

Assume the true signs beta are all the same constant e on the local paired positions with j0≤h'≤j0+qm and h'−j0 divisible by d, for each of the six distinct selected layers. At the true local paired positions set t=h'−j0. Relative to u0,w0 the actual indices are

    U=q i+2t,   W=q i+t.

If U is a multiple of q, then t is a multiple of d; both indices are exactly mapped positions of the doubled certificate, and every doubled-certificate pair is obtained. Assign the mapped horizontal and vertical label/query bits from that certificate, complementing every mapped existing vertical bit (label and query) when e=1. All actual pair equations in this group and every selected positive read equality are satisfied. Every designated negative incidence already has at least one different mapped bit, so it stays negative under any completion. The mapped odd horizontal coordinates are also consistent with all selected positive reads, and are unpaired. Other unpaired horizontal coordinates can be set identically zero.

## 3. Complete the genuinely arbitrary intermediate signs

It remains essential to show that arbitrary beta at the unmapped local paired positions cannot destroy any **positive** incidence. This is not an assertion that other bits can be padded by zero.

Consider the graph of bit variables for all seven label addresses and all 64 query addresses. Every pair equation is an XOR edge of prescribed sign beta(i',h'); every positive incidence is an equality edge between each label bit being read and its corresponding query bit. A negative incidence is already certified by a mapped differing bit from Section 2 and imposes no extra constraint here.

Within the local window group each horizontal coordinate by its residue relative to u0 modulo q. A pair edge from a vertical coordinate of residue s relative to w0 lands in horizontal residue 2s mod q; an equality edge does not change coordinate. The mapped paired group is horizontal residue zero, together with vertical residues 0,q/2. The other paired groups have even residue r=2,4,…,q−2. Every such group consists of horizontal coordinates qx+r and vertical coordinates qy+r/2 or qy+r/2+q/2 (in relative indices). Its graph is isomorphic to one fixed finite graph at q=4, horizontal residue 2 and vertical residues 1,3:

    qx+r             ↦  4x+2,
    qy+r/2           ↦  4y+1,
    qy+r/2+q/2       ↦  4y+3.

Pair equations map because U=2W−qi; in the first vertical residue the horizontal integer part is 2y−i and in the second it is 2y+1−i. Membership of 0≤t≤qm and all positive horizontal/vertical read comparisons are unchanged: every relevant endpoint is an integer multiple of q, and the displayed fractional positions are strictly within these integer cells. The number of local coordinates at the ends is also unchanged. Importantly, two pair edge signs are required to be the same formal symbol exactly when they come from the same actual layer i' and actual h'; the isomorphism preserves this equality, including repeated layer 1 label positions.

The attached finite graph check is an exact **symbolic** verification, not sampled offsets. At q=4 in that residue graph, assign one independent formal GF(2) basis vector to each distinct (layer,h) pair sign, and label every read edge zero. Weighted union-find with XOR potentials checks that every cycle sum is identically zero: 3,471 variables, 112 pair edges, 5,798 read edges, 96 independent symbols and 2,475 cycle checks, zero nonzero symbolic sums. The algorithm simply adds each edge: if its endpoints are in the same component it checks the XOR of their existing path potentials and the edge symbol, else it joins components with the unique induced potential. Thus every assignment of the 96 actual signs is consistent. By the isomorphism, each of the remaining local residue groups is consistent for **any** actual offsets. Choices in distinct groups are independent, because all equality and pairing edges stay inside a group. If q=2 there are no such remaining paired groups.

For completeness, the earlier/later portions of the full pair range need no restriction on signs. A pair at h'<j0 has its horizontal bit below every horizontal read cutoff of that label; its vertical bit may be read, but one can first assign that bit and then set the unobserved horizontal bit to enforce the actual pair equation. A pair at h'>j0+qm has its vertical bit above every tested vertical read cutoff and is handled oppositely. These repairs are independent, since per label each partner coordinate belongs to just one pair. Any common padding outside the local coordinate ranges that is read can be assigned identically zero before the repairs. All unobserved unset bits are filled or set zero, keeping the required zeros below each true horizontal layer and above each true vertical address range. No repair changes a tested comparison. The local embedding requires k≥c+14q and m≥j0+8q; these ensure all mapped coordinates are within the true address lengths.

We have therefore proved: for **every** even q and any signs outside the specified finite local constant-sign pattern, the complete signed table contains a genuine 64×7 certificate with all antipodal sign classes.

## 4. Existence of the local constant-sign pattern for arbitrary beta

Write the signed pair array as a two-coloring of integer coordinate pairs (U,W), via i=2W−U, h=U−W. This is a bijection between valid pairs (i,h) and integer points in the corresponding wedge. Take the rectangular integer square

    U=3M+x, W=2M+y,   0≤x,y<M.

Here 1≤i=M+2y−x≤3M and 1≤h=M+x−y≤2M. Thus all its two-colors are defined whenever k≥4M,m≥3M.

By the finite multidimensional van der Waerden (Gallai) theorem there exists an absolute M so that every two-coloring of this M×M integer square contains a monochromatic translated positive-integer homothetic copy of the fixed grid {0,…,60}². Equivalently there are u0,w0 in the square and d≥1 with all

    (u0+d r, w0+d s),    0≤r,s≤60

of the same color. This standard finite theorem also follows immediately from the Hales–Jewett theorem: use alphabet {0,…,60}², map a word to the sum of its letters coordinatewise in {0,…,60n}², pull back the two-coloring, and a monochromatic combinatorial line maps to a homothetic grid with step equal to its positive number of variable coordinates. No quantitative bound on M is needed here.

Set c=2w0−u0, j0=u0−w0, q=2d. Both shifts are nonnegative by the original square's placement. Since the entire grid fits in the square, 60d≤M−1. Consequently c+14q<4M and j0+8q<3M, so the local certificate fits the true k,m. The required local pair coordinates of Section 2 are precisely

    U=u0+d(2i+2h0), W=w0+d(2i+h0),
    h0=0,…,16,

with i here the undoubled original layer number. The integer indices inside the parentheses are respectively at most 60 and 44. They thus all lie in the monochromatic grid. Section 3 handles every sign elsewhere, without needing any larger monochromatic rectangle or any odd-step assumption.

## 5. Sharp rank and actual 5D balls

For any strict real sign-realizing matrix of the 64×7 certificate, a nonzero column dependence would admit a completion of the signs of its coefficient vector. One of that full sign vector and its complement occurs as a designated row; its scalar product with the nonzero coefficients can have only one strict sign, a contradiction. Thus sign rank at least seven. Finite traces of balls can be represented strictly (shrink an open radius slightly or enlarge a closed radius slightly to preserve the actual finite hits and misses; empty and full traces have strict representatives). Ball power scores in R^D factor through the D+2 features (1,p_1,…,p_D,||p||²), so D≥5.

The earlier five-dimensional open-ball formula is actually independent of pairing and therefore supplies the matching upper bound for **every** signed table. To make this self-contained, encode the horizontal and vertical addresses as

    X(U)=sum_r u_r 8^r,    Y(W)=sum_r w_r 8^(−r).

Choose L≥max(4k,k+m,1), delta=8^(−2L), and for layer i put v=(8^(2i),8^(4i),8^(4i)Y,8^(4i)Y²). The actual point is (X,delta v) in R^5. For query (j,S,T), write Xs=X(S), Yt=Y(T); use center (Xs,z) and sphere radius ||z||, where

    z=(8^(4j)/4, −8^(6j)Yt², 2·8^(6j)Yt, −8^(6j))/(2 delta).

Its signed interior power is exactly

    8^(2i+4j) [ 1/4 − (Xs−X)²/8^(2(i+2j))
                           − 8^(2(i+j))(Yt−Y)² ] − delta²||v||².

A matching suffix gives the first absolute normalized difference <1/7, otherwise it is >6/7; a matching prefix gives the second the same <1/7, otherwise >6/7. These follow from geometric digit sums and the largest differing horizontal/smallest differing vertical index. The square bracket is consequently positive with uniform margin at least 1/4−2/49 on hits, and negative with uniform margin on misses. Because i≥1, its positive magnitude after multiplication is >13. Also Y≤1/7, L≥4i and delta²||v||²<4·8^(−2L)<1. Every hit and miss is strict. The formula uses no relation between u and w; all legal signed labels are a subset of these independent addresses. This proves the five-dimensional geometric upper bound and sign rank at most seven.

## 6. Replay and limitations

The replay is standalone JavaScript using BigInt. It validates the doubled original certificate, proves the finite residue graph's universal symbolic cycle property, then constructs nine actual signed banks by a separate parity union-find on **all** true read and pair bits. Tested even factors q=2,4,6,8,10,14,20 include nonzero shifts, padding, both monochromatic colors, randomized and structured arbitrary external signs. It verifies all 4,032 signed literal incidences, 4,375 actual pair equations, and 4,032 independently scaled exact 5D powers (plus 448 base powers) with strict unit gaps. The symbolic graph check, rather than these finitely chosen q values, covers all even q and all signs. Gallai supplies the universal existence statement for sufficiently large windows.

The original four-dimensional strip construction employs a different range family and is not contradicted. This theorem does not give a practical small bound for k,m, does not imply a rank threshold for every tiny signed subtable, and does not exclude other redesigned combinatorial mechanisms or selective deletion of the designated address sets.