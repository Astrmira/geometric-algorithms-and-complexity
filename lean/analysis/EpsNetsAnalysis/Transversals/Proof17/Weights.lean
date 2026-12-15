module

public import EpsNetsAnalysis.Transversals.Proof17.Threshold

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

def pay2 (v : A → Space 3) (a : Score) (k : ℕ) (p : A) :=
  (flag ((topAt v p a).card+1=k) + flag ((upper v a p).card-2+1=k))/2

def pay3 (v : A → Space 3) (a : Score) (k : ℕ) (p : A) :=
  flag ((topAt v p a).card+1=k) + flag ((topAt v p a).card+2=k)

omit [DecidableEq A] in
theorem equal_bill {D : Finset A} (qD : q ∈ D) (n : a ≠ 0) (h : AtRank v a k p)
    (f : A → ℝ) (compat : ∀ j, a (v j) = a (v p) → f j = f p)
    (pos : D ⊆ level v a q → f q ≠ 0 → AtRank v a k q) :
    off (wall v q D) a * f q = flag (D ⊆ level v a p) * f p := by
  by_cases u : a (v q) = a (v p)
  · rw [off,compat q u,wall_sub,level_eq u]
    simp [n]
  have d : ¬D ⊆ level v a p := fun e => u (in_level.mp (e qD))
  rw [show flag (D ⊆ level v a p) = 0 from ite_eq_right d,zero_mul]
  by_cases e : f q = 0
  · rw [e,mul_zero]
  have z : a ∉ wall v q D := fun t => u ((pos (wall_sub.mp t) e).unique h)
  simp [off,flag,z]

theorem twin_cost (D : Parts A 2) (n : a ≠ 0) (h : AtRank v a k p) :
    twin v k D a = flag (D.val ⊆ level v a p) * pay2 v a k p := by
  let q := (listing D 0).val
  have u : q ∈ D.val := (listing D 0).property
  have e : twin v k D a = off (wall v q D.val) a * pay2 v a k q := by
    by_cases t : a ∈ wall v q D.val
    · have r := wall_sub.mp t
      have l : D.val ⊆ upper v a q := fun i m => in_upper.mpr (in_level.mp (r m)).symm.le
      have e : (D.valᶜ.filter fun j => 0 < gapAt v q j a) = topAt v q a := by
        ext i
        rw [mem_filter,mem_compl,shift_eq,sub_pos,in_top]
        exact ⟨And.right,fun z => ⟨fun m => z.ne (in_level.mp (r m)).symm,z⟩⟩
      have f : (D.valᶜ.filter fun j => 0 ≤ gapAt v q j a) = upper v a q \ D.val := by
        ext i;rw [Finset.mem_sdiff,mem_filter,mem_compl,shift_eq,sub_nonneg,in_upper];exact and_comm
      change off (wall v q D.val) a * half (gapAt v q) D.valᶜ _ a = _
      unfold half pay2
      rw [e,f,card_sdiff_of_subset l,size_part]
    change off (wall v q D.val) a * _ = _
    simp [off,t,flag]
  rw [e]
  refine equal_bill u n h _ (fun j z => ?_) ?_
  · unfold pay2;rw [top_eq z,upper_eq z]
  intro t z
  have sz := card_le_card t
  rw [size_part] at sz
  unfold AtRank
  have r := upper_card v a q
  by_contra b
  have i : (topAt v q a).card+1 ≠ k := by omega
  have j : (upper v a q).card-2+1 ≠ k := by omega
  exact z (by simp [pay2,flag,i,j])

omit [DecidableEq A] in
theorem three_cost (D : Parts A 3) (n : a ≠ 0) (h : AtRank v a k p) :
    three v k D a = flag (D.val ⊆ level v a p) * pay3 v a k p := by
  let q := triple D 0
  have u : q ∈ D.val := (listing D 0).property
  refine equal_bill u n h (pay3 v a k) (fun j z => ?_) ?_
  · unfold pay3;rw [top_eq z]
  intro t z
  have sz := card_le_card t
  rw [size_part] at sz
  unfold AtRank
  have r := upper_card v a q
  by_contra b
  have i : (topAt v q a).card+1 ≠ k := by omega
  have j : (topAt v q a).card+2 ≠ k := by omega
  exact z (by simp [pay3,flag,i,j])

omit [DecidableEq A] in
theorem bill (g : General v univ) (n : a ≠ 0) (h : AtRank v a k p) :
    flag ((upper v a p).card = k) +
      ((level v a p).card.choose 2 : ℝ) * pay2 v a k p -
      (1/2:ℝ) * (((level v a p).card.choose 3 : ℝ) * pay3 v a k p) = 1 := by
  have l : (level v a p).card ≤ 3 := flat_size g n _
  have e := upper_card v a p
  obtain ⟨c,d⟩ := h
  have r : 1 ≤ (level v a p).card := by omega
  unfold pay2 pay3 flag
  interval_cases z : (level v a p).card <;> norm_num [Nat.choose]
  all_goals try omega
  all_goals split_ifs <;> norm_num <;> omega

end
end EpsNets3D.Transversals.Records.Fan
