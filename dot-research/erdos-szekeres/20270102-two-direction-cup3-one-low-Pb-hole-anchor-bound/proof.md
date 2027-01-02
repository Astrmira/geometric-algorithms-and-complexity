# One low vacancy at the highest one-column type: full-height-anchor cases

Further exact partial treatment of deficient low ordinary grids. Let S be low caprank c<=b+1 as usual, and suppose its ordinary outgoing ideal census has exactly one missing type, namely (b,0). The stock is otherwise in the full actual a=2,b,d<=1 sector with K>=b+2.

The desired upper bound |P|<=M+b(K-b-2) holds in each of the following cases:
1. the actual stock has a non-wide label of outgoing Bcap height b (whether in the low row or a high row);
2. no label has actual outgoing Bcap height b, but the top caprank row c=K contains a label of actual height b-1.

This is particularly an affirmative treatment of the high-V case for the missing-(b,0) deficiency.

## 1. Complete lower one-column row despite the vacancy

All low ordinary L_d=(d,0), 0<=d<=b-1, and Q_d=(d,1) are present. As usual Q_d -> L_d -> L_{d-1} is an ordinary cup because its first-edge cap rank is 1, so its last edge is B. Hence L_{b-1},...,L_0 is an actual B cap of length b-1, and each L_d has actual Bcap height >=d.

For d>=1, the ordinary low cap path

    (b,d),(b-1,d),...,(d,d),(d,d-1),...,(d,0)=L_d

is intact, having b edges with nondecreasing prescribed cup maxima 1 then 2. It avoids the unique absent (b,0). For d=0 use

    (b,1),(b-1,1),...,(1,1),(0,0).

Again it is an intact cap of b edges. Thus every L_d has c=b+1 and is non-wide.

There are b such labels, all in the low row c=b+1. No other S label can lie in this row, since its full incoming ordinary cap height b would, by complementary rank separation with outgoing ordinary witnesses wholly in S, force its ordinary low outgoing ideal to be one-column. The only such ordinary labels are the b already named.

These actual low row labels are a B cap with distinct actual height values h_d, strictly descending from L_{b-1} to L_0, and h_d>=d.

For every low L_d our chosen cap prefix has b edges, starts at A_k=(b,k) with k=max(d,1), and uses no other L-type one-column label. The entire ordinary incoming source chain A_b,...,A_k is intact (all k>=1), has exact consecutive cup maxima 2, and is an actual incoming cap of length b-k to A_k.

## 2. General anchor lemma for this construction

Suppose a complete high column has actual height h matched by a low L_d (h_d=h). Its same-type labels in all rows c=b+2,...,K form a genuine C chain beginning after L_d. Append that C chain to the cap prefix in section 1, giving a K-cap from s=A_k to the final top label q. We have k<=d+1<=h+1.

Let W be a non-wide actual label not in this K-cap, of outgoing Bcap height H, before and below q in x and y. Assume H is the maximum Bcap length in the entire stock. If s lies after W and above W, prepend W to the K-cap (W is non-wide, so its first B edge followed by either sign is a cap), contradiction. If s lies before W and above W, then s,W,q is a genuine C-B cup and adding W gives a convex (K+1)-gon.

The relevant anchors below will either be of full height b and so have no C outgoing, or be in the top row c=K; in both cases if W is before s (a low label), then W->s must be B. For a top-row W a C-edge would force c(s)>c(W). Thus the former cases cover every scenario except s before W and below it.

In that remaining case s->W is B. Since W is non-wide and has the global maximum B-cap H, s must be wide (otherwise prepend it to W's Bcap and obtain H+1). Thus s has no C incoming edges; its intact incoming ordinary cap A_b,...,A_k of length b-k is all B. The turn s,W,z, where z is the first successor of a maximal B cap from W, must be cup, otherwise exceed H. Consequently the last incoming edge a->s must turn cap into W, to avoid making a,s,W,z a four-point cup. Prepending its incoming cap to any actual B cap whose first edge is s->W gives

    Bcap(s,W) <= H-(b-k).

Here b-k>0 for all chosen k<=b-1. If the right-hand side is <=0, this already contradicts the existence of that B edge. Otherwise, W can prepend to q's Bcap of length h, giving length h+1. A cap turn s,W,q would force the prescribed-first-edge maximum at least h+2, but

    H-(b-k) <= k <= h+1.

Thus s,W,q is a cup. Again adding W to the actual K-cap gives K+1 convex vertices. This eliminates the complete column whenever an anchor W as specified is available.

## 3. Case 1: a full-height actual non-wide anchor

Let W have actual B ideal (b,0), so unique, with no C outgoing.

If W is low, then it is one of the b low row labels, namely the first/highest one L_{b-1} (a non-wide low height-b point not in that row would have to be considered separately; in this subsection we assume the full-height non-wide anchor belongs to the low row, as stated in the scope refinement below). It precedes every high point: any earlier high point has lower c at W as target, so its edge into W cannot be C; nor can it be B because the high point is non-wide and could prepend to W's b-edge B cap. W is consequently below all high points as well, since it has no C outgoing edge. The chosen cap prefix to any other L_d avoids W by section 1. Therefore the anchor lemma excludes every complete column whose height appears among these b-1 other low row labels.

The b low row labels occupy b distinct heights in {0,...,b}, including b. Hence at most one height h in {0,...,b-1} is absent from the low row. Since the full-height label is already occupied, no high extra height-b label exists. At least b-1 high columns have vacancies. With |S|=M-1 this gives the bound.

If the full-height W is high, every low R label has actual height <=b-1 (the fullheight non-wide type is unique). They are b distinct heights h_d>=d, so h_d=d. Every high complete column has a low row match. In W's own high row c(W) it is the first label (all row edges B, higher actual height earlier). The complete column's label in that row comes after and above W; hence its final top point q also comes after and above W, since W has no C outgoing. W is not in the low prefix or the same-height high chain. Thus W is an anchor for **every** complete high column, eliminating all of them. There are b high vacancies, which pay both the ordinary low deficiency 1 and the possible one extra high full-height label. The asserted total follows.

## 4. Case 2: no actual height b, and top row contains height b-1

Now the global maximum Bcap length is H=b-1: the lower ladder already attains it. All b low row heights equal d, because they are distinct and range 0,...,b-1. The top-row label W of height b-1 is first in its B row, above/below order strictly follows x. It precedes and is below every other top label. W is non-wide and is an actual maximal-Bcap anchor as in section 2 for each complete high column h<b-1. It is absent from these columns' low prefixes and high chains.

Therefore all complete high columns except possibly h=b-1 are eliminated. There are at least b-1 high vacancies and no extra height-b high label. Add |S|=M-1 to conclude.

## Scope refinement

In the first item the proof above requires a full-height non-wide anchor in the **low maximum-caprank row R** or in a high row. It does not prove the case of a height-b non-wide label located in a strictly lower c-row <b+1. The claimed proven cases should therefore be read with that restriction. The high V case is completely covered, as is the low R anchor case. When the global maximum height is b-1 but no top-row label has that height, the anchor argument also does not automatically apply, because a lower-row height-b-1 label can have a C outgoing edge and need not lie below the top endpoint.

## Scope clarification (additional argument)

In fact every low non-wide full-height label W in this one-hole setting automatically belongs to R. Full Bcap height b forbids any C outgoing edge, and non-wide forbids Bcup2. Thus every ordinary outgoing cup starting at W has length at most 1: its first edge, if any, is B, and a subsequent C edge is a cap turn while a subsequent B edge cannot form a B cup. This remains true in S. Its low ordinary outgoing ideal is therefore one-column, so it is one of the L_d, all of which were proved to have c=b+1 in section 1. Hence there is no extra low non-wide full-height case outside R here. The first stated item indeed covers every non-wide full-height label in the entire stock, while the no-height-b/top-without-b-1 case remains open. This short clarification removes the previously conservative restriction; it does not alter any other step of the proof.
