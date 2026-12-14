module

public import EpsNetsAnalysis.FiniteBallTables

@[expose] public section

namespace EpsNets3D.Transversals.RadonGrid
open FiniteBallTables Finset
open scoped Classical

-- 证书以未选点表中的位置编号。二元支撑重复末位，三元支撑用严格递增的编号。
abbrev Item := ℕ × ℕ × ℕ × RadonCoreCert

def slot (a b c : ℕ) := a + 48*b + 2304*(c-b)

def mark (r : Item) := slot r.1 r.2.1 r.2.2.1

def index (U : List ℕ) (i : ℕ) := U[i]?.getD 135

def verify (pts : List IntPt3) (S U : List ℕ) (r : Item) : Bool :=
  let (a,b,c,z) := r
  decide (a < b ∧ b ≤ c ∧ c < 48) &&
    checkSingleRadonCore pts S z &&
    z.1.all (fun t => decide
      (t.1 = index U a ∨ t.1 = index U b ∨ t.1 = index U c))

def mask : List Item → ℕ
  | [] => 0
  | r :: rs => (1 <<< mark r) ||| mask rs

-- 先查二元支撑。只有三个二元支撑都不能排除时才查三元支撑。
def complete (m : ℕ) : Bool :=
  (List.range 48).all fun k => (List.range k).all fun j =>
    m.testBit (slot j k k) || (List.range j).all fun i =>
      m.testBit (slot i j j) || m.testBit (slot i k k) || m.testBit (slot i j k)

theorem lookup {rs : List Item} {i : ℕ} (h : (mask rs).testBit i = true) :
    ∃ r ∈ rs, mark r = i := by
  induction rs with
  | nil => simp [mask] at h
  | cons r rs ih =>
    rw [mask, Nat.testBit_or, Nat.shiftLeft_eq, one_mul, Nat.testBit_two_pow,
      Bool.or_eq_true, decide_eq_true_eq] at h
    rcases h with h|h
    · exact ⟨_,List.mem_cons_self,h⟩
    · obtain ⟨x,m,e⟩ := ih h
      exact ⟨x,List.mem_cons_of_mem _ m,e⟩

variable {pts : List IntPt3} {S U : List ℕ} {rs : List Item}

theorem block (hv : rs.all (verify pts S U) = true) (B : ContinuousBall3 ℝ)
    (miss : ∀ j ∈ S, ¬ B.containsInt (getPt3D pts j))
    {a b c : ℕ} (ab : a < b) (bc : b ≤ c) (cm : c < 48)
    (ha : B.containsInt (getPt3D pts (index U a)))
    (hb : B.containsInt (getPt3D pts (index U b)))
    (hc : B.containsInt (getPt3D pts (index U c))) :
    (mask rs).testBit (slot a b c) ≠ true := by
  intro h
  obtain ⟨⟨x,y,z,r⟩,m,id⟩ := lookup h
  have ok := List.all_eq_true.mp hv _ m
  simp only [verify, Bool.and_eq_true, decide_eq_true_eq] at ok
  obtain ⟨⟨⟨xy,yz,zm⟩,good⟩,inside⟩ := ok
  change slot x y z = slot a b c at id
  unfold slot at id
  have h1 : z - y = c - b := by omega
  rw [h1] at id
  have h2 : y = b := by omega
  have ei : x = a ∧ y = b ∧ z = c := by omega
  obtain ⟨rfl,rfl,rfl⟩ := ei
  obtain ⟨j,mj,hj⟩ := radonCore_blocks_any_continuous_ballF pts S r B good (by
    intro t mt
    rcases of_decide_eq_true (List.all_eq_true.mp inside t mt) with e|e|e
    · rwa [e]
    · rwa [e]
    · rwa [e])
  exact miss _ mj hj

theorem ordered (hv : rs.all (verify pts S U) = true) (all : complete (mask rs) = true)
    (B : ContinuousBall3 ℝ) (miss : ∀ j ∈ S, ¬ B.containsInt (getPt3D pts j))
    {a b c : ℕ} (ab : a < b) (bc : b < c) (cm : c < 48)
    (ha : B.containsInt (getPt3D pts (index U a)))
    (hb : B.containsInt (getPt3D pts (index U b)))
    (hc : B.containsInt (getPt3D pts (index U c))) : False := by
  unfold complete at all
  have f := List.all_eq_true.mp (List.all_eq_true.mp all c (List.mem_range.mpr cm)) b
    (List.mem_range.mpr bc)
  rw [Bool.or_eq_true] at f
  rcases f with p|p
  · exact block hv B miss bc le_rfl cm hb hc hc p
  have g := List.all_eq_true.mp p a (List.mem_range.mpr ab)
  simp only [Bool.or_eq_true] at g
  rcases g with (q|q)|q
  · exact block hv B miss ab le_rfl (bc.trans cm) ha hb hb q
  · exact block hv B miss (ab.trans bc) le_rfl cm ha hc hc q
  · exact block hv B miss ab bc.le cm ha hb hc q

-- 在有限编号集上先取两个最小元，使同一无序三元组只需检查一次。
theorem triple {A : Finset ℕ} (h : 3 ≤ A.card) :
    ∃ i ∈ A, ∃ j ∈ A, ∃ k ∈ A, i < j ∧ j < k := by
  have n : A.Nonempty := card_pos.mp (by omega)
  let i := A.min' n
  have hi : i ∈ A := A.min'_mem n
  have l := card_erase_of_mem hi
  have n' : (A.erase i).Nonempty := card_pos.mp (by omega)
  let j := (A.erase i).min' n'
  have hj : j ∈ A.erase i := (A.erase i).min'_mem n'
  have l' := card_erase_of_mem hj
  obtain ⟨k,hk⟩ := card_pos.mp (show 0 < ((A.erase i).erase j).card by omega)
  exact ⟨i,hi,j,mem_of_mem_erase hj,k,mem_of_mem_erase (mem_of_mem_erase hk),
    A.min'_lt_of_mem_erase_min' n hj,(A.erase i).min'_lt_of_mem_erase_min' n' hk⟩

noncomputable def selected (pts : List IntPt3) (S : List ℕ) := sites (S.map (getPt3D pts))

theorem sound (hv : rs.all (verify pts S U) = true) (all : complete (mask rs) = true)
    (split : ∀ p ∈ pts, p ∈ S.map (getPt3D pts) ∨ p ∈ U.map (getPt3D pts))
    (len : U.length = 48)
    (B : ContinuousBall3 ℝ) (heavy : 3 ≤ ((sites pts).filter B.contains).card) :
    ∃ x ∈ selected pts S, B.contains x := by
  by_contra! hm
  have miss (j) (mj : j ∈ S) : ¬ B.containsInt (getPt3D pts j) := by
    exact hm _ (mem_image.mpr ⟨_,List.mem_toFinset.mpr (List.mem_map.mpr ⟨j,mj,rfl⟩),rfl⟩)
  let pt (i : ℕ) := getPt3D pts (index U i)
  let Q := (range 48).filter fun i => B.containsInt (pt i)
  have sub : (sites pts).filter B.contains ⊆ Q.image (fun i => embed (pt i)) := by
    intro x hx
    obtain ⟨hx,hit⟩ := mem_filter.mp hx
    obtain ⟨p,hp,rfl⟩ := mem_image.mp hx
    rcases split p (List.mem_toFinset.mp hp) with l|r
    · exact (hm _ (mem_image.mpr ⟨p,List.mem_toFinset.mpr l,rfl⟩) hit).elim
    obtain ⟨u,hu,rfl⟩ := List.mem_map.mp r
    obtain ⟨i,hi,eq⟩ := List.mem_iff_getElem.mp hu
    have idx : index U i = u := by simp [index,hi,eq]
    have ip : pt i = getPt3D pts u := by simp [pt,idx]
    refine mem_image.mpr ⟨i,mem_filter.mpr ⟨mem_range.mpr (by omega),?_⟩,congrArg embed ip⟩
    rw [ip]
    exact hit
  obtain ⟨i,hi,j,hj,k,hk,ij,jk⟩ := triple ((heavy.trans (card_le_card sub)).trans card_image_le)
  exact ordered hv all B miss ij jk (mem_range.mp (mem_filter.mp hk).1)
    (mem_filter.mp hi).2 (mem_filter.mp hj).2 (mem_filter.mp hk).2

end EpsNets3D.Transversals.RadonGrid
