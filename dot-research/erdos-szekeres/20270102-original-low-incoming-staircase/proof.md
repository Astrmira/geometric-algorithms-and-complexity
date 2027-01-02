# Original low incoming ideal paths: a direct canonical and staircase gate

This is a true full-original-rank complement to the preceding N-only one-hole paths. It is not itself a full closure of the missing-onecolumn or small diagonal residuals.

Use original S={c<=b+1}, R={c=b+1}, N=S minus R, with B=b-1 and positive hybrid deficiency d2=1. By the definition of that hybrid census, actual **full P incoming ideals** on N occupy every triangular ideal (i,j), 0<=j<=i<=B, except one missing ideal G. (The complement-rotation in [2]x[b] converts the full positive dual missing slot into precisely this one smaller incoming slot.) These are original actual incoming ranks, not recomputed N ranks, so paths using these labels can use their prescribed original incoming edge rank separation directly.

Let p=R_h be a matched complete ordinary height with h>=1 and let its original incoming ideal be I_P(p)=(b,k). For high W, or a low fullheight anchor with the qualifying path source not W, a real b-edge cap to p with original source incoming rank >=B-h gives the true anchor contradiction after appending p's genuine full high column. We describe two ways to obtain such actual prefixes.

## 1. Direct incoming canonical path when the second height is adequate

If k>=B-h, then necessarily k<=b-h<=B by the original ordinary-incoming/B-outgoing complementary inclusion at p. Consider

    (k,0),(k,1),...,(k,k),(k+1,k),...,(B,k),(b,k)=I_P(p).

All except the final label are original N incoming ideals. If G does not occur on the displayed path, their actual x-order is increasing by exact incoming rank separation for strictly nested increasing ideals. Vertical steps add a single second-column cell (actual incoming cup rank two); horizontal steps a single first-column cell (actual incoming cup rank one). The incoming cup ranks are nonincreasing. Every actual consecutive turn is cap, because a cup turn would require the following edge's incoming cup rank to exceed that of the preceding edge. This is a genuine b-edge low cap with initial actual original incoming rank k, hence sufficient.

The one missing N incoming ideal can lie on this family of canonical paths for at most two different k values: its firstheight is k on the vertical segment, or its secondheight is k on the horizontal segment. This is an exact finite exception count, not a claim that the remaining targets all have k>=B-h.

## 2. An actual staircase detour from a one-short incoming second height

Suppose instead k=B-h-1 (so k>=0 in the case considered). A source of original incoming rank k+1 would qualify. For an integer i with k+1<=i<=B, consider the path

    (k+1,0),...,(k+1,k+1),...,(i,k+1)=X,
    (i+1,k)=Y,...,(b,k)=p.

If i=B, its label Y is exactly the given original R terminal p; otherwise the intermediate Y is an original N incoming type. Assume the unique missing slot G does not occur among the actual required intermediate types. The only non-nested step is X to Y. If the actual label X precedes Y, their incoming ideal difference I(Y) minus I(X) is just the first-column cell (1,i+1), so the prescribed incoming cup rank is one. The complete path has nonincreasing incoming ranks (all initial vertical steps rank two, horizontal and special cross step rank one, subsequent horizontal steps rank one), hence is a true cap of

    (k+1)+(i-k-1)+1+(b-i-1)=b

edges ending p. Its actual source incoming rank k+1 qualifies. All actual label orders are justified by nested increasing ideals except the one explicit observed comparison; no replacement of an unavailable rank label is assumed.

Thus in a viable original geometry with no such qualifying cap, **for every unblocked choice i the actual X,Y order must be reversed**. This is a true rank-grid staircase restriction extending the simple observation of R_h occurring before T_h. It can be used with arbitrary actual original incoming ranks even when some N ranks rise on restoring other points.

These gates do not themselves show the adequate-secondheight or the unblocked-cross-order conditions always occur. In particular they have not eliminated the remaining early-placement cases of non-top one-column N holes or the small diagonal hole, and they give no claim that the necessary staircase is an abstract sufficient realizability condition.