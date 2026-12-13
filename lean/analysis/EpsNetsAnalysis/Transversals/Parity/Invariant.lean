module

public import EpsNetsAnalysis.Transversals.Parity.Large
public import Mathlib.Analysis.Real.Sqrt
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.NormNum

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}
variable {K : Finset I} {b u : E → Bit} {x : I → Bit} {z : E → ℝ}
variable {k r T : ℕ} {cuts : Bool}

variable [Fintype I] [Fintype E]

/-- 所有分裂系数均为任意整数，两个分支的凸包逐轮求交。 -/
theorem rank_invariant (q : Setup H s R T cuts) (kr : k+r = R)
    (st : State H b s T cuts k r A F x z) :
    (paint (region H A F) x,z) ∈ SC (base H b cuts) r := by
  induction r generalizing k A F x z with
  | zero =>
    rw [Nat.add_zero] at kr
    subst k
    exact st.satisfies q
  | succ r ih =>
    rw [SC]
    intro π γ d
    have next : k + 1 + r = R := by omega
    by_cases small : (active γ z).card < T
    · exact st.small_branch q (by omega) (fun _ _ _ _ t => ih next t) π d small
    exact st.large_branch q (fun _ t => ih next t) π d (le_of_not_gt small)

theorem rank_start (q : Setup H s R T cuts) (b : E → Bit)
    (a : ∀ e, radius s T R ≤ z e ∧ z e ≤ 1 - radius s T R)
    (cuts_on : cuts = true) :
    ((fun _ => (1:ℝ)/2),z) ∈ SC (base H b cuts) R := by
  obtain ⟨F,m⟩ := max_exists H s ∅
  have emp : F = ∅ := card_eq_zero.mp (Nat.eq_zero_of_le_zero (m.small q.expansion))
  subst F
  have h := radius_pos q.pos T R
  have st : State H b s T cuts 0 R ∅ ∅ 0 z := by
    refine ⟨by simp,m,by simp,?_,fun e _ => a e,?_,by simp [cuts_on]⟩
    · intro e
      have := a e
      constructor <;> linarith
    intro _
    have eq : zeros ∅ z = ∅ := by
      apply eq_empty_iff_forall_notMem.mpr
      intro e he
      exact h.not_ge ((a e).1.trans (mem_filter.mp he).2.2.le)
    rw [eq,card_empty,zero_mul]
  have u : paint (region H ∅ ∅) 0 = fun _ => (1:ℝ)/2 := by funext; simp [paint,region,vertices]
  rw [←u]
  exact rank_invariant q (Nat.zero_add _) st

/-- 去掉全局奇依赖割时，线性轮数后仍能保持残差全零。 -/
theorem rank_local (x : Expands H s) (room : 10*R ≤ s) (b : E → Bit) :
    ((fun _ => (1:ℝ)/2),0) ∈ SC (base H b false) R := by
  have u : paint (region H ∅ ∅) 0 = fun _ => (1:ℝ)/2 := by funext; simp [paint,region,vertices]
  rw [←u]
  have zero : Box (0 : E → ℝ) := fun _ => by simp
  by_cases hs : s = 0
  · rw [show R = 0 by omega,SC]
    refine ⟨paint_box (region H ∅ ∅) (0 : I → Bit),zero,fun e => local_free (J := region H ∅ ∅) (x := 0) ?_ zero,by simp⟩
    simp [region,vertices,H.three]
  have q : Setup H s R 1 false :=
    ⟨x,Nat.pos_of_ne_zero hs,by decide,room,by simp,by simp⟩
  obtain ⟨F,m⟩ := max_exists H s ∅
  have emp : F = ∅ := card_eq_zero.mp (Nat.eq_zero_of_le_zero (m.small q.expansion))
  subst F
  apply rank_invariant q (k := 0) (Nat.zero_add _)
  exact ⟨by simp,m,by simp,zero,fun e n => (n (Or.inl rfl)).elim,by simp,fun _ _ => rfl⟩

end
end EpsNets3D.Transversals.Parity
