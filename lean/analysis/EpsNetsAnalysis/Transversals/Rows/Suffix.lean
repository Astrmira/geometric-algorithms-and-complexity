module

public import EpsNetsAnalysis.Transversals.Rows.Middle

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


variable [Fintype X]

theorem Intervals.single (h : Intervals F f) (z : 0 < s) (d : ∀ i ∈ S,0 ≤ w i)
    (q : ∀ x,(S.filter fun i => suffix F lo y i x).card ≤ 3*2^p) :
    (price S (suffix F lo y) w s:ℝ) ≤ ∑ i ∈ S,fee (p+3) (w i) s := by
  let B := middle S w (p+3) s
  let A := rich S w s
  have sub : B ⊆ S := filter_subset _ _
  obtain ⟨V,v,c⟩ := h.sweep lo y (by positivity : 0 < s/2) (fun i u => d i (sub u))
  have g : Covers S (suffix F lo y) w s (A ∪ V) := by
    refine ⟨union_subset (filter_subset _ _) (v.1.trans sub),fun x r => ?_⟩
    by_cases e : ∃ i ∈ A, suffix F lo y i x
    · obtain ⟨i,a,m⟩ := e
      exact ⟨i,mem_union_left _ a,m⟩
    obtain ⟨i,a,m⟩ := v.2 x (middle_depth z r (q x) e)
    exact ⟨i,mem_union_right _ a,m⟩
  rw [fees]
  apply (Nat.cast_le.mpr (g.le.trans (card_union_le ..))).trans
  rw [Nat.cast_add]
  apply add_le_add_right
  rw [le_div_iff₀ z]
  change _ ≤ 4*∑ i ∈ B,w i
  linarith

theorem Intervals.suffix_sum (h : Intervals F f) (d : ∀ i ∈ S,0 ≤ w i)
    (l : ∀ i ∈ S,lo i < 2^p) (y : X → ℕ) :
    Bound S (suffix F lo y) w ((75+24*(p:ℝ))*(∑ i ∈ S,w i)) := by
  obtain ⟨M,v,c⟩ := h.compress S lo
  let w' := moved S F lo w
  have z : ∀ i ∈ M, 0 ≤ w' i := fun i _ => moved_pos d F lo i
  have q (s : ℝ) (p0 : 0 < s) :
      (price S (suffix F lo y) w s:ℝ) ≤ ∑ i ∈ M,fee (p+3) (w' i) s := by
    obtain ⟨V,m,t⟩ := attain p0 M (suffix F lo y) w'
    have g : Covers S (suffix F lo y) w s V :=
      ⟨m.1.trans v.1,fun x a => m.2 x (a.trans (v.transfer d y x))⟩
    exact (Nat.cast_le.mpr (g.le.trans_eq t)).trans (h.single p0 z (overlap v c l y))
  intro a a0 n
  unfold bill
  have u (r : ℕ) (w : r ∈ Icc 1 n) := q (a*r)
    (by have m : 0 < r := (mem_Icc.mp w).1; positivity)
  apply (mul_le_mul_of_nonneg_left (sum_le_sum u) a0.le).trans
  rw [sum_comm,mul_sum]
  apply (sum_le_sum (s:=M) (fun i m => fee_bill (p+3) n a0 (z i m))).trans
  rw [←mul_sum]
  apply (mul_le_mul_of_nonneg_left (moved_sum d c) (by positivity :
    0 ≤ 1+8*(((p+3:ℕ):ℝ)))).trans_eq
  push_cast
  ring


end
end EpsNets3D.Transversals.Rows
