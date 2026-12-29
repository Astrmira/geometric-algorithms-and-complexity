# A3 | Actual improving visible neighbor inside every first-contact patch

Followup to A3-nearest-patch-proximity. This resolves the patchwise **visibility** issue simpliciter, but not mutual planarity of all choices. It also reduces the necessary candidate family to at most two actual visible spokes per marked helper, independently of target count.

## Theorem (elementary angular sweep)

Let F be any straight-line plane graph on actual stations with no three collinear. Consider an actual helper segment xy with a proper first F contact p in the relative interior of forced edge ab (any actual intersections at endpoints ignored; no collinearity means no unrelated station on xy). Fix one actual endpoint w in {a,b} of the first contacted edge. Let \(T=\operatorname{conv}\{x,p,w\}\). There exists a canonical actual station v in T other than x, visible from x through F (no proper F crossing), such that for **every** external or actual target t with
\[
|yt|<|xt|,\qquad |wt|<|xt|,
\]
one has |vt|<|xt|. The station v depends solely on x,p,w and the site stock, not on t. In particular nearest-edge first-contact replacement theorem selects at least one such w in the short-F case (long attachment uses its designated parent), so every original unpaid row obtains a visible actual helper wholly inside its corresponding patch.

**Proof.** Ray directions inside T are ordered continuously from xp to xw by where the ray intersects the base segment [p,w]. Take v to be the actual station in T other than x of smallest angular coordinate in this order (use closest on a tie). At least w exists. No actual station lies on xp except x, since xp lies in the actual x-y line and p is not an actual vertex; thus chosen angle is positive. Let q be the base intersection of the ray xv, so v belongs to [x,q].

Suppose some F segment crosses xv properly. At the intersection it enters the smaller triangle W=conv{x,p,q}, whose boundary consists of the first-contact segment xp, subsegment p q of ab, and ray x q. A straight segment entering W across x q cannot exit through that same side a second time. It cannot exit through xp because xp has no proper F crossing prior to p, and no unrelated actual vertex lies on xp. It cannot exit through the F side p q by F planarity; no actual station lies in the relative interior of ab. It cannot exit exactly at x or at q=w: a straight segment through either endpoint of its crossed ray and its intersection on that ray would be collinear with it, not a proper crossing. The artificial p and q!=w are not genuine F endpoints; no distinct F edge can meet ab there. Thus an actual F endpoint of the crossing edge must be strictly inside W. Its angular coordinate is smaller than v's, contrary to selection. This proves visibility. The degenerate no-first-contact case uses y itself.

Since p lies strictly between x and the improving y, p and w are both in the open target disk centred at t of radius |xt|. Every point of T other than x is strictly inside this disk by convexity of the squared distance, hence v improves uniformly for exactly the assigned rows specified above.

## Preserve bounded supports

For short F contact use previous triangular patch conv{x,a,b} which contains both one-sided sweep triangles, since p in [a,b]. For long attachment contact use the **small triangle conv{x,p,a}** instead of only segment xa; nearest-crossing inequality gives |xa|,|xp|,|ap|<=D_i for a source/helper chord in residual cluster of diameter D_i. Thus the small patch stays within distance D_i of its actual source, and all support-overlap/base-proximity proofs of preceding note continue unchanged (they only used this property for segment-only patches). Connected support component diameter still <=20B, now genuinely containing all selected visible helper chords, irrespective of how many interior stations. No artificial station is navigated.

It is still not justified to take convex hulls of disjoint support components (explicit geometric counterexample in prior note), nor to assert the visible sweep edges of different rows are automatically plane. That remaining simultaneous selection/nonconvex construction is exactly the open part.

## Independent exact controls

A3-first-contact-angular-visibility-replay.js/-data.json. Generate 996 unique-nearest rational-site stocks (no collinear triples) and a plane H consisting of randomly selected nonforced edges. Compute the first proper F contact by exact determinant ratio, choose exact first angular vertex in each of the two endpoint triangles, and independently verify no F proper crossing. 3,120 endpoint-sweep visibility checks, 13,234 actual directed F-unpaid rows served, all selected endpoint conditions checked against true squared target distances. On the finite row-selection problem (restricting to canonical candidates only), all banks have some plane solution, 4,197 search states. This is empirical, not the missing theorem.

The direct union of canonical candidates is already nonplanar in 24 crossing pairs; replay records first bank explicitly (7 integer stations, candidate edges (2,5) and (1,6) properly cross). This bank still permits a plane selection using other candidates. The control is therefore a counterexample only to naive union, not a superlinear residual premium or a no-solution instance. Further independent searching for a genuine canonical-selection obstruction is separate.
