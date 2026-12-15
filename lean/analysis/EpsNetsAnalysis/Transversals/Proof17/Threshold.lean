module

public import EpsNetsAnalysis.Transversals.Proof17.Rays

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

def level (v : A → Space 3) (a : Score) (p : A) := Flat v a (a (v p))
def upper (v : A → Space 3) (a : Score) (p : A) :=
  univ.filter fun j => a (v p) ≤ a (v j)

def AtRank (v : A → Space 3) (a : Score) (k : ℕ) (p : A) : Prop :=
  (topAt v p a).card < k ∧ k ≤ (upper v a p).card

omit [DecidableEq A] in
theorem in_level : i ∈ level v a p ↔ a (v i) = a (v p) := by simp [level,Flat]

omit [DecidableEq A] in
theorem in_upper : i ∈ upper v a p ↔ a (v p) ≤ a (v i) := by simp [upper]

omit [DecidableEq A] in
theorem in_top : i ∈ topAt v p a ↔ a (v p) < a (v i) := by simp [topAt]

omit [DecidableEq A] in
theorem level_eq (e : a (v p) = a (v q)) : level v a p = level v a q := by
  simp only [level,e]

omit [DecidableEq A] in
theorem top_eq (e : a (v p) = a (v q)) : topAt v p a = topAt v q a := by
  simp only [topAt,e]

omit [DecidableEq A] in
theorem upper_eq (e : a (v p) = a (v q)) : upper v a p = upper v a q := by
  simp only [upper,e]

omit [DecidableEq A] in
theorem upper_card (v : A → Space 3) (a : Score) (p : A) :
    (upper v a p).card = (topAt v p a).card + (level v a p).card := by
  have h : upper v a p = topAt v p a ∪ level v a p := by
    ext i;rw [mem_union,in_upper,in_top,in_level]; exact le_iff_lt_or_eq.trans (or_congr_right eq_comm)
  rw [h,card_union_of_disjoint]
  exact disjoint_left.mpr fun _ m l => (in_top.mp m).ne (in_level.mp l).symm

omit [DecidableEq A] in
theorem rank_pos (a : Score) (v : A → Space 3) (s : 1 ≤ k) (t : k < Fintype.card A) :
    ∃ p, AtRank v a k p := by
  let V := univ.filter fun i => (topAt v i a).card < k
  have n : (univ : Finset A).Nonempty := card_pos.mp (by rw [card_univ];omega)
  obtain ⟨x,_,f⟩ := exists_max_image univ (fun i => a (v i)) n
  have u : topAt v x a = ∅ := eq_empty_iff_forall_notMem.mpr
    (fun i h => (in_top.mp h).not_ge (f i (mem_univ _)))
  have y : x ∈ V := mem_filter.mpr ⟨mem_univ _,by rw [u,card_empty];omega⟩
  obtain ⟨p,m,r⟩ := exists_min_image V (fun i => a (v i)) ⟨x,y⟩
  refine ⟨p,(mem_filter.mp m).2,?_⟩
  by_contra! d
  obtain ⟨i,_,b⟩ := exists_mem_notMem_of_card_lt_card
    (d.trans (t.trans_eq (card_univ (α:=A)).symm))
  let U := (upper v a p)ᶜ
  obtain ⟨j,h,g⟩ := exists_max_image U (fun i => a (v i)) ⟨i,mem_compl.mpr b⟩
  have q : topAt v j a ⊆ upper v a p := by
    intro l e
    by_contra z
    exact (in_top.mp e).not_ge (g l (mem_compl.mpr z))
  exact mem_compl.mp h (in_upper.mpr (r j (mem_filter.mpr ⟨mem_univ _,(card_le_card q).trans_lt d⟩)))

omit [DecidableEq A] in
theorem AtRank.unique (h : AtRank v a k p) (e : AtRank v a k q) : a (v p) = a (v q) := by
  rcases lt_trichotomy (a (v p)) (a (v q)) with t|t|t
  · have r : upper v a q ⊆ topAt v p a := fun _ w => in_top.mpr (t.trans_le (in_upper.mp w))
    exact (h.1.not_ge (e.2.trans (card_le_card r))).elim
  · exact t
  have r : upper v a p ⊆ topAt v q a := fun _ w => in_top.mpr (t.trans_le (in_upper.mp w))
  exact (e.1.not_ge (h.2.trans (card_le_card r))).elim

theorem strict_iff (h : AtRank v a k p) (e : S.card = k) :
    a ∈ strict v S ↔ upper v a p = S := by
  constructor
  · intro c
    obtain ⟨i,m,n⟩ := exists_mem_notMem_of_card_lt_card (h.1.trans_eq e.symm)
    apply eq_of_subset_of_card_le _ (e.le.trans h.2)
    intro j u
    by_contra z
    exact n (in_top.mpr ((in_upper.mp u).trans_lt (sub_pos.mp (c j z i m))))
  rintro rfl i t j l
  exact sub_pos.mpr ((lt_of_not_ge (mt in_upper.mpr t)).trans_le (in_upper.mp l))

theorem singles (h : AtRank v a k p) :
    ∑ S : Parts A k, test (strict v S.val) a = flag ((upper v a p).card = k) := by
  let W := (univ : Finset A).powersetCard k
  let f := fun S : Finset A => test (strict v S) a
  change ∑ S : W, f S.val = _
  rw [sum_coe_sort]
  calc
    _ = ∑ S ∈ W, if upper v a p = S then (1:ℝ) else 0 := by
      refine sum_congr rfl fun S m => ?_
      simp only [f,test,flag,strict_iff h (mem_powersetCard.mp m).2]
    _ = _ := by rw [sum_ite_eq];simp [flag,W]

omit [DecidableEq A] in
theorem parts_in (S : Finset A) (k : ℕ) :
    ∑ T : Parts A k, flag (T.val ⊆ S) = (S.card.choose k : ℝ) := by
  let P := (univ : Finset A).powersetCard k
  rw [show (∑ T : Parts A k, flag (T.val ⊆ S)) =
    ∑ T ∈ P, flag (T ⊆ S) from sum_coe_sort P (fun T => flag (T ⊆ S)),flag_sum,← card_powersetCard k S]
  congr 2
  ext i
  simp [P,mem_powersetCard,and_comm]

omit [DecidableEq A] in
theorem wall_sub : a ∈ wall v p S ↔ S ⊆ level v a p := by
  simp only [wall_iff,subset_iff,in_level,shift_eq,sub_eq_zero]

end
end EpsNets3D.Transversals.Records.Fan
