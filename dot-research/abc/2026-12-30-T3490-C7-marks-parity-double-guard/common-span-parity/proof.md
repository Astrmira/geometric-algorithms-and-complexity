# C7: exact parity-sensitive retained-donor mark bound on common-span words

## Statement

For old and offset-new cubic lower envelopes, let each marked pair be strict old/new owner intervals (a,b), (c,d) with a<c<b<d and b-a=d-c, pairwise disjoint closed spans [a,d]. Suppose each mark retains its entering donor, and uses ordinary switches at its two old endpoints and its new entering endpoint. Suppose also that the old stock has a common-span cut: every label has strict winning samples before and after some common finite time.

Then the exact maximum is

    2 floor((N-1)/2).

The lower construction is the translated-cubic chain in the separate packet c7-translated-cubic-chain-sharp-marks. This note proves the upper, in particular the missing even-N improvement. Without the common-span hypothesis (merely two DS2 blocks of arbitrary alphabets), this parity proof does not apply. It uses only forward overlap for the upper, not equal width.

## Ascents and roots

Order labels by distinct numerical offsets. A transition is an ascent if its offset strictly increases. In a DS2 word on k labels the first-to-last span intervals form a laminar forest. The full depth-first return word contains the word as a subsequence: each root begins with its label, traverses each ordered child subtree and returns to that label. Every tree edge contributes exactly one ascent in its two opposite transitions; the chain of q distinct roots contributes at most q-1 ascents. Thus the original word has at most k-1 ascents, since deleting positions cannot increase ascents. If it has exactly k-1, every transition between consecutive roots of its span forest must ascend. In particular the roots themselves occur in strict increasing offset order.

Lemma. Let L,R be DS2 words on the same full set of k labels, each attaining k-1 ascents, such that their concatenation (with a boundary duplicate compressed if necessary) is DS3. Let H be the last label of L and J the first label of R. Then d_H >= d_J.

Proof. H is a root of L. It must also be a root of R: if not, some label B strictly contains its span in R. The B/H projection in R is B H B, since R is DS2. The projection in L ends H and contains B, so has at least 2 runs, and cannot merge with the initial B of R. The total has at least five runs, impossible for DS3. Symmetrically, J is a root of R and also of L: if some A strictly contains J in L, then L projection A J A followed by R starting J and containing A has at least five runs. Now J and H are roots in L, with H last. The strictly increasing root offsets imply d_J<=d_H. This includes the boundary-identical case trivially.

## Even-N obstruction

Each mark consumes two old ascents. The new retained entering donor H wins just before c while old i wins there, giving d_H<d_i; H is the old predecessor at a. The old outgoing donor J wins just after b while new i still wins, giving d_i<d_J. The old adjacent transitions H->i and i->J are both ascents. Disjoint marked spans make all consumed old transitions distinct.

For cubic score differences, the compressed strict winner word is DS3, by the at-most-three real-root sign changes. At a common-span cut inside a strict winner run, split the word into its two portions, duplicating the cut label. Each portion is DS2 and contains all N labels: a four-run pair alternation in the left would extend by its initial label in the right, which exists by common span, violating DS3; similarly for the right. The two ascent counts sum to the original count, since the duplicated boundary label introduces no ascent. Each count is at most N-1. Therefore M<=N-1.

If N is even, suppose M=N-1. Then the two halves each have exactly N-1 ascents, odd, and every original ascent is consumed by a mark. At any valid common-span cut within a strict run and away from all marked endpoints, a mark either consumes both ascents in one portion, or its old strict interval straddles the cut and it consumes one on each side. (The new part beyond the old endpoint does not matter here.) The odd parity forces a straddling mark, unique by disjointness of spans.

The set of true common-span cuts is the open interval of times between the latest first strict winning start l and earliest last strict winning end r of all labels. It is nonempty by hypothesis. Its generic points (away from the finitely many tie times) must all lie in a single marked old strict run (a,b), because the finitely many such marked intervals are disjoint and separated by strictly positive gaps. Connectedness gives (l,r) a subset of (a,b). Neither l nor r can lie strictly inside (a,b), where only label i wins strictly: they are first or last strict winning endpoints of some physical label. Since the inclusion forces l>=a and r<=b, we have l=a and r=b. Only i can have its first strict winning start at a and its last strict winning end at b. Thus this is the unique old strict winning run of i, while every other label has strict winning samples before a and after b.

Write the old compressed word as L i R. Both L,R contain precisely the other k=N-1 labels and are DS2. Each has exactly k-1 ascents: the corresponding full half including i had N-1 ascents, and deletion of i removes exactly one ascent (H->i or i->J). Their concatenation is DS3 as a subsequence, with boundary distinct because the central mark requires d_H<d_i<d_J. The lemma gives d_H>=d_J, contradiction.

Hence for even N, M<=N-2. For odd N, the general upper N-1 already equals 2 floor((N-1)/2). N=1,2 have no such marks because the two ordinary donor offsets must surround the owner strictly. The translated-cubic chain furnishes matching lower in every N>=3.

## Exact combinatorial control

Run node check.js. Independently enumerate all DS2 words on k=2,...,6 labeled ranks with k-1 ascents by recursive extension, checking every new pair's compressed run count. Compute laminar roots directly from first/last indices and verify their increasing offsets. For k<=5 enumerate all ordered pairs of these words. Direct two-letter projection concatenation tests validate the DS3 condition, cross-root property, and impossibility of an ascending boundary.

At k=2..5 the total pairs are 9, 484, 72,361, 21,215,236; DS3-compatible pairs 3,29,823,52,320, zero ascending boundaries. All 101,407 k=6 maximal-ascent words also satisfy root order; no k=6 pair enumeration is claimed. SHA-256 6c2166e0ffa536b85b1ce6d719cbda281de17b818be4cb1e9e097c04cea20f51. The proof is analytic and not dependent on this finite control.
