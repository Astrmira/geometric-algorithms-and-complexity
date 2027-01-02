# Joint low-height vacancy and deletion-loss Hall bound

Strengthening of deficient-low-transport.md. This is an exact general simultaneous deficiency inequality, resolving the possible double charge between absent low heights and low cap witnesses destroyed by deleting anchors. It still needs an additional geometric lower-cup selection theorem to imply the full sharp convex bound.

## Setup

Use the actual a=2,b,d<=1 stock, with c(p)=max ordinary cap size ending p, S={p:c(p)<=b+1}, M=binomial(b+2,2), delta=M-|S|. Let R={p:c(p)=b+1}. For each p in S its **full-stock ordinary incoming ideal** I(p) is an actual ideal in [2]x[b], injective across S. Define

    D(p) = complement(180-degree rotation of I(p)).

This is another ideal, and D is injective. For p in R, I(p)=(b,k), so D(p)=(b-k,0) is a one-column ideal. For p outside R, its incoming first-column height is <b, so D(p) has positive second-column height.

Every R label is non-wide; every pair within R is B-related and has different actual B ide­als (h,0), as proved in deficient-low-transport.md.

## 1. Actual outgoing B ideal is contained in the dual incoming ordinary ideal

For each p of S let O_B(p) be its exact outgoing B-only rank ideal. Then

    O_B(p) subset D(p).

Proof: if this fails, some actual incoming ordinary cell and outgoing B cell are complementary, i.e. the incoming ranks are (u,c) and the outgoing ranks (3-u,b+1-c). Take an actual common last edge of the incoming witnesses and common first B edge of the outgoing witnesses.

If the turn is a cup, concatenate their ordinary and B cups: the total ordinary cup length is >=3, forbidden.

If the turn is a cap, then the incoming last edge must be B (a C edge followed by B cannot make a cap turn). Any incoming ordinary cap with last edge B must be entirely B: a prior C edge would be followed eventually by a forbidden C-to-B cup turn. Thus both cap witnesses are B-only, and their concatenation is a B cap of length >=b+1, forbidden by the rotated cup budget.

Both cases are impossible. This proves the inclusion using full-stock actual witnesses; it does not assume low outgoing ordinary cap lengths bound the entire stock.

## 2. A hybrid low-grid injection with vacancies recording actual missing heights

Define an injective type labeling F on S by

    F(p) = O_B(p)=(h(p),0), if p is in R,
           D(p),            if p is in S minus R.

Injectivity holds because the former types are distinct one-column heights along the B row, the latter are distinct dual incoming types with positive second-column height, and the two ranges are disjoint. Also F(p) subset D(p) for every p.

There are exactly delta vacant types of this hybrid labeling. Its vacant one-column types are exactly the heights h in {0,...,b} not present as actual B heights of R. Let d1 be their count and d2=delta-d1 the number of vacant types with positive second-column height.

## 3. One simultaneous deletion budget (also allows arbitrary non-low deletions)

Delete any selection A of labels from R, and, if desired, any collection of labels from P minus S. Do not delete other low labels in S minus R for this lemma. In the remaining actual stock define the new incoming ordinary ideal I'(p) for retained low p. Since deletion only removes witnesses, I'(p) subset I(p). Its complement-rotated dual D'(p) therefore contains D(p). Both new incoming and dual types remain injective on retained low labels.

Define a second hybrid labeling F' on retained low labels:

* if p originally belonged to R and retains incoming cap cardinality b+1, use its **original full-stock** one-column height F(p)=(h(p),0);
* otherwise use D'(p).

We deliberately retain the original B-height labels on the surviving fullheight row rather than claiming that deletion preserves their actual outgoing B ranks. Distinct retained original row labels have distinct original heights. All remaining labels using D' have incoming first height <b, because either they originally did and deletion cannot increase it, or they are precisely row labels whose height dropped. Therefore those dual types have positive second-column height. This proves injectivity of F'.

Moreover F'(p) contains F(p) for every retained label: equality for fullheight survivors, and otherwise D'(p) contains D(p) which contains F(p).

Now consider the occupied old type set F(S), deleting the types F(A). The latter are all one-column ideals. The injective enlargement F->F' produces disjoint strictly increasing nontrivial arrow chains through the ideal lattice, each ending either at an old original vacant type or a type F(A) freed by deletion. This follows exactly as in deficient-low-transport.md: injectivity prevents an arrow entering a retained fixed vertex, and strict containment prevents cycles.

Every retained original row label that loses incoming cap cardinality b+1 makes an arrow crossing from a one-column ideal to an ideal of positive second-column height. Such an increasing chain cannot later return to a one-column ideal. In particular it cannot end at a newly freed type F(A), and cannot end at an original vacant one-column type. It must end at one of the d2 original vacant types of positive second-column height. Each chain crosses this threshold at most once, and distinct chains have distinct terminal holes.

Consequently, if L(A) is the number of retained row points that lose incoming cap cardinality b+1 after this simultaneous deletion, then

    L(A) <= d2 = delta-d1,
    d1 + L(A) <= delta.

The same statement holds with arbitrary additional deletions outside S, since those remove no member of the old low-grid domain and only decrease its incoming witness sets.

## Scope and intended use

This fully resolves the possible double charge between missing row heights and cap-rank losses in one simultaneous deletion. In particular, after choosing a set of low-row anchors to avoid and deleting *all* high labels, the total of missing original row heights and retained row labels whose actual incoming cap witness cannot be found wholly among the remaining low labels is at most delta.

This is the desired common deficiency budget for a matching proof. It does not show that every complete high column with a corresponding surviving low row height and an intact incoming cap can be eliminated geometrically. One must choose the anchors in A so they do not themselves delete the targets to be paid, and show an actual lower-cup insertion into the resulting K-cap, or provide another geometric obstruction. Nor may this budget be separately charged for multiple different A choices and then summed. The proof supplies exact simultaneous transport, not an unrestricted sharp sector theorem.
