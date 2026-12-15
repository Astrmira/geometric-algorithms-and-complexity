module

public import EpsNetsAnalysis.Transversals.Remaining.DrawScale

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {H : Finset (Finset I)}
  {a : ℝ} {d : ℕ} {A : I → Test d}

omit [Fintype I] in
theorem traces_in_pool {m : ℕ} (D : 0 < d) (size : d < m)
    (shape : ∀ T ∈ H, Strict A T) (z : Pair I m) :
    ((H.image (panel (pool z))).card:ℝ) ≤ (128*(m:ℝ))^d := by
  let J := Bool × Fin m
  have c : Fintype.card J = 2*m := by simp [J]
  have n : d < Fintype.card J := by rw [c]; omega
  apply le_trans (shallow (A:=A ∘ pool z) n D n.le le_rfl (by
    intro S l
    obtain ⟨U,v,rfl⟩ := mem_image.mp l
    exact ⟨panel_strict _ (shape U v),card_le_univ _⟩))
  rw [mul_assoc,← pow_add,Nat.add_sub_of_le (Nat.div_le_self d 2),← mul_pow]
  apply pow_le_pow_left₀ (by positivity)
  rw [c,Nat.cast_mul,Nat.cast_ofNat,← mul_div_assoc,div_le_iff₀ (by positivity)]
  have h : 1 ≤ (d:ℝ) := by exact_mod_cast D
  linarith only [mul_le_mul_of_nonneg_left h (Nat.cast_nonneg (α:=ℝ) m)]

theorem local_failure (D : 0 < d) (ha : 1 ≤ a) (Q : Law I)
    (ne : H.Nonempty) (shape : ∀ T ∈ H, Strict A T)
    (massive : ∀ T ∈ H, 1/a ≤ mass Q T) :
    risk H Q ∅ (trials d a) ≤ 1/(4*a^2) := by
  let m := trials d a
  have ap : 0 < a := by linarith
  have pos : 0 < (m:ℝ) := Nat.cast_pos.mpr (D.trans (trials_big d ha))
  let s := (1/2:ℝ)/8
  have lift (x : Word I m) :
      ∃ T ∈ H, missed H (∅ ∪ draws x) → panel x T = ∅ := by
    by_cases m : missed H (∅ ∪ draws x)
    · obtain ⟨T,v,w⟩ := m
      refine ⟨T,v,fun _ => eq_empty_iff_forall_notMem.mpr ?_⟩
      intro j h
      exact w _ (mem_union_right _ (mem_image_of_mem _ (mem_univ j))) (panel_in.mp h)
    · exact ⟨_,ne.choose_spec,fun p => (m p).elim⟩
  choose f good fail using lift
  let cost := fun z : Pair I m => value s (f z.1) z
  have lower : risk H Q ∅ m * exp ((m:ℝ)/(64*a)) ≤ (both Q m).avg cost := by
    rw [both_avg,risk,← Law.avg_right]
    apply Law.avg_le
    intro x
    unfold penalty
    split
    · rename_i miss
      rw [one_mul]
      rw [show (m:ℝ)/(64*a) = (1/2:ℝ)^2*m/(16*a) by ring]
      refine mean_fails Q x (f x) (δ:=1/2) rfl (by norm_num) (by norm_num)
        ap (massive _ (good x)) ?_
      rw [fail x miss,card_empty,Nat.cast_zero]
      apply div_pos (mul_pos (by norm_num) pos) ap
    · rw [zero_mul]
      apply (Law.avg_const (iid m Q) 0).ge.trans
      apply Law.avg_le
      exact fun _ => (exp_pos _).le
  have upper : (both Q m).avg cost ≤ (128*(m:ℝ))^d := by
    rw [symmetrize]
    apply Law.avg_mono
    intro z
    exact (expected_pool (s:=s) (by norm_num [s]) (by norm_num [s]) H f good z).trans
      (traces_in_pool D (trials_big d ha) shape z)
  rw [le_div_iff₀ (by positivity)]
  apply le_of_mul_le_mul_right _ (exp_pos ((m:ℝ)/(64*a)))
  rw [one_mul,mul_right_comm]
  exact (mul_le_mul_of_nonneg_right (lower.trans upper) (by positivity)).trans (reserve d ha)

end
end EpsNets3D.Transversals.GridEntropy
