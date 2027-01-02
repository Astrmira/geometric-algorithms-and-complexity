# Deficient low-grid incoming transport and ordered height bound

These are unrestricted exact geometric/ideal facts for the actual a=2,b,d<=1 sector, with arbitrary low ordinary deficiency. They are intended as a reusable Hall/transport bridge. They do not imply the missing-slot compensation conjecture by themselves.

Use c(p)=maximum ordinary cap size ending p, S={p:c(p)<=b+1}, M=binomial(b+2,2), delta=M-|S|. The actual full-stock incoming ordinary ideals I_P(p) for p in S lie in [2]x[b] and are pairwise distinct. The same holds for incoming ideals I_S(p) computed with only S.

## 1. The low maximum-rank row has almost all heights

Write R={p:c(p)=b+1}. Among the M possible incoming ideals there are b+1 types of the form (b,k), k=0,...,b. At most delta total types are missing from the full incoming census on S. Therefore |R|>=b+1-delta.

Every R point is non-wide. Indeed if p had outgoing Bcup2, it would have no C incoming, and its incoming cap of length b would be all B (a cap ending with B cannot have a preceding C edge). Its prescribed last edge would force a cup turn into every B successor to avoid Bcap length b+1; its outgoing Bcup2 would then create a four-point cup.

Every pair of R labels is B, because a C-edge increases c strictly. Thus R is a genuine B cap, and each p in R has actual outgoing B ideal (h(p),0). Along the x-order their h values strictly decrease (a non-wide B predecessor can prepend to every B cap of its successor). Their incoming second-column heights k strictly increase by ordinary incoming rank separation, since their incoming ideals all have first height b.

More strongly, for every p in R,

    h(p) + k(p) <= b.

For k=0 or h=0 this is immediate. Otherwise the incoming cell (2,k) is witnessed by one common prescribed last edge supporting an ordinary cup of length 2 and a cap of length k ending p. This edge cannot be C, because p has a B successor; appending it to the incoming cup would give a four-point cup. Therefore the incoming cap of length k is all B. Its last edge must turn cap into the first edge of an actual outgoing B cap of length h (otherwise extend the incoming cup2 to a four-point cup). Concatenating the incoming and outgoing B caps gives length k+h, hence the bound.

Thus the row is an ordered partial injective matching u=b-k -> h with h<=u. At most delta u values are missing and at most delta h values are missing. The same few holes can nevertheless permit many labelwise shifts; it is not legitimate to count each positive displacement u-h as a distinct missing type.

## 2. Monotone incoming transport

An abstract finite-lattice observation used below: let D be an occupied set of lattice types and f:D->lattice an injective map with f(d)>=d for all d (or <= for all d). Draw arrows for nonfixed vertices. Their components are disjoint strictly monotone directed paths, since indegree/outdegree are at most one and nontrivial cycles are impossible. Each nontrivial path ends at an originally unoccupied type, because it cannot enter a fixed occupied label and cannot terminate at an occupied moving label. Each path therefore consumes a different original hole.

If a monotone threshold splits the lattice into its lower and upper sets, each path crosses the threshold at most once. In particular the total number of labeled points crossing that threshold in their single arrow is at most the number of original holes; the path may nonetheless contain many distinct changed labels on either side of the threshold.

Apply this to I_S(p)->I_P(p), an injective enlargement: low labels can only acquire additional incoming witnesses in the full stock, and every I_P(p) still lies in [2]x[b]. The old domain has exactly delta holes. For the upper threshold of full first-column height b, at most delta labels cross upward. Thus all but at most delta labels in R already have an actual max cap of b+1 vertices wholly inside S.

## 3. A uniform deletion transport bound

Let D be any selection of actual labels from R, to serve as possible lower witness anchors. In P minus D, compute the incoming ordinary ideals of every retained low label p from S minus D. These are smaller than or equal to I_P(p), pairwise distinct, still in the rectangle.

The old domain is the old full-stock incoming types of S, except for the removed D types. The holes now consist of the delta original vacant types plus the removed types, all the latter having first height b. Apply the decreasing-arrow argument.

If a retained row label p actually loses incoming cap height b after deleting D, its arrow crosses downward out of the fullheight set. Its nontrivial path must subsequently remain outside that set, so cannot terminate at any of the newly deleted fullheight types. It terminates at one of the original delta holes. Distinct downward crossings belong to disjoint paths. Therefore **at most delta retained row labels lose their incoming cap height b after deleting any set D of row labels**, however large D is.

Equivalently: for every selection of low-row anchors to avoid, all but at most delta of the other low-row labels retain a real ordinary cap of b+1 vertices ending there that avoids all selected anchors. This is simultaneous for that deletion choice. It does not assert that the exceptional sets of labels are the same across different choices of D, or that one may sum the delta bounds over many deletions without further matching.

## 4. Relation to the full geometric question

For any full-stock non-wide B-height h, if R contains a label of that height and the high column h contains one label in every rank c=b+2,...,K, then the row label followed by that high column is a true C cap: equal B ideals force C edges and c ranks orient them. Every real incoming cap of b+1 vertices ending that row label can be appended to this C-chain to form a K-cap. The deletion lemma supplies such caps avoiding a chosen collection of low-row anchors, except for at most delta targets.

If one can prove an actual geometric lower-cup insertion from an avoided anchor for each complete column whose prefixed cap survives, with a Hall coupling that shares the same original hole budget for missing row heights and lost caps, then the full sharp bound would follow. That insertion and joint bound are not proved here. The saturated complete-grid proof uses explicit source-to-target rank paths and a full-height anchor, which cannot be assumed to survive arbitrary holes. This packet is a rigorous transport reduction and a limiting condition on any eventual counterexample, not the requested unrestricted closure.
