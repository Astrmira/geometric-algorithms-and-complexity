# Exact incoming-rank rigidity of all actual low maximum-cap sources

This strengthens the common-prefix record source spectrum by replacing a large possible wide-bank prefix with a sharply ordered set of actual low maximum-cap sources. It is an unrestricted structural theorem independent of deficiency.

Keep S={c<=b+1} as in the established sector, and let A be the set of actual labels s in S starting a genuine ordinary cap of b edges all of whose vertices are in S. For x-order in S, this is exactly the set of low ordinary outgoing ideals with full first column b. These are the only possible sources of the low prefixes used by the complete-high-column construction.

## 1. Every such source has a one-column full-stock incoming ideal

For s in S, the full-stock incoming ordinary ideal I_P(s) and the low-stock outgoing ordinary ideal O_S(s) obey the pointwise complement-rotation disjointness

    O_S(s) subset complement(rotation(I_P(s))) in [2] x [b].

This is the usual exact common-edge rank argument even though the two witnesses are from different stocks: if complementary incoming and outgoing cells coexist, take their actual common last and first edges. A cup turn concatenates the actual ordinary cups of total length >=3. A cap turn concatenates the actual ordinary caps of total length >=b+1 **ending at a retained actual S label**, contradicting that label's original incoming cap cardinality <=b+1. Thus both directions violate a genuine full-stock condition. No assumption on full-stock outgoing ordinary caps is needed.

If s in A, O_S(s) contains every first-column cell (1,j), 1<=j<=b. Their rotated complements occupy the entire second column. Therefore

    I_P(s)=(r_s,0),

where r_s is its actual incoming ordinary cap length in edges. In particular, no ordinary two-edge cup ends s anywhere in P.

Every actual earlier point p consequently has c(p)<c(s): append s to a maximal cap ending p, since any last joining triple ending s must be cap; the singleton case is trivial. Thus s is a strict cap-rank record.

Furthermore the r_s of all labels in A are distinct and strictly increasing in their x order. This follows from the preceding record statement directly (or from injectivity of the exact incoming ideal). They belong to 0,...,b. Hence there are at most b+1 such actual sources, and they themselves form an actual cap since all triples ending any later source are caps.

## 2. Sharper source spectrum

Apply this to the source spectrum for later record top labels in top-prefix-anchor-shared-budget-strengthening.md, where the common prefix anchor W is non-wide and has no C outgoing in P. An escaping K-cap formed from an actual b-edge low prefix and its complete high column must have its source s in the initial B-predecessor bank I of W, with

    kappa(s)>=h+2,   r_s<=b-h-2,

unless the full cap includes W (which our deletion explicitly avoids). Here every bank member is wide, and its incoming ordinary cap is all B, so the same r_s is the actual incoming B-cap length of that spectrum.

The important new fact is that for a cap formed with a low prefix, the source must also lie in A. Thus define the exact candidate set

    T_h = A intersect I intersect {s: kappa(s)>=h+2}.

It contains every possible avoiding low-prefix source for record top heights >=h, because the kappa inequalities are nested. Its members have distinct r_s in 0,...,b-h-2. Therefore

    |T_h| <= b-h-1 for 0<=h<=b-2,
    T_(b-1)=empty.

This replaces the previous binomial(b-h,2) count valid for the whole wide bank with a linear bound for the actual low-prefix source problem. The x order on A also makes T_h an initial-segment rank constraint among the eligible source bank. It involves no enumeration of abstract source types.

## 3. Shared-deletion application

Here is an additional full sharp condition using the new exact source set, rather than just counting the number of remaining record columns.

Suppose no non-wide height-b label exists; the common prefix anchor W is in R or high, non-wide and has no C outgoing; there is at least one internal-prefix top; and W is not itself a top endpoint of a complete record column. Suppose |T_0|<=1 (even if many complete record columns exist).

Delete all high labels, W if low, and the at most one actual label of T_0 from N in one common low vacancy operation. W releases no positive type (W in R) or is outside the low domain (W high). The T_0 labels are wide, hence in N, and release at most one positive type. Therefore at most d2+1 retained R labels lose their actual cap cardinality b+1.

There are at most d1-1 missing low matches h<b because the absent non-wide height b leaves one unused one-column vacancy.

W creates no exceptional matched complete column. For an internal top column, if its low matching target were W or its appended high column contained W, the resulting actual cap would contain W internally rather than first, contradicting the common prefix necessary source. For a record top column, W's no-C-out condition forbids any matching same-height non-wide label after it: all such equal types would need a C edge. Thus if W is in R it cannot itself have a matched complete high column, and if W is high its own height can be complete only with W as its top endpoint, explicitly excluded here.

Every surviving matched internal complete column now gives an impossible cap avoiding the necessary source W. Every surviving matched record complete column lies after the internal top block (the only possible initial record top is W, excluded from complete record endpoints) and gives an impossible cap avoiding W and T_0, since its actual low-prefix source must belong to T_0.

Thus

    f <= d1-1+d2+1=delta, e=0,

establishing the full arbitrary-deficiency sharp bound for these exact conditions, no matter how many complete record columns would otherwise be available.

## Scope

The low cap source rigidity itself is unrestricted and uses only exact actual ordinary incoming/outgoing ranks. The linear T_h spectrum and sharp deletion application use the separately specified suffix-minimum common-anchor geometry. No claim is made that every low cap source has a particular actual B height, that every low row admits a source of a desired r, or that T_0 necessarily has size at most one. These are exactly the remaining physical source assignment obstacles, now restricted to a short ordered cap-only-record bank.
