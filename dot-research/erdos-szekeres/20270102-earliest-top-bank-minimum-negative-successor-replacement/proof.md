# The earliest top is the bank minimum, and one genuine last-record substitution

This is a strengthening of the saturated residual and its crossing envelope. It joins the initial-bank and earliest-top port schemes using actual signed geometry. It does not settle the remaining last-T1 or multiple-top cases.

## 1. Any nonfirst C-out K-cap source pins the first top to v

Use the fixed initial wide suffix-minimum bank I_bank, and v the non-wide minimum-y label of its complement. Let t be any nonfirst actual source of a K-cap with a C successor. In particular such a t exists whenever the original set Q of C-out-neighbor K-only ports is nonempty.

The actual C successor of t cannot belong to I_bank: t itself is outside the bank (it has a C successor), and I_bank is an initial prefix. Thus v lies strictly below t in y. If v preceded t, the edge v->t would be B. Since t is a nonfirst K-cap source, its actual prescribed first edge t->z is B, and every earlier point x<t makes x,t,z a strict cup (otherwise prepend x to exceed K). In particular v,t,z would be a genuine positive-only two-edge cup, contradicting the established non-wideness of v. Therefore v follows t.

The established actual suffix-minimum theorem for a C-out K-cap source says its endpoint is q, the earliest original top, and q is the minimum-y label of t's entire x-suffix. That suffix is contained in the bank complement and contains v. Hence

    q=v.

This uses a nonfirst source; it does not silently infer that a first source must have a positive first edge.

In the saturated unhit cap geometry a=A_s<t=A_r, the source a has no C successor and belongs to I_bank union {v}. In fact it lies strictly in I_bank: its edge to the later t is B and the real first edge from t is B, and the same predecessor cup-turn argument makes a wide; v is non-wide. Equivalently q=v is after t, so it cannot be the earlier a. Thus the actual unhit cap starts in the wide bank and ends at its complement minimum.

Under the no-high-fullheight assumption used for that saturated residual, every h=b-1 point that can be a Bport or a mixed root must precede v. If one followed v, the edge from the non-wide suffix-minimum v would be B and would prepend its (b-1)-edge Bcap, giving h(v)=b at the high top, excluded.

## 2. Enlarge Q without changing the certified elimination

In addition to the original Q, one may restore every K-only port all of whose actual b-edge ordinary suffix caps end at v. Denote this enlarged set by Qstar. The original Q is contained in Qstar by the preceding endpoint theorem. No high Qstar-port exists: it would be a K-rank label strictly before the endpoint v, impossible since v is earliest top.

Define Dstar=first+mixed+all eligible ports outside Qstar. It is a genuine R-clique because it is a subset of the proved D0 (and contains the first). Its size is at most b+1 by the same actual high-port gate. Adding v hits all maximum chains: every restored K-only port has all actual suffix caps ending v, while all mixed/B-ports are retained. If its size is <=b or v already selected, the induction deletion budget is achieved.

Thus in the corresponding unresolved pattern |Dstar|=b+1, no high eligible port and one representative d_i in every low row (all original double-row ports were removed; further restoring any singleton low port would already create slack). As before all selected labels precede v, and the existence of a mixed double-row source guarantees the actual cap Dstar followed by v has K vertices. Every retained K-only port has at least one actual suffix cap ending at a later top distinct from v, by definition of Qstar. This is a true extra constraint on the relevant port family, not a claim about a sampled suffix.

## 3. A uniform descent condition for nonwide intermediate labels

Take any w outside the bank before v with an actual C predecessor. It is nonwide, and w->v is C since v is the complement minimum. For every later retained representative d in Dstar the edge w->d must be C. Indeed suppose it were B.

* If d has h=b-1 (a mixed root or Bport), the B edge from the nonwide w prepends its actual (b-1)-edge Bcap. Thus h(w)=b, impossible because w->v is C.
* Otherwise d is a retained K-only port. A B edge from nonwide w cannot start a two-edge ordinary cup (its final edge would also be B), so it genuinely prepends every ordinary cap at d. In particular it makes w a true K-cap source with C successor v. The source is nonfirst because it has a C predecessor. Its prescribed first edge to d is an actual port incidence (predecessor cup and I(d) second height one). Thus d belongs to the original Q, hence to Qstar, contradiction.

The first label cannot be a later d. These are all possibilities for the retained labels. Therefore w.y>d.y for every retained d after w. This is a precise signed descent constraint.

## 4. A mixed root with no C successor before the first top

Let f be an actual retained mixed root in the saturated Dstar chain and suppose f.y<=d_b.y, where d_b is its last representative. Every C successor w of f satisfies w.y<f.y<=d_b.y. It is nonwide from its C predecessor f and is outside the bank.

If w is before d_b, section 3 forces w.y>d_b.y, contradiction. If it is strictly after d_b but before v, there is the C edge d_b->w. Appending it to Dstar gives a real K-cap ending before the earliest top, contradiction. Equality w=d_b is excluded by the strict y inequality. Thus every C successor of f occurs at v or after v. Any after-v such successor is an actual top label, since the same C edge d_b->w appends to the full K-1-vertex Dstar cap.

Consequently if v is the unique top (or more generally f lies below every later top), then its entire negative successor set is the singleton {v}. In particular all mixed rotated b-cups from this root are hit by deleting v, even if f itself is restored. This adds a concrete sufficient physical case to mixed-port-negative-successor-transport.md.

## 5. The complete last-cap-only, unique-top substitution subfamily

Suppose v is the unique top and Dstar is still saturated. Its final label d_b must have h=b-1: it cannot be a retained K-only port because every actual b-edge suffix from such a port would end at the unique top v, placing the port in Qstar. If it has height b-1, then d_b precedes v and v lies below it, so it is mixed (regardless of whether initially selected as a Bport).

Section 4 gives Cplus(d_b)={v}. If d_b is cap-only (the A_b slot), replace it in Dstar by v. The resulting set has exactly b+1 labels and hits all maximum ordinary and rotated caps:

* all other selected mixed/B-ports and all retained eligible ports remain hit;
* any restored K-only port's actual K-cap suffix ends v;
* any mixed rotated cup rooted at d_b has its unique C edge to v;
* any K-cap from d_b has v as its actual top endpoint (in particular v is the only top);
* d_b cannot be the designated second-label port of a maximal cap from any nonfirst source since it is cap-only, and first-source caps remain hit at the first label;
* d_b has h=b-1, so it cannot be a pure fullheight source.

This is a complete budget-preserving deletion in this genuine subclass. If the final mixed label is instead T1, merely restoring it while deleting v could restore a full pure Bcap whose second label is that port; the component-switch or another actual hitter is still needed. If there are multiple tops, its negative successors could include later ones; the singleton assertion is not automatic. No general sharp theorem for all b follows until these (and possible other specified) residual cases are handled.
