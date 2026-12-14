module

public import EpsNetsAnalysis.Transversals.Rows.Block

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def tied (m : ℕ) (lo hi : I → ℕ) (i : I) := block m lo i = block m hi i

theorem masses (d : ∀ i ∈ S,0 ≤ w i) (m : ℕ) (lo hi : I → ℕ) :
    (∑ i ∈ S.filter (tied m lo hi),w i) + (∑ i ∈ S.filter (crosses m lo hi),w i) ≤
      ∑ i ∈ S,w i := by
  rw [sum_filter,sum_filter,←sum_add_distrib]
  apply sum_le_sum
  intro i v
  by_cases a : tied m lo hi i
  · have q : ¬crosses m lo hi i := (show block m lo i = block m hi i from a).not_lt
    simp [a,q]
  simp only [a,↓reduceIte,zero_add]
  split <;> first | exact le_rfl | exact d i v

theorem classify (m : ℕ) {i : I} {x : X} (h : rect F y lo hi i x) :
    (tied m lo hi i ∧ localRect m F y lo hi i x) ∨
      (crosses m lo hi i ∧ (inner m F y lo hi i x ∨ first m F y lo i x ∨ last m F y hi i x)) := by
  obtain ⟨r,u,v⟩ := h
  have a : lo i/m ≤ y x/m := Nat.div_le_div_right u
  have b : y x/m ≤ hi i/m := Nat.div_le_div_right v
  rcases a.eq_or_lt with e|e
  · rcases b.eq_or_lt with z|z
    · exact Or.inl ⟨e.trans z,⟨r,e.symm⟩,(same_block e).mp u,(same_block z).mp v⟩
    exact Or.inr ⟨e.trans_lt z,Or.inr (Or.inl ⟨⟨r,e.symm⟩,(same_block e).mp u⟩)⟩
  refine Or.inr ⟨e.trans_le b,?_⟩
  rcases b.eq_or_lt with z|z
  · have p := (same_block z).mp v
    exact Or.inr (Or.inr ⟨⟨r,z⟩,Nat.sub_le_sub_left p _⟩)
  exact Or.inl ⟨r,e,Nat.le_sub_one_of_lt z⟩

set_option maxHeartbeats 700000 in
theorem decompose (d : ∀ i ∈ S,0 ≤ w i) (m : ℕ) (F : I → X → Prop) (y : X → ℕ)
    (lo hi : I → ℕ) (x : X) :
    depth S (rect F y lo hi) w x ≤
    (depth (S.filter (tied m lo hi)) (localRect m F y lo hi) w x +
      depth (S.filter (crosses m lo hi)) (inner m F y lo hi) w x) +
    (depth (S.filter (crosses m lo hi)) (first m F y lo) w x +
      depth (S.filter (crosses m lo hi)) (last m F y hi) w x) := by
  simp only [depth,sum_filter,←sum_add_distrib]
  apply sum_le_sum
  intro i v
  have z := d i v
  by_cases t : rect F y lo hi i x
  · rw [ite_eq_left t]
    rcases classify m t with ⟨a,b⟩|⟨a,b|b|b⟩ <;>
      simp only [a,b,↓reduceIte] <;> split_ifs <;> linarith only [z]
  rw [ite_eq_right t]
  repeat' first | apply add_nonneg | apply ite_nonneg | exact z | exact le_rfl


end
end EpsNets3D.Transversals.Rows
