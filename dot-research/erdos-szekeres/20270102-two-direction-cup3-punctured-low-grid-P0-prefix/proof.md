# Saturated punctured nonrow stock gives an alternative cap to P0

This is an exact application of joint-low-deficiency-transport.md to a missing low ordinary grid cell, preserving actual geometric paths. It supplies the positive-index source for the last low label when the low height row has one vacancy and the usual column-1 cap path is broken.

## Statement

Let S be the low ordinary caprank stock of an actual a=2,b,d<=1 sector, with |S|=M-1, M=binomial(b+2,2), and R={p:c(p)=b+1} of size b. Assume S has the ordinary outgoing type (0,0), with label P0, and P0 belongs to R.

Then there is an actual ordinary cap of b edges in S ending P0, with all preceding labels outside R, beginning at an ordinary full-first-column source A_l whose l is either 0 or 1. If A_0=(b,0) belongs to R, the source is necessarily A_1. If A_1 is absent, the source is A_0. Its path avoids all other row labels.

## 1. Delete high labels and the full low row

Define N=S minus R. Its size is

    |N|=(M-1)-b=binomial(b+1,2).

Since every label of N has full original c<=b, the ordinary cap maximum of N is at most b vertices (b-1 edges), and its ordinary cup maximum at most 2. Thus its ordinary incoming and outgoing ideal families are both complete in the smaller rectangle [2]x[b-1].

There is an additional exact relation to the full stock. In the hybrid low-grid labeling F from joint-low-deficiency-transport.md, the one-column types are precisely the b row heights; there are b+1 possible such types. Total low deficiency is delta=1, so **the sole hybrid hole is a one-column type**. Delete all row labels and all high labels. For every retained N label, the new hybrid type is just complement-rotated new incoming ideal D_N(p), and it contains its old hybrid type D_P(p). The old and new dual types both have positive second-column height (since caprank cannot increase and these labels originally have c<=b).

The monotone increasing type transport from the old to the new occupied set cannot move any of these positive-second-column types: every nontrivial chain would end at either the original hybrid hole or a type freed by deleting a row label, all of which are one-column types. Containment forbids reaching such a terminal hole from a positive-second-column type. Therefore each retained N label has its full original ordinary incoming ideal unchanged in N.

In particular the incoming duality on the smaller saturated N grid identifies its old/full incoming ideal exactly.

## 2. An actual full B ladder in N and its prescribed last-edge ranks

Write T_d for the N label with ordinary outgoing ideal (d,0), 0<=d<=b-1. All these and their types (d,1) are present in the saturated N grid.

Exactly as in the ordinary saturation lemma, the triple (d,1),T_d,T_{d-1} must be an ordinary cup because the first edge has exact ordinary cap rank1. Its final edge must be B by the C-only cup restriction. Thus the entire T_{b-1},...,T_0 is a real B cap of length b-1 in N (ordinary outgoing cup maximum of each T_d is 1).

In N the saturated incoming/outgoing complementary duality gives

    I_N(T_0)=(b-1,b-1),    I_N(T_1)=(b-1,b-2).

For b=2 the latter is (1,0), valid. The actual incoming **prescribed-last-edge** rank pair of edge T_1->T_0 lies in I_N(T_0) minus I_N(T_1): otherwise use a common incoming edge of T_1 supporting both ranks, and append T_1->T_0 to its cup or cap according to the exact turn, contradicting the edge maxima at T_0. This set difference consists of the single cell (2,b-1). Thus the prescribed last edge has exactly cup rank 2 and cap rank b-1.

In particular there is a real ordinary cup of length 2 ending with that same edge, not merely a cup ending somewhere at T_0.

## 3. Append P0 and identify its actual low source

P0 has ordinary low outgoing ideal empty, so it is the unique last x label of S (any later point would give a prescribed edge and a nonempty ideal). It is not in N because it belongs to R. Therefore T_0 precedes P0 strictly.

The turn T_1,T_0,P0 cannot be a cup: append P0 to the actual incoming 2-edge cup with prescribed last edge T_1->T_0 and obtain a forbidden length-3 cup. Thus this turn is cap. Therefore

    T_{b-1},...,T_0,P0

is a real ordinary cap of b edges in S.

Let s=T_{b-1} be its source. Its ordinary incoming ideal in N is (b-1,0) by saturated complementary duality. This is exactly its full-stock incoming ideal by section 1. Hence its full-grid dual D_P(s), using rectangle [2]x[b], is (b,1).

Its ordinary outgoing ideal O_S(s) is contained in D_P(s). Justification: take complementary incoming ordinary and outgoing S ordinary witnesses. If their turn is cup, concatenate to violate ordinary cup length2. If cap, concatenate to a cap of length b+1 ending a low S label, which is impossible by the definition of low caprank. Thus the ordinary outgoing ideal in S is contained in the complement-rotated full incoming ideal, even if the first outgoing edge is C.

The constructed cap from s to P0 has length b, so the first-column height of O_S(s) is b. Since O_S(s) subset (b,1), its second-column height is 0 or1. Hence s is respectively A_0 or A_1. If A_0 is in R, it is absent from N, so s must be A_1. If A_1 is the missing low type, s must be A_0. This proves the theorem.

## Scope

This argument uses exactly one ordinary low deficiency and a low maximum-caprank row of size b, hence a saturated punctured substock N and zero vacancies in positive-second-column hybrid types. It is not valid to use the same smaller-grid saturation if R has b+1 labels or if there are multiple vacant positive-column types. In the solved case it supplies a concrete cap path, not merely an abstract rank witness: all b-1 B ladder edges are actual and the final ordinary-cap turn into P0 is forced by the exact incoming cup rank2.
