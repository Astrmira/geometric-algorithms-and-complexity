module

public import EpsNetsAnalysis.Transversals.Service.Rate

@[expose] public section

namespace EpsNets3D.Transversals.Service
noncomputable section
open scoped Classical
open Finset

open Real TimeGrid Shallow
variable {I J : Type} {S A X : Finset I} {d L : ℕ} {M w h t C E : ℝ}
  {P : I → Test d} {R T V : Finset I → Finset I → Prop}

variable {G Z : J → Finset I} {Y : ℕ → Finset J}


theorem fixed [DecidableEq J] (a : 0 < w)
    (h : ∀ i ∈ range L,∀ j ∈ Y i,Good R (G j) (2^i/w)) :
    ∃ Z : J → Finset I,∀ i ∈ range L,∀ j ∈ Y i,2^i/w ≤ (Z j).card ∧ R (G j) (Z j) := by
  have r (j) (s : j ∈ queries Y L) : ∃ A : Finset I,
      (∀ i ∈ range L,j ∈ Y i → 2^i/w ≤ A.card) ∧ R (G j) A := by
    let T := (range L).filter fun i => j ∈ Y i
    obtain ⟨k,u,p⟩ := query.mp s
    have z : T.Nonempty := ⟨k,mem_filter.mpr ⟨u,p⟩⟩
    obtain ⟨l,q⟩ := mem_filter.mp (max'_mem T z)
    obtain ⟨A,y,r⟩ := h _ l j q
    refine ⟨A,fun i x m => ?_,r⟩
    exact (div_le_div_of_nonneg_right
      (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2)
        (le_max' T i (mem_filter.mpr ⟨x,m⟩))) a.le).trans y
  choose! A b c using r
  exact ⟨A,fun i t j q =>
    ⟨b _ (query.mpr ⟨i,t,q⟩) i t q,c _ (query.mpr ⟨i,t,q⟩)⟩⟩

theorem alternative [DecidableEq I] {U W : Finset I}
    (h : t ≤ A.card) (e : A ⊆ U ∪ W)
    (p : U.Nonempty → R S U) (q : W.Nonempty → T S W) (u : 0 < t) :
    Good (either R T) S (t/2) := by
  have w : (A.card:ℝ) ≤ U.card+(W.card:ℝ) := by
    exact_mod_cast (card_le_card e).trans (card_union_le ..)
  rcases le_total (t/2) U.card with a|a
  · exact ⟨U,a,.inl (p (card_pos.mp (Nat.cast_pos.mp (show (0:ℝ)<U.card by linarith))))⟩
  exact ⟨W,by linarith,.inr (q (card_pos.mp (Nat.cast_pos.mp (show (0:ℝ)<W.card by linarith))))⟩

end
end EpsNets3D.Transversals.Service
