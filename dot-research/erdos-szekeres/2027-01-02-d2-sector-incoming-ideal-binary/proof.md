# Extra-cap sector: exact binary truncation of incoming ideals

This concerns the special zero-surplus sector d=1 subfamily with whole ordinary cap bound b+1, equivalent to D2 leading width two by the preceding leading-width-two-sector-equivalence theorem. It does not solve the cardinality bound. The new incoming-rank reduction is independent of the outgoing two-track scheme used for general sector.

## 1. True full incoming ideal and truncation

In actual GP x/y-distinct sector coordinates, B means positive slope, C negative slope. Ordinary cups have at most a edges, whole caps at most b+1 edges, outgoing B-cap+C-cup sum at most b, and C-cup bound at most one. All chain lengths count edges. The zero-surplus convex bound is K=a+b (the structure below uses only the directional/extra cap bounds).

For each incoming geometric edge i→j, let its pair (u,c) be the longest incoming cup and cap ending with that very edge, in the full actual stock. Downclose all such pairs ending at j to an ideal I_j in the positive integer rank grid. At any pair i<j the label of edge i→j lies in I_j but not I_i. Indeed if I_i contained it, some edge h→i would witness two ranks both at least u,c. Comparing the two incident slopes (strictly unequal by GP), either it extends the cup into j, contradicting maximal u for edge i→j, or extends the cap, contradicting maximal c. This is the standard ordinary incoming ideal separation.

Every cup ending with a C negative edge can contain only negative preceding edges (slopes increase), so by d=1 its length is exactly one. Every cap ending with a B positive edge contains only positive edges (slopes decrease), hence is a B-cap of at most b edges from its starting point by the second-direction constraint. Therefore every full I_j lies in the rectangle [a]×[b] plus at most the single extra cell (1,b+1). Let J_j=I_j∩([a]×[b]) be its truncated ideal.

For a B pair i→j its exact edge label has c≤b, so the ordinary separation label survives truncation and J_i≠J_j. For a C pair i→j, every edge h→i has larger slope than i→j: positive B is larger automatically; if h→i is C and had smaller slope, these would be a forbidden two-edge C-cup. Thus every incoming cap ending at i can be extended by i→j. Write y_i for the full incoming cap rank at i. The cap rank of edge i→j is exactly y_i+1 (extend a longest cap, and any cap ending via this edge has at most that much). Its cup rank is one.

If a C pair has J_i=J_j, this exact separation cell is missing after truncation, hence y_i+1=b+1. It follows y_i=b, y_j=b+1. Every truncated-ideal class therefore has at most two labels: every pair in it must be C, and ranks strictly increase along C pairs, while any pair sharing the class must have the particular two consecutive ranks b,b+1. A duplicated class consists exactly of one low rank-b label p and one high rank-(b+1) label q, ordered p<q and C-related. The high label's full ideal is the shared truncated ideal plus (1,b+1); the low's full ideal equals the truncated ideal. Distinct duplicate pairs are vertex-disjoint.

No high label q (y_q=b+1) has any outgoing C edge, since such an edge would extend its cap to b+2. Its incoming longest cap of b+1 must end in C (a B-ending cap has length ≤b). Every outgoing chain from q uses a positive first edge. Thus any nonempty outgoing cup from q can prepend that last negative incoming edge, and has length at most a−1 (the zero-length case obeys it too since a≥1). Every pair within the low rank-b row is B (C would increase the rank); every pair within the high row is B; all C edges between the two rows are low→high. The induced two-row C graph has the bipartite permutation representation by the two actual X/Y orders, since both orders agree within each row and differ between rows precisely on low→high negative edges.

As an additional order property, any high label and later label are B; any low rank-b label and later nonhigh label are B. For such pairs the later truncated ideal cannot be a subset of the earlier, by the same surviving exact label. In particular ordinary inclusion strictly forces order among distinct comparable truncated ideals of the low full-height row, and separately among high ideals.

We have the exact global occupancy accounting, writing dup for number of duplicated types and miss for number of ideals of [a]×[b] not appearing at all:

    n = binom(a+b,a) + dup − miss.

Thus the extra-cap sector target is exactly miss≥dup under these geometric conditions. The high and low labels of duplicated types form an actual matching, not an arbitrary graph. This does not by itself give the missing-type injection; it only reduces the multiplicity to binary and identifies true cap ranks/edge directions of every duplicate.

## 2. Fixed high-row word-flip Hall fails

Another possible compression uses the complete descending slope ordinary rank scan, appending H for outgoing cups and V for incoming caps. Low incoming-cap labels can pad their words to length a+b, with a H and b V. A high label has incoming cap b+1 and outgoing cup ≤a−1, so pad it to length a+b with a−1 H,b+1 V, then flip any one V to H. Even allowing all possible low padding and all high flips, this matching is not always possible.

Actual sector stock x=0,...,4, y=(64063,58231,51189,9687,82496), has (a,b,K,d)=(2,2,4,1), entire cap3. Its full descending words are 11,101,1001,1000,0 (H=1), outgoing cup ranks (2,2,2,1,0), incoming cap ranks (0,1,2,3,1). The sole high word 1000 can flip a V into only 1100,1010,1001; each is the unique allowed completion of one of the first three low words. Hence Hall on these four labels fails. The actual stock size five is below capacity six; this only refutes the constrained word operation.

## 3. Independent top-two row counting fails sharply

One might attempt to bound the stock of incoming cap ranks b and b+1 jointly by binom(a+b−1,a−1), and then use ordinary cup-cap on lower ranks ≤b−1 for the remaining Pascal term. This fails in a genuine sharp-size sector:

    x=0,...,5, y=(1894,50899,10646,40476,49248,14419),
    a=b=2, K=4, d=1, full cap=3.

Incoming cap ranks are (0,1,2,2,2,3), thus four labels in the top two rows, versus the proposed bound binom(3,1)=3. The lower rows have only two labels instead of the allowed three; total size is six, exactly binom(4,2). This proves that a successful layer argument must transfer real missing capacity across rows.

## 4. Rotating to a single ordinary cup/cap direction does not suffice

It would trivially imply the bound if there were always a direction in the interval between the two sector projections with both ordinary cup≤a and cap≤b. Vary the actual horizontal coordinate to X+λY, λ≥0, keeping vertical Y. Its orientation-preserving affine map changes order only at finitely many C-pair swap parameters. In each open interval between them the cup/cap ranks are constant. The endpoints λ=0 and sufficiently large λ cover the two outer intervals.

Actual stock x=0,...,5,y=(12412,58818,96993,60158,89826,79221), a=2,b=3,K=5,d=1,full cap4, has in successive intervals ordinary (cup bound,cap bound):
    (2,4),(2,4),(3,3),(3,3),(4,2).
There is no direction with both promised bounds in this projection interval.

Even the weaker proposed strategy of finding one adjacent swap with the before-direction cup≤a and the immediately-after-direction cap≤b is not universally possible. Actual stock x=0,...,5,y=(21765,18852,15143,91356,2533,72301), a=b2,K4,d1,full cap3, gives
    (2,3),(2,3),(3,3),(3,2),(3,2),(3,3),(3,2),(3,2),(3,2).
It has neither a simultaneous direction nor such an adjacent bridge in the interval. The counterexample is again sharp size six, not a counterexample to the genuine bound.

The native verifier checks the incoming ideal truncation, exact type multiplicities and rank directions on actual small stocks, and every rank and sector hypothesis of the explicit controls. An earlier broader exploratory bank had 53,509 actual qualifying stocks, 3,347 duplicated types, no contradiction to the binary structure; the frozen verifier is the smaller independent reproducible bank. None of the failed mechanisms is asserted to refute sector d1 or original ES.
