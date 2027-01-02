# One-positive-hole low N: arbitrary-b terminal rank localization

This is a self-contained structural lemma for the d2=1 nonrow low stock, not a closure of the full one-positive-hole sector. It reduces the exceptional one-column endpoint to at most one actual height and gives explicit true cap witnesses and rank-shift bounds uniformly in b.

Use the original signed a=2,b>=2,d<=1 sector, original incoming c and low S={c<=b+1}, R={c=b+1}, N=S minus R. Suppose the positive hybrid low deficiency d2 equals one, so with B=b-1 the true N stock has size binom(B+2,2)-1. Every original c on N is at most b; in N itself ordinary cap<=B and ordinary cup<=2 edges. Its ordinary outgoing ideals O_N are injective in the triangular lattice

    (i,j), 0<=j<=i<=B,

and occupy every type except one missing H=(a,k), 0<=k<=a<=B. Denote the existing one-column labels T_d=(d,0) and source-row labels A_d=(B,d).

## 1. A maximal actual N cap into every one-column label except possibly T_a

For a present T_d, its canonical type path is

    A_d=(B,d), (B-1,d), ..., (d,d), (d,d-1), ..., (d,0)=T_d.

This has B edges whenever all its types exist. Each first-column reduction has exact outgoing cup rank one, and each second-column reduction has exact outgoing cup rank two, by prescribed-first-edge separation (singleton ideal difference). The actual x-order follows strict nested decrease of the outgoing ideals. A cup turn would force the preceding edge's outgoing cup rank to be at least one larger than the following edge's rank. Since these ranks are nondecreasing, every actual consecutive turn is cap.

If d!=a and this canonical path meets H, the hole must be on its horizontal segment at secondheight d=k, with a>d. In that case d+1<=B and use the alternate path

    A_(d+1)=(B,d+1),..., (d+1,d+1), (d,d), (d,d-1), ..., T_d.

Its horizontal edge cup ranks are one, the single diagonal edge has rank either one or two by its two-cell ideal difference, and the final vertical edge ranks are two. Thus all actual turns are again cap. It has (B-d-1)+1+d=B edges, and it avoids H: its upper segment has secondheight d+1, its diagonal arrival is (d,d), and its final segment firstheight d<a. If the missing type is itself an ordinary T_d, only d=a is missing and not claimed. If H=(0,0), T0 is simply absent.

Therefore every present T_d with d!=a has actual incoming ordinary rank B in N. Its original incoming c_P equals exactly b, since it belongs to N and the genuine N witness already has b vertices. No such assertion is made for the unique remaining T_a, when present.

The canonical source A_d has an actual incoming cap within N along the top firstheight-B row of secondheight descending from B to d, skipping the possible sole missing type there. These edges all have exact outgoing cup rank two, so the actual chain is cap. Its length is at least B-d-1, or B-d when the missing type does not lie on that chain. For the alternate source A_(d+1), the missing H if in the top row has secondheight d, strictly below the source, hence the entire preceding source row is present; its incoming length is at least B-d-1. Thus every good T_d has a witnessed maximal N cap with a source of actual N incoming rank at least B-d-1 (in fact at least zero), and at least B-d if H is not in the source row and d!=k.

## 2. Exact one-column rank transport range

Let D_N be the complement-rotated actual incoming ordinary ideal in the smaller [2]x[B] rectangle. Ordinary cap/cup concatenation within the true N stock implies O_N(p)⊆D_N(p) for every label; both arrays are injective.

For each good d!=a, write D_N(T_d)=(e_d,0), because the actual maximal incoming cap length is B. Then e_d>=d. These e_d are pairwise distinct and strictly increasing in d: the original T sequence is decreasing in d in x-order (nested outgoing types), and the same actual incoming-maximal-c row within N has strictly increasing incoming second height in x-order. The transformed first height e does the opposite.

If T_a is present and also attains incoming rank B, the same property holds for it: the full smaller one-column family has B+1 distinct output slots and e_d>=d, so all e_d=d. Otherwise only the possible index a is lost from this one-column mapping, and for every good d we have

    e_d=d for d>a,
    d<=e_d<=d+1 for d<a.

Indeed for d>a there are B-d larger good indices requiring distinct output heights larger than e_d and at most B. Thus e_d<=d. For d<a there are B-d-1 such higher indices, giving e_d<=d+1. The lower bounds come from the complementary inclusion. In particular, any one-unit increases among indices below a form a contiguous suffix of that good-index interval (strictly increasing maps cannot subsequently drop a +1 shift without colliding). These are exact consequences of the single missing type, independent of where the hybrid original/full incoming changes occurred.

For all good d, I_N(T_d)=(B,B-e_d). Original I_P(T_d).first=B as proved in §1, while its secondheight is at least B-e_d and at most b-d=B+1-d. The upper bound uses the ordinary complement-rotated inclusion within the full original low stock: an ordinary outgoing N cap of length d ends low and may not concatenate with incoming witnesses beyond low cap budget b. Thus

    max(0,B-d-1) <= I_P(T_d).second <= B+1-d,

with the lower bound improved to B-d when d>a or when e_d=d. The same complementary concatenation for actual positive outgoing caps (as in joint-low-deficiency-transport.md) gives

    h_P(T_d) <= b-I_P(T_d).second <= d+2,

and <=d+1 in the improved e_d=d case (also obeying the original universal bound b). This uses the verified original ordinary/B dual inclusion, not an identification of ordinary outgoing cap length with actual Bheight.

## 3. True positive ladder even through the exceptional type

For any existing Q_i=(i,1), i>=1, its edge to T_i, if T_i exists, has exact prescribed outgoing cap length one and outgoing cup length two (the singleton cell (2,1)). Therefore for every later existing T_j with j<i, the turn Q_i,T_i,T_j is cup: a cap turn would extend that prescribed outgoing cap beyond one edge. Since a true cup cannot have a negative last edge in this signed sector (B->C is cap and C->C is cap by the negative-only cup restriction), T_i->T_j is positive.

For every good d!=a, follow the actual descending T sequence from T_d to the smallest existing one-column index, bypassing index a whether or not T_a exists. All emitting indices i!=a have their Q_i present, because there is only the single missing type with firstheight a. Their actual edges are positive by the preceding argument. Each T_i in N has no outgoing ordinary two-edge cup, so every turn in this positive sequence is cap. Thus

    h_P(T_d) >= d - 1_{a<d},

with the vacuous zero lower bound when d=0. If T_a is present and Q_a present, the full one-column ladder instead gives h_P(T_d)>=d for all d. If H is the absent Q_a or T_a, the bypass statement is the safe uniform alternative.

These are genuine physical cap witnesses in the actual N subset. Their existence and the rank bounds do not yet guarantee the append step into every original R point: that requires further control of the actual original incoming rank at the chosen T_d, the chosen source rank, and the T_d versus R_h x-order. Therefore this lemma is not itself a one-hole cardinality proof. It supplies a structured arbitrary-b replacement for ad hoc enumeration of all ordinary N types, particularly relevant to delta=3 high-W cases where d2=1 is the only nontrivial hybrid low deficiency after the full-ordinary-R and d2=0 branches.