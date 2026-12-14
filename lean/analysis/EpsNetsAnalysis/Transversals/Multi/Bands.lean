module

public import EpsNetsAnalysis.Transversals.Multi.Family

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}


def level (η : ℝ) (n : ℕ) := ⌊log n/log (1/η)⌋₊

theorem log_price (h : 0 < η) (v : η < 1) : 0 < log (1/η) :=
  log_pos (one_lt_div h |>.mpr v)

theorem level_le (h : 0 < η) (v : η < 1) (m : 0 < n) (r : n ≤ N) :
    level η n ≤ level η N :=
  Nat.floor_mono (div_le_div_of_nonneg_right
    (log_le_log (by positivity) (Nat.cast_le.mpr r)) (log_price h v).le)

theorem same_level (h : 0 < η) (v : η < 1) (m : 0 < n) (r : 0 < k)
    (e : level η n=level η k) : η*(n:ℝ) ≤ k := by
  have p := log_price h v
  have a : log n/log (1/η) < (level η k:ℝ)+1 := by
    rw [←e]
    exact Nat.lt_floor_add_one _
  have b : (level η k:ℝ) ≤ log k/log (1/η) :=
    Nat.floor_le (div_nonneg (log_nonneg (by exact_mod_cast r)) p.le)
  rw [div_lt_iff₀ p,log_div one_ne_zero h.ne',log_one] at a
  rw [le_div_iff₀ p,log_div one_ne_zero h.ne',log_one] at b
  rw [←log_le_log_iff (by positivity) (by positivity),log_mul h.ne' (by positivity)]
  linarith

theorem Family.select (h : Family N I f) (a : 0 < η) (v : η < 1) (k : ℕ) :
    ∃ x,∀ r ∈ I,level η (peak f r)=k → η*(peak f r:ℝ) ≤ f x r := by
  let J := I.filter fun r => 0 < peak f r ∧ level η (peak f r)=k
  have m : ∃ x,∀ r ∈ J, η*(peak f r:ℝ) ≤ f x r := by
    rcases J.eq_empty_or_nonempty with e|q
    · exact ⟨Classical.arbitrary _,by simp [e]⟩
    let s := J.max' q
    have t : s ∈ J := J.max'_mem q
    obtain ⟨s0,b,l⟩ := mem_filter.mp t
    obtain ⟨x,p⟩ := h.hit s0
    refine ⟨x,fun r u => ?_⟩
    obtain ⟨z,c,g⟩ := mem_filter.mp u
    apply (same_level a v c b (g.trans l.symm)).trans
    have y := h.dec x r z s s0 (J.le_max' r u)
    rw [p] at y
    exact_mod_cast y
  obtain ⟨x,p⟩ := m
  refine ⟨x,fun r z l => ?_⟩
  rcases (peak f r).eq_zero_or_pos with e|t
  · simp [e]
  exact p r (mem_filter.mpr ⟨z,t,l⟩)

theorem Family.samples (h : Family N I f) (a : 0 < η) (v : η < 1) :
    ∃ A : Finset Ω, Succeeds f η A I ∧ A.card ≤ 1+level η N := by
  choose F w using h.select a v
  let B := range (1+level η N)
  refine ⟨B.image F,fun r u => ?_,card_image_le.trans_eq (card_range _)⟩
  have m : level η (peak f r) ∈ B := by
    rw [mem_range,add_comm]
    rcases (peak f r).eq_zero_or_pos with e|t
    · simp [e,level]
    exact Nat.lt_succ_of_le (level_le a v t (h.peak_le u))
  exact ⟨_,mem_image_of_mem F m,w _ r u rfl⟩


end
end EpsNets3D.Transversals.Multi
