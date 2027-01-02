# Full arbitrary-b sharp bound with any unique one-column low vacancy

This completes all ordinary low-grid deficiencies consisting of exactly one missing one-column type. It extends the (b,0) result in paired-complete-column-conflict.md. It still does not cover every arbitrary low deficiency.

## Statement

In the usual actual a=2,b,d<=1 sector with convex bound K>=b+2 and low stock S={c<=b+1}, suppose its ordinary outgoing ideal census has |S|=M-1 and the sole missing type is (t,0), for some 0<=t<=b.

Then

    |P| <= M+b(K-b-2).

The case t=b was proved in paired-complete-column-conflict.md. We prove the cases t<b below.

## 1. Present low one-column labels and their cap paths

Write L_d=(d,0) for the present ordinary one-column labels d in {0,...,b} except t; all Q_d=(d,1) for d>=1 and all A_k=(b,k) for k>=0 are present (including U=L_b=A_0 because t<b).

For any two present one-column types L_d,L_r with d>r, the actual ordered triple Q_d,L_d,L_r must be a cup. Indeed the first edge Q_d->L_d has exact ordinary cap rank 1, by the singleton type-difference cell (2,1). A cap would extend it to length 2. The last edge of an ordinary two-edge cup is B, hence L_d->L_r is B. The whole chain of the b present one-column labels in descending d is thus an actual B cap of length b-1, since their ordinary low outgoing cup maxima are <=1.

For present d>=1, the canonical low cap path of b edges

    (b,d), (b-1,d), ... , (d,d), (d,d-1), ... , (d,0)=L_d

is intact: all its internal labels have positive second-column height and its only one-column endpoint is present. Its first-edge cup rank sequence goes 1 then 2 and thus all turns are cap. This includes d=b, when the initial phase is empty and the source A_b is followed by the whole second-column chain. For present d=0, the path

    (b,1), (b-1,1), ... , (1,1), (0,0)

is likewise intact and cap. Its source is A_1.

These actual caps prove c(L_d)=b+1. They are precisely all the low max-caprank row R labels: any low fullheight incoming ordinary ideal forces its complementary outgoing ordinary ideal in S to be one-column by rank separation (the outgoing cap witness ends in S, so the combined cap cannot exceed b). There are exactly b such present types. Every R label is non-wide. Their actual outgoing Bcap heights h_d are strictly decreasing with descending d-order, and

    h_d >= d - 1[t<d],

because their actual B ladder contains all smaller present one-column labels.

For each target d with actual height h=h_d, our chosen low cap source A_k has k=max(d,1), satisfying k<=h+1. All fullheight source types are present, so its incoming ordinary source chain A_b,...,A_k is a cap of length b-k.

## 2. If a non-wide actual full-height b anchor is present, use it

An actual non-wide full-height b label W is unique (B-rank separation excludes two equal types in a B pair; full height excludes any C outgoing). If W is low, it has no ordinary outgoing cup2: no C outgoing and no Bcup2. Therefore it is a present one-column L_d, hence belongs to R. Being fullheight b, it is first in the actual low row B chain, namely U=L_b.

As in the saturated-low and missing-(b,0) proofs, W low precedes and is below every high label: any high label before it would have B edge into it (a C-edge would increase c into a low point), and a non-wide high label could then prepend to its Bcap of length b, impossible. No C edge leaves W. Every chosen low cap prefix to another L_d avoids W because it uses no other one-column type.

If W is high, then its own high c-row contains it first (highest actual Bheight b, and the row is B). Every complete high column of height h<b has in this row a label after and above W. Its final top label q is consequently after and above W as well, because W has no C outgoing. W is not in any such low cap prefix or high same-height C chain.

In either setting, for a matched high complete column h with low target L_d other than W, append its actual high C chain to the chosen low cap prefix. This yields a K-cap from s=A_k to top endpoint q, avoiding W.

If s is after W, then W->s is B (no C outgoing) and W non-wide, so prepend W to K-cap, impossible. If s before W and above it, the actual triangle s,W,q is C-B cup, giving W as an additional lower vertex, impossible.

If s before and below W, then s->W is B and s must be wide (otherwise prepend to W's Bcap b, impossible). The complete incoming source chain to s is all B, because s has no C incoming and its incoming cap cannot switch C to B. Its length is b-k. As in the anchor lemma, the turn s,W,z into W's full B cap must be cup, and if b-k>0 the last incoming turn into s,W must be cap to avoid four-point cup. Hence the actual prescribed Bcap(s,W)<=k. If k=b this bound is just the ordinary global Bcap bound and needs no predecessor. Since W non-wide before and below q, W can prepend to q's Bcap h, giving length h+1. Thus s,W,q must be cup (a cap would force length h+2>k), again adding W to make K+1 convex vertices.

Therefore every complete height with an available low row target other than W is excluded.

If W is low, R has b distinct heights including b, so among 0,...,b-1 at most one height is absent. There is no high extra b label. At least b-1 high columns then have vacancies.

If W is high, the b low row heights must be exactly 0,...,b-1, so every complete column h<b is excluded. All b high columns then have vacancies, which pay also the one possible high extra b label.

In both cases high label count is at most b(K-b-2)+1, and adding M-1 low labels yields the desired result.

## 3. If there is no actual non-wide full-height b label

There can be no high height-b extra label, since every high label is non-wide. The b low row labels have distinct actual heights exactly 0,...,b-1, regardless of whether some other wide label has Bcap height b. Their x order is descending d and their actual outgoing heights descend with it.

Consider two complete high columns h<j, with low representatives L_d,L_e respectively. Then d<e. The chosen canonical sources A_k,A_l have k=max(d,1), l=max(e,1), and their source chains have z=0 since all A_k are present.

If k<l, apply the exact paired-complete-column conflict lemma of paired-complete-column-conflict.md, section 2: k<=h+1, l<=j+1, and the larger-source canonical path does not contain the smaller source. Both initial sources have k>=1, and the caps appended with their respective complete C columns are genuine, so all its hypotheses hold.

The only collision k=l occurs at d=0,e=1. Then for the higher target use the alternate cap from A_2 to L_1:

    (b,2),(b-1,2),...,(2,2),(1,1),(1,0).

All its labels are present (the only missing type is a one-column type distinct from these targets), and it avoids A_1. Its b edges have nondecreasing exact cup ranks 1 to 1-or-2 to 2. The new l=2 is <=j+1 because j>h>=0. The paired conflict lemma applies.

Thus there are never two complete high columns. At least b-1 columns have vacancies and no high extra height-b label occurs. The number high is <=b(K-b-2)+1; add the M-1 low labels to obtain the desired result.

## Scope

Every unique missing low ordinary type in the one-column family (t,0), including t=b by the earlier paired/anchor proof, now satisfies the desired full convex bound. The proof uses exact low cap prefixes and actual B height matches, not an assumption that the ordinary low type height equals its real B height. Missing (j,1) two-column types and missing A_k=(b,k) with k>=1 are different: they can break a B-ladder or source witness and require separate compensation. The general multi-hole problem also remains open.
