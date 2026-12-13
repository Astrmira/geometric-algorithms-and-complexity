module

public import EpsNetsAnalysis.TwoB.Core

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {J : Type} [Fintype J]

structure Partition (L : J → ℝ) (M : ℕ) where
  B : Type
  [fb : Fintype B]
  block : J → B
  width : ∀ b, (∑ i, bit (b = block i)) ≤ M
  num : M * Fintype.card B ≤ Fintype.card J + M
  τ : B → ℝ
  bound : ∀ b, 0 ≤ τ b ∧ τ b ≤ 2
  wins : ∀ b i j, b = block i → b ≠ block j →
    τ b * L j - (L j)^2 < τ b * L i - (L i)^2

attribute [instance] Partition.fb


theorem sum_bit (p : J → Prop) [DecidablePred p] :
    (∑ i, bit (p i)) = (univ.filter p).card := by
  calc
    _ = ∑ i, if p i then (1 : ℕ) else 0 := by
      apply sum_congr rfl
      intro i _
      by_cases e : p i <;> simp [e]
    _ = _ := by simp

theorem cut_exists {L : J → ℝ} {l : ℝ} (hL : Spaced L l) {M : ℕ} (hM : 0 < M) :
    Nonempty (Partition L M) := by
  let S := univ.image L
  have hs : S.card = Fintype.card J := by
    simp [S, card_image_of_injective _ hL.injective]
  let e := (S.orderIsoOfFin hs).symm
  let y : J → ↥S := fun j => ⟨L j, mem_image_of_mem _ (mem_univ j)⟩
  let r (i : J) := (e (y i)).val
  have inj : Function.Injective r := by
    intro i j h
    exact hL.injective (congrArg Subtype.val (e.injective (Fin.ext h)))
  let B := Fin (Fintype.card J / M + 1)
  let b : J → B := fun i =>
    ⟨r i / M, Nat.lt_succ_of_le (Nat.div_le_div_right (e (y i)).isLt.le)⟩
  have mono : ∀ i j, L i ≤ L j → b i ≤ b j := by
    intro i j h
    have h1 : r i ≤ r j := e.monotone (show y i ≤ y j from h)
    exact Nat.div_le_div_right h1
  have narrow (u : B) : (∑ i, bit (u = b i)) ≤ M := by
    rw [sum_bit (fun i => u = b i)]
    apply le_trans (b := (range M).card) _ (by simp)
    apply card_le_card_of_injOn (fun i => r i % M)
    · exact fun i _ => mem_range.mpr (Nat.mod_lt _ hM)
    · intro i hi j hj hm
      have he : r i / M = r j / M := congrArg Fin.val
        ((mem_filter.mp hi).2.symm.trans (mem_filter.mp hj).2)
      dsimp only at hm
      apply inj
      calc
        r i = M * (r i / M) + r i % M := (Nat.div_add_mod _ _).symm
        _ = M * (r j / M) + r j % M := by rw [he, hm]
        _ = r j := Nat.div_add_mod _ _
  have sep (u : B) : ∃ τ : ℝ, (0 ≤ τ ∧ τ ≤ 2) ∧
      ∀ i j, u = b i → u ≠ b j → τ * L j - (L j)^2 < τ * L i - (L i)^2 := by
    let W := univ.filter fun i => u = b i
    by_cases h : W.Nonempty
    · obtain ⟨a,ha,lo⟩ := W.exists_min_image L h
      obtain ⟨c,hc,hi⟩ := W.exists_max_image L h
      have ea := (mem_filter.mp ha).2
      have ec := (mem_filter.mp hc).2
      refine ⟨L a + L c, ⟨by linarith [hL.pos,hL.lo a,hL.lo c],
        by linarith [hL.hi a,hL.hi c]⟩, ?_⟩
      intro i j h1 h2
      have hin : i ∈ W := mem_filter.mpr ⟨mem_univ _,h1⟩
      have pin := mul_nonneg (sub_nonneg.mpr (lo i hin)) (sub_nonneg.mpr (hi i hin))
      have pout : 0 < (L j - L a) * (L j - L c) := by
        by_cases hl : L j < L a
        · exact mul_pos_of_neg_of_neg (sub_neg.mpr hl) (sub_neg.mpr (hl.trans_le (lo c hc)))
        have hu : L c < L j := by
          by_contra! hu
          exact h2 (le_antisymm (ea.trans_le (mono _ _ (le_of_not_gt hl)))
            ((mono _ _ hu).trans_eq ec.symm))
        exact mul_pos (sub_pos.mpr ((lo c hc).trans_lt hu)) (sub_pos.mpr hu)
      linarith only [pin,pout]
    · exact ⟨0, by norm_num, fun i _ hi => (h ⟨i,mem_filter.mpr ⟨mem_univ _,hi⟩⟩).elim⟩
  choose τ bound wins using sep
  refine ⟨⟨B, b, narrow, ?_, τ, bound, wins⟩⟩
  simp only [B, Fintype.card_fin, Nat.mul_add, Nat.mul_one]
  exact Nat.add_le_add_right (Nat.mul_div_le _ _) _

theorem Partition.gap {L : J → ℝ} {M : ℕ} (P : Partition L M) :
    ∃ ω : ℝ, 0 < ω ∧ ∀ b i j, b = P.block i → b ≠ P.block j →
      P.τ b * L j - (L j)^2 + ω ≤ P.τ b * L i - (L i)^2 := by
  let f := fun t : P.B × J × J =>
    if t.1 = P.block t.2.1 ∧ t.1 ≠ P.block t.2.2 then
      (P.τ t.1 * L t.2.1 - (L t.2.1)^2) - (P.τ t.1 * L t.2.2 - (L t.2.2)^2)
    else 1
  obtain ⟨ω,hw,h⟩ := small_bound f (by
    intro p
    dsimp only [f]
    split
    · next e => exact sub_pos.mpr (P.wins _ _ _ e.1 e.2)
    · norm_num)
  refine ⟨ω,hw,fun b i j hi hj => ?_⟩
  have e := h (b,i,j)
  dsimp only [f] at e
  rw [ite_eq_left ⟨hi,hj⟩] at e
  linarith

end
end EpsNets3D.TwoB
