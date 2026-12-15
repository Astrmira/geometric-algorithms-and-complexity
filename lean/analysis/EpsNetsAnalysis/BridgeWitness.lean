/-
  The 115-site obstruction at threshold eight from notes 43 and 52.
  The kernel checks a reduced family of local traces and all 21 bridges.
-/
module

public import EpsNetsAnalysis.FiniteBallTables
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.BridgeWitness
open Finset EpsNets3D.FiniteBallTables

def base : List IntPt3 := [
    (41634, 17875, 205071),
    (-292454, -205686, -118514),
    (-69353, 2549, 90032),
    (-98490, -211897, -111412),
    (-294018, 94627, 296399),
    (44633, 218881, -74679),
    (-278546, 45189, 310876),
    (46798, -113175, 21152),
    (-85420, -8598, 117576),
    (67795, 349993, -96054),
    (33888, 185239, -73685),
    (72739, -303230, -169231),
    (66319, -270916, -155214),
    (43556, 11161, 227753),
    (44474, 200614, -74384),
    (79318, -98569, 444868),
    (50342, 244465, -92422),
    (42902, 66775, -145576),
    (-163005, 3828, 52194)]

private def localBalls : List ScaledBall3 := [
    (1, -186888, 22327, 32388, 86428094560),
    (1, -179408, 14423, 37626, 85666255202),
    (1, 69788, -297622, -17536, 149893576689),
    (1, 238329, -510874, -38500, 381401017858),
    (1, 224477, -646781, 4757, 515336079601),
    (1, -194204, 27733, 43710, 90534902381),
    (1, -193093, 29837, 28162, 86861748333),
    (1, -224707, -970844, 751618, 1347292147586),
    (1, -228876, -491511, 421846, 379642279723),
    (1, -154562, -895065, 626779, 1049826696845),
    (1, -256103, -1966844, 1472187, 5633340068086),
    (1, 175391, -536352, 38636, 352935827118),
    (1, -121048, -547497, 350677, 367526621626),
    (1, -113890, -500423, 312312, 304369409547),
    (1, -224654, -486893, 417216, 370713387807),
    (1, -385149, -3191646, 2451770, 15530944387843),
    (1, 73119, -56057, -12500, 63522704231),
    (1, 40318, -130532, 5928, 61787247637),
    (1, -163928, 386404, 246098, 180656066524),
    (1, 27619, 215865, 277083, 124040406605),
    (1, 32410, 215278, 281351, 126937415769),
    (1, -134595, 326142, 213952, 130967927454),
    (1, -108920, 335993, 215929, 128789841071),
    (1, 105360, 335280, 374750, 223559459501),
    (1, 43144, 211464, 282973, 127975267619),
    (1, 28400, 190076, 266613, 117233500972),
    (1, -191803, 58526, 31054, 86468486632),
    (1, 32847, 186782, 264717, 116347960893),
    (1, 21023, 149964, 245323, 105000874167),
    (1, 96385, 195905, 325697, 163516924973),
    (1, 10318, 70791, 45605, 37602214027),
    (1, 583333, 245801, 560932, 708281153531),
    (1, 216, 181512, 61526, 57831068585),
    (1, 114762, 302686, 320280, 177823291975),
    (1, 160680, 245206, 281072, 151692706896),
    (1, -177353, 26098, 39028, 84526301170),
    (1, 13938, 121791, 229422, 99346825588),
    (1, 125308, -71577, -24979, 77240581183),
    (1, 140595, -128674, 110369, 113251235373),
    (1, 675872, -72095, 296741, 615579945788),
    (1, 347653, -61218, 103046, 190477791532),
    (1, 310402, -2347, 137974, 157068498979),
    (1, -207014, -472641, 398323, 339788768683),
    (1, -200818, -1138595, 876287, 1865822566881),
    (1, -254324, -1892744, 1419523, 5212965749757),
    (1, 253975, -111498, -52398, 137819993668),
    (1, 4051590, -2641451, -1633819, 26566135315380),
    (1, -115792, 342254, 221481, 134825370330),
    (1, -188201, 411976, 262798, 211588539662),
    (1, -682041, 1287285, 991825, 2799573668818),
    (1, 6067138, 1933435, 6034063, 76588273624243),
    (1, 5279711, 169688, 259908, 27520412041405),
    (1, 774807, -65726, 320368, 770279337544),
    (1, 865257, 49999, 118423, 746364425915),
    (1, 110233, 324456, 346103, 201439751072),
    (1, 93170, 329448, 337946, 194735228121),
    (1, 5424857, 166809, 157964, 29003647073313),
    (1, 1913611, 151865, 82348, 3558793713149),
    (1, 2065855, 31043, 38630, 4127527550933),
    (1, 1771720, 18363, 26757, 3028444685787),
    (1, 1891522, 22632, 30483, 3454260152815),
    (1, 2114454, 33924, 37838, 4325200460791),
    (1, 2155490, -25538, 683, 4513170577853),
    (1, 2098544, 23884, 35126, 4260199799425),
    (1, 2128175, 34531, 39081, 4382296057065),
    (3, 6469930, 126550, 103396, 40531166307439),
    (1, 2137015, 37242, 36760, 4419593086548),
    (1, 1639687, 21994, 18788, 2591657161201),
    (1, 1927970, 23992, 44962, 3592982797092),
    (1, 2128043, 36706, 36768, 4382204052901),
    (1, 1585129, 40103, 72401, 2426716696190),
    (1, 409911, -73629, 90733, 235468388729),
    (1, 1346878, 3841, 5331, 1748473499703),
    (1, 4167255, 116541, 111885, 17039167526293),
    (1, -610447, 212369, -271893, 468067537843),
    (1, -230225, -448941, 358630, 303414866345),
    (1, -5809669, -102232, -3281207, 44327519260045),
    (1, -988905, -163609, -541265, 1274367908096),
    (1, -538224, -162706, -223423, 396100085559),
    (1, -472494, -123653, -186813, 313013873956),
    (1, -907251, -173407, -504932, 1090056359056),
    (1, -388963, -408672, 64298, 279025067370),
    (1, -469413, -137361, -174412, 305281597173),
    (1, -215451, -337180, 292615, 192638767384),
    (1, -26427, -347175, 115989, 145811452913),
    (1, -94208, -371073, 197070, 166260219863),
    (1, -157184, -312888, 227000, 149372967761),
    (1, 207952, -625358, 17841, 476406256707),
    (1, -263831, -54913, -271604, 185459076586),
    (1, -593933, 212661, -244911, 436786122083),
    (1, -253118, 100390, -11213, 106777283833),
    (1, -220969, -436198, 372995, 299866254520),
    (1, -220539, -161489, 186709, 101241045465),
    (1, -322265, -190080, 312610, 187183874160),
    (1, -580390, 207996, -235518, 416554743020),
    (1, -193008, 40846, 19591, 89857493673),
    (1, -189861, 66871, -36883, 91545545682),
    (1, -384178, 249313, -132918, 215826341216),
    (1, -214047, -327290, 285827, 184447311282),
    (1, -2775901, 1053308, -1695415, 11278465925681),
    (1, -1012635, 375937, -541895, 1366780200324),
    (1, -879446, 320847, -441221, 1002668952785),
    (1, -418285, -552132, 203931, 442395571082),
    (1, -657533, -1100641, 321740, 1561539270987),
    (1, -300399, -1002734, 681565, 1352600339048),
    (1, -395249, -750853, 382476, 732530982757),
    (1, -1449169, -199631, -775891, 2694589905182),
    (1, -1118442, 408785, -595922, 1660491993373),
    (1, -1198156, -402148, -711428, 2080312323215),
    (1, -427328347, 38121919, -369100024, 320258110467677543),
    (1, -64019, -24842, -251092, 102533311268),
    (1, -81527, -15803, -206667, 88464528190),
    (1, -229234, 189339, -1486785, 2069919499189),
    (1, -829306, 191587, -1676718, 3331044698180),
    (1, -618097, 494859, -3388562, 11509357387752),
    (1, -66550, -20571, -278947, 111453507669),
    (1, -912631, 191826, -1703026, 3568601132631),
    (1, -1345211, 219317, -1977738, 5554337102261),
    (1, -371677, -446226, 104399, 292989784762),
    (1, -253411, -531313, 252663, 336393871131),
    (1, -237204, -497143, 241667, 300839310754),
    (1, -344122, -632677, 282582, 491033516281),
    (1, -186554, -465975, 228793, 252481024554),
    (1, -166035, 144281, -1228613, 1379707907368),
    (1, -186170, 157811, -1304967, 1569489216158),
    (1, -158582, 141401, -1197548, 1308128106775),
    (1, -74285, 177508, -2133968, 4256524120873),
    (1, -649196, 416546, -35484, 522190670319),
    (1, -627090, 227259, -267856, 489622879266),
    (1, -650745, 233626, -283803, 528271360158),
    (1, -174433, 188930, -1484476, 2036415397467),
    (1, -208095, 275497, -2020364, 3856249065872),
    (1, -146604, 134112, -1155607, 1212348686545),
    (1, -150008, 140290, -1193261, 1295282025376),
    (1, -215558, -422352, 356601, 277051185351),
    (1, -215709, -357748, 308215, 211104956800),
    (4, -771799, 122248, 108066, 1390235091133),
    (1, 28368, -15576, -83935, 55460558860),
    (1, -115626, 33348, -93016, 60831021433),
    (1, -193832, -276839, 250620, 144375009852),
    (1, -44927, -288426, 134452, 106293981472),
    (1, 16266, -39336, -101221, 59124456391),
    (1, -125586, 338546, 209094, 130678170437),
    (1, -150834, 367944, 230175, 159813476872),
    (1, -164605, 351036, 202692, 143266191376),
    (1, -120735, 302993, 181934, 108056085613),
    (1, -160410, 343451, 191682, 134921021000),
    (1, -301594, 361156, 120341, 183454059012),
    (1, -412814, 252146, -81324, 214715559236),
    (1, -192192, 52458, 29736, 86581247833),
    (1, -543486, 799272, 544667, 1066326016756),
    (1, -6722844, 7367875, 5199648, 124625147484817),
    (1, -47941, 187792, 49806, 60990906718),
    (1, -254368, -1892019, 1418752, 5208303270446),
    (1, -118351, 182683, -1839174, 3141316964985),
    (1, 931313, -142824, -2112027, 5067826937043),
    (1, -71913, -1571, -252043, 101106966226),
    (1, -144099, 137453, -1207908, 1326443667423),
    (1, -162616, 346946, 195822, 138495999873),
    (1, -235381, 354443, 156818, 155854212314),
    (1, -8273, 693215, 421670, 505488829048),
    (1, -1788584, 2654267, 1924195, 13255610164996),
    (1, 6987618, 153312, 164504, 48266551035979),
    (1, 2299696, 48013, 38332, 5127284908529),
    (1, 2262662, 48308, 38540, 4961618508224),
    (1, 2416753, -134014, -90764, 5751769623190),
    (1, 14898922, 1054082, 224607, 221813109951083),
    (1, 2204306, 37109, 40071, 4704741760334),
    (1, 3022002, -179740, -93357, 9010703252831),
    (1, 2211410, 18582, 33886, 4737231572248),
    (1, 2258794, 46062, 38104, 4944467585652),
    (1, 3515790, -925977, -647893, 13688160729530)]

private def exceptional (p : IntPt3) : Bool :=
  !([-98490, -294018, 43556, 44474, 42902] : List Int).contains p.1

private def marker : ℕ := 1 <<< indexOf exceptional base

private theorem local_table : certifies base localBalls 14 marker := by
  decide +kernel

private theorem local_valid :
    localBalls.all (fun b => decide (valid base b 8)) = true ∧
    (base.filter exceptional).length = 14 ∧
    base.all (fun p => decide (44553 < p.1) == false || exceptional p) = true := by
  decide +kernel

def T : Int := 2^20

def origin (i : ℕ) : IntPt3 :=
  ((i:Int)^2*T^4, i*T^5, (i:Int)^3*T^3)

def move (i : ℕ) (p : IntPt3) : IntPt3 :=
  ((origin i).1+p.1, (origin i).2.1+p.2.1, (origin i).2.2+p.2.2)

def block (i : ℕ) : List IntPt3 := base.map (move i)
def extra := move 6 (60000,0,0)
def full : List IntPt3 :=
  block 0 ++ block 1 ++ block 2 ++ block 3 ++ block 4 ++ block 5 ++ [extra]

private def near (i : ℕ) (p : IntPt3) : Bool :=
  decide (|p.2.1 - (origin i).2.1| < 2*10^10)

private theorem separated :
    full.Nodup ∧ full.length = 115 ∧
    (List.range 6).all (fun i => full.filter (near i) == block i) = true ∧
    localBalls.all (fun b =>
      decide (|b.2.2.1| < 10^10 ∧ b.2.2.2.2 < (10^10)^2)) = true := by
  decide +kernel

def liftBall (i : ℕ) (b : ScaledBall3) : ScaledBall3 :=
  (b.1, b.2.1 + b.1*(origin i).1, b.2.2.1 + b.1*(origin i).2.1,
     b.2.2.2.1 + b.1*(origin i).2.2, b.2.2.2.2)

private theorem moved (i : ℕ) (b : ScaledBall3) (p : IntPt3) :
    inside (liftBall i b) (move i p) = inside b p := by
  simp only [inside, liftBall, move, scaledBallContainsPt]
  ring_nf

private theorem confined {i : ℕ} {b : ScaledBall3} (hb : b ∈ localBalls)
    {p : IntPt3} (hin : inside (liftBall i b) p = true) : near i p = true := by
  have hb' := of_decide_eq_true (List.all_eq_true.mp separated.2.2.2 b hb)
  let X := b.1*p.1-(b.2.1+b.1*(origin i).1)
  let Y := b.1*p.2.1-(b.2.2.1+b.1*(origin i).2.1)
  let Z := b.1*p.2.2-(b.2.2.2.1+b.1*(origin i).2.2)
  change decide (0 < b.1 ∧ 0 < b.2.2.2.2 ∧ X*X + Y*Y + Z*Z < b.2.2.2.2) = true at hin
  obtain ⟨hd, _, hdist⟩ := of_decide_eq_true hin
  dsimp [X, Y, Z] at hdist
  have h1 : (b.1*p.2.1 - (b.2.2.1 + b.1*(origin i).2.1))^2 < ((10:ℤ)^10)^2 := by
    linarith only [hdist, hb'.2, sq_nonneg (b.1*p.1-(b.2.1+b.1*(origin i).1)),
      sq_nonneg (b.1*p.2.2-(b.2.2.2.1+b.1*(origin i).2.2))]
  have hy := abs_lt_of_sq_lt_sq' h1 (by norm_num)
  have hc := abs_lt.mp hb'.1
  rw [near, decide_eq_true_eq, abs_lt]
  constructor
  · by_contra! ha
    have hz := mul_le_mul_of_nonneg_left ha hd.le
    linarith
  · by_contra! ha
    have hz := mul_le_mul_of_nonneg_left ha hd.le
    linarith

private theorem block_trace {i : ℕ} (hi : i < 6) {b : ScaledBall3} (hb : b ∈ localBalls) :
    full.filter (inside (liftBall i b)) = (base.filter (inside b)).map (move i) := by
  have hsep : full.filter (near i) = block i :=
    eq_of_beq (List.all_eq_true.mp separated.2.2.1 i (List.mem_range.mpr hi))
  have hh : ((fun p => inside (liftBall i b) p && near i p) : IntPt3 → Bool) =
      inside (liftBall i b) := by
    funext p
    cases h : inside (liftBall i b) p with
    | false => simp
    | true => simp [confined hb h]
  calc
    _ = (full.filter (near i)).filter (inside (liftBall i b)) := by
      rw [List.filter_filter, hh]
    _ = _ := by
      rw [hsep, block, List.filter_map]
      simp only [Function.comp_def, moved]

/-! ## Fifteen intergroup balls and six balls using the extra point -/

def bridge (i j : ℕ) : ScaledBall3 :=
  let s : ℤ := (i:ℤ)+j
  let p : ℤ := (i:ℤ)*j
  let c := T^2 + 3*s^2 - 2*p
  let x := T^6 - T^2*((s^2+2*p)*c-4*s^2*p+p^2)
  let y := -T*(-2*s*p*c+2*s*p^2)
  let z := -T^3*(-2*s*c+2*s*(s^2+2*p)-2*s*p)
  let cutoff : ℤ := if j = 6 then 44553 else 58000
  (2, x, y, z, x^2+y^2+z^2-4*T^6*(p^2*c+cutoff))

private def cap (i : ℕ) : List IntPt3 :=
  if i = 6 then [extra] else (base.filter (fun p => decide (44553 < p.1))).map (move i)

private def bridgeOK (i j : ℕ) : Bool :=
  let b := bridge i j
  decide (valid full b 8) &&
  (full.filter (inside b)).all (fun p => (cap i ++ cap j).contains p)

private theorem bridges :
    (List.range 7).all (fun i => (List.range 7).all
      (fun j => decide (j ≤ i) || bridgeOK i j)) = true := by
  decide +kernel

/-! ## What any putative small net would have to omit -/

private def avoids (f : IntPt3 → Bool) : Prop :=
  ∀ b, valid full b 8 → (∀ p ∈ full.filter (inside b), f p = true) → False

private def count (f : IntPt3 → Bool) (i : ℕ) :=
  ((block i).filter f).length

private def lost (f : IntPt3 → Bool) (i : ℕ) :=
  ∀ p ∈ cap i, f p = true

private theorem local_limit {f : IntPt3 → Bool} (good : avoids f)
    {i : ℕ} (hi : i < 6) : count f i ≤ 14 ∧ (14 ≤ count f i → lost f i) := by
  by_cases h : 14 ≤ count f i
  · let g := f ∘ move i
    have hc : count f i = (base.filter g).length := by
      rw [count, block, List.filter_map, List.length_map]
    rcases trace_or_exception local_table g (by omega) with bad | mark
    · obtain ⟨b, hb, hmiss⟩ := bad
      have vb := of_decide_eq_true (List.all_eq_true.mp local_valid.1 b hb)
      have htr := block_trace hi hb
      have hv : valid full (liftBall i b) 8 := by
        refine ⟨vb.1, vb.2.1, ?_⟩
        rw [htr, List.length_map, vb.2.2]
      exfalso
      apply good _ hv
      rw [htr]
      intro p hp
      obtain ⟨u, hu, rfl⟩ := List.mem_map.mp hp
      obtain ⟨hmem, hit⟩ := List.mem_filter.mp hu
      exact hmiss u hmem hit
    · rw [marker, Nat.shiftLeft_eq, one_mul, Nat.testBit_two_pow, decide_eq_true_eq] at mark
      have he := index_eq mark.symm
      refine ⟨by rw [hc, he, local_valid.2.1], ?_⟩
      intro _ p hp
      rw [cap, ite_eq_right (by omega : i ≠ 6)] at hp
      obtain ⟨u, hu, rfl⟩ := List.mem_map.mp hp
      obtain ⟨hmem, hit⟩ := List.mem_filter.mp hu
      have hq := List.all_eq_true.mp local_valid.2.2 u hmem
      have hexc : exceptional u = true := by simpa [hit] using hq
      have hfg : u ∈ base.filter g := by rw [he]; exact List.mem_filter.mpr ⟨hmem, hexc⟩
      exact (List.mem_filter.mp hfg).2
  · exact ⟨by omega, fun h' => False.elim (h h')⟩

private theorem no_pair {f : IntPt3 → Bool} (good : avoids f)
    {i j : ℕ} (hij : i < j) (hj : j ≤ 6) (h1 : lost f i) (h2 : lost f j) : False := by
  have h := List.all_eq_true.mp (List.all_eq_true.mp bridges i
    (List.mem_range.mpr (by omega))) j (List.mem_range.mpr (by omega))
  simp only [decide_eq_false (by omega : ¬j ≤ i), Bool.false_or, bridgeOK,
             Bool.and_eq_true, decide_eq_true_eq] at h
  apply good _ h.1
  intro p hp
  have hmem := List.contains_iff_mem.mp (List.all_eq_true.mp h.2 p hp)
  exact (List.mem_append.mp hmem).elim (h1 p) (h2 p)

private theorem enough (f : IntPt3 → Bool) (good : avoids f) :
    (full.filter f).length ≤ 79 := by
  have hsize : (full.filter f).length =
      count f 0 + count f 1 + count f 2 + count f 3 + count f 4 + count f 5 +
        ([extra].filter f).length := by
    simp only [full, count, List.filter_append, List.length_append]
  have hsingle : ([extra].filter f).length ≤ 1 :=
    List.length_filter_le _ _
  by_cases h : ∃ i, i < 6 ∧ 14 ≤ count f i
  · obtain ⟨i, hi, hcount⟩ := h
    have hi' := (local_limit good hi).2 hcount
    have hlast : ([extra].filter f).length = 0 := by
      have he : f extra = false := by
        cases he : f extra with
        | false => rfl
        | true =>
          exfalso
          apply no_pair good hi (le_refl 6) hi'
          intro p hp
          have hp' : p = extra := by simpa [cap] using hp
          exact hp' ▸ he
      simp [he]
    have hbound : ∀ j < 6, count f j ≤ 13 + (if i = j then 1 else 0) := by
      intro j hj
      by_cases he : i = j
      · simpa [he] using (local_limit good hj).1
      rw [ite_eq_right he]
      by_contra! hh
      have hz := (local_limit good hj).2 (by omega)
      rcases lt_or_gt_of_ne he with hlt | hgt
      · exact no_pair good hlt hj.le hi' hz
      · exact no_pair good hgt hi.le hz hi'
    have ha := hbound 0 (by decide)
    have hb := hbound 1 (by decide)
    have hc := hbound 2 (by decide)
    have hd := hbound 3 (by decide)
    have he := hbound 4 (by decide)
    have hf := hbound 5 (by decide)
    have cases : i = 0 ∨ i = 1 ∨ i = 2 ∨ i = 3 ∨ i = 4 ∨ i = 5 := by omega
    rcases cases with rfl | rfl | rfl | rfl | rfl | rfl <;>
      norm_num at ha hb hc hd he hf <;> omega
  · have hall (i : ℕ) (hi : i < 6) : count f i < 14 :=
      lt_of_not_ge fun hh => h ⟨i, hi, hh⟩
    have ha := hall 0 (by decide)
    have hb := hall 1 (by decide)
    have hc := hall 2 (by decide)
    have hd := hall 3 (by decide)
    have he := hall 4 (by decide)
    have hf := hall 5 (by decide)
    omega

noncomputable section
open scoped Classical

/-- 保留实际坐标表，供同一样本的上下界共同引用。 -/
theorem fixed_eight :
    (sites full).card = 115 ∧ ∀ S ⊆ sites full, S.card < 36 → ∃ B : ContinuousBall3 ℝ,
        ((sites full).filter B.contains).card = 8 ∧
        Disjoint S ((sites full).filter B.contains) := by
  have hn := separated.1
  have hc : (sites full).card = 115 := (card_sites hn).trans separated.2.1
  refine ⟨hc, ?_⟩
  intro S hS hsmall
  let A := sites full \ S
  have ha : 80 ≤ A.card := by
    dsimp [A]
    rw [card_sdiff_of_subset hS]
    omega
  have he := omitted_length hn A sdiff_subset
  by_contra bad
  have good : avoids (flags A) := by
    intro b hv hmiss
    obtain ⟨B, hsize, hsub⟩ := realize hn A hv
      (fun p hp hit => hmiss p (List.mem_filter.mpr ⟨hp, hit⟩))
    apply bad
    refine ⟨B, hsize, disjoint_left.mpr ?_⟩
    intro p hp ht
    exact (mem_sdiff.mp (hsub ht)).2 hp
  have := enough (flags A) good
  omega

/-- A continuous three-dimensional sample with 115 sites such that meeting
every ball containing at least eight sites requires at least 36 selections. -/
theorem threshold_eight :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = 115 ∧
      ∀ S ⊆ P, S.card < 36 → ∃ B : ContinuousBall3 ℝ,
        (P.filter B.contains).card = 8 ∧ Disjoint S (P.filter B.contains) := by
  exact ⟨sites full, fixed_eight⟩

/-- The normalized size exceeds 5/2 even under the usual real threshold. -/
theorem above_five_halves :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = 115 ∧
      ∀ S, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (8/115) P S →
        (5:ℝ)/2 < (8/115 : ℝ) * S.card := by
  obtain ⟨P, hP, h⟩ := threshold_eight
  refine ⟨P, hP, ?_⟩
  intro S hS
  have hs : 36 ≤ S.card := by
    by_contra! hlt
    obtain ⟨B, hc, hd⟩ := h S hS.1 hlt
    obtain ⟨p, hp, hit⟩ := hS.2 B (by rw [hP, hc]; norm_num)
    exact disjoint_left.mp hd hp (mem_filter.mpr ⟨hS.1 hp, hit⟩)
  have hs' : (36:ℝ) ≤ S.card := by exact_mod_cast hs
  linarith

end
end EpsNets3D.BridgeWitness
