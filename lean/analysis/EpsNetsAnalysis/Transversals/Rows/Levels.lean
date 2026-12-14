module

public import EpsNetsAnalysis.Transversals.Rows.Integral
public import EpsNetsAnalysis.Transversals.Rectangles

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


variable {l u : I → ℝ} {x z : ℝ}

def level (S : Finset I) (l u : I → ℝ) (x : ℝ) :=
  (S.filter fun i => l i ≤ x).card + (S.filter fun i => u i < x).card

theorem level_bound (S : Finset I) (l u : I → ℝ) (x : ℝ) : level S l u x ≤ 2*S.card := by
  rw [two_mul]
  exact Nat.add_le_add (card_filter_le ..) (card_filter_le ..)

theorem lower_sub (q : x ≤ z) : (S.filter fun i => l i ≤ x) ⊆ (S.filter fun i => l i ≤ z) := by
  intro i m
  obtain ⟨v,r⟩ := mem_filter.mp m
  exact mem_filter.mpr ⟨v,r.trans q⟩

theorem upper_sub (q : x ≤ z) : (S.filter fun i => u i < x) ⊆ (S.filter fun i => u i < z) := by
  intro i m
  obtain ⟨v,r⟩ := mem_filter.mp m
  exact mem_filter.mpr ⟨v,r.trans_le q⟩

theorem level_mono (S : Finset I) (l u : I → ℝ) : Monotone (level S l u) :=
  fun _ _ e => Nat.add_le_add (card_le_card (lower_sub e)) (card_le_card (upper_sub e))

theorem level_lower {i} (e : i ∈ S) : level S l u (l i) ≤ level S l u x ↔ l i ≤ x := by
  refine ⟨fun t => le_of_not_gt fun q => t.not_gt ?_,fun p => level_mono _ _ _ p⟩
  unfold level
  apply Nat.add_lt_add_of_lt_of_le _ (card_le_card (upper_sub q.le))
  exact card_lt_card ((ssubset_iff_of_subset (lower_sub q.le)).mpr
    ⟨i,mem_filter.mpr ⟨e,le_rfl⟩,fun v => q.not_ge (mem_filter.mp v).2⟩)

theorem level_upper {i} (e : i ∈ S) : level S l u x ≤ level S l u (u i) ↔ x ≤ u i := by
  refine ⟨fun t => le_of_not_gt fun q => t.not_gt ?_,fun p => level_mono _ _ _ p⟩
  unfold level
  apply Nat.add_lt_add_of_le_of_lt (card_le_card (lower_sub q.le))
  exact card_lt_card ((ssubset_iff_of_subset (upper_sub q.le)).mpr
    ⟨i,mem_filter.mpr ⟨e,q⟩,fun v => (lt_irrefl _) (mem_filter.mp v).2⟩)

theorem charge_eq {x} (e : ∀ i ∈ S,F i x ↔ G i x) : depth S F w x=depth S G w x := by
  exact sum_congr rfl fun i m => if_congr (e i m) rfl rfl

theorem price_eq (e : ∀ i ∈ S, ∀ x,F i x ↔ G i x) :
    price S F w s = price S G w s := by
  have q (V) : Covers S F w s V ↔ Covers S G w s V := by
    have t (x) : depth S F w x=depth S G w x := charge_eq (fun i m => e i m x)
    unfold Covers
    simp only [t]
    refine and_congr_right fun v => ?_
    apply forall_congr'
    intro x
    exact imp_congr_right fun _ => exists_congr fun i => and_congr_right fun m => e i (v m) x
  simp only [price,q]


end
end EpsNets3D.Transversals.Rows
