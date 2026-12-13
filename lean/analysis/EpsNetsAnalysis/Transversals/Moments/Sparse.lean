module

public import EpsNetsAnalysis.Transversals.Moments.Extension

@[expose] public section

namespace EpsNets3D.Transversals.Moment
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I J : Type} [Fintype I] {R : I → J → Prop}
  {w : I → ℝ} {Y : I → I → ℝ} {a b p q x y : ℝ} {m k : ℕ}

variable {K : Type} [Fintype K] {T : K → J → Prop} {e : I → K}

theorem embed_sa (g : Function.Injective e) (f : SA (fun i => T (e i)) w Y) :
    SA T (fill e w) (embed e Y) := by
  have u := fill_feasible g f.toFeasible
  have v (i j : K) : embed e Y i j = embed e Y j i := by
    by_cases a : i ∈ Set.range e
    · obtain ⟨i,rfl⟩ := a
      rw [at_row g]
      by_cases b : j ∈ Set.range e
      · obtain ⟨j,rfl⟩ := b
        rw [at_val g,at_row g,at_val g,f.symm]
      rw [at_other _ b,zero_row _ b]
    rw [zero_row _ a]
    by_cases b : j ∈ Set.range e
    · obtain ⟨j,rfl⟩ := b
      rw [at_row g,at_other _ a]
    rw [zero_row _ b]
  refine ⟨u,?_,v,?_,?_,?_,?_,?_⟩
  · intro i
    by_cases a : i ∈ Set.range e
    · obtain ⟨i,rfl⟩ := a
      rw [at_row g,at_val g,at_val g,f.diag]
    rw [zero_row _ a,at_other _ a]
  · intro i j
    unfold embed fill
    split
    · dsimp only;split;exact f.pos _ _;exact le_rfl
    exact le_rfl
  · intro i j
    by_cases a : i ∈ Set.range e
    · obtain ⟨i,rfl⟩ := a
      rw [at_row g,at_val g]
      unfold fill;split;exact f.cap _ _;exact f.lo _
    rw [zero_row _ a,at_other _ a]
  · intro i j
    by_cases a : i ∈ Set.range e
    · obtain ⟨i,rfl⟩ := a
      rw [at_row g,at_val g]
      by_cases b : j ∈ Set.range e
      · obtain ⟨j,rfl⟩ := b
        rw [at_val g,at_val g]
        exact f.lower _ _
      rw [at_other _ b,at_other _ b]
      exact add_le_add_left (f.hi _) _
    rw [at_other _ a,zero_row _ a,zero_add,add_zero]
    exact u.hi _
  · intro i j
    by_cases a : i ∈ Set.range e
    · obtain ⟨i,rfl⟩ := a
      rw [at_val g,show embed e Y (e i) = fill e (Y i) from funext (at_row g _ i),fill_load g]
      exact f.inc i j
    simp [load,at_other _ a,zero_row _ a]
  intro i j
  by_cases a : i ∈ Set.range e
  · obtain ⟨i,rfl⟩ := a
    have h : (fun l => fill e w l - embed e Y (e i) l) = fill e (fun l => w l-Y i l) := by
      funext l
      rw [at_row g]
      unfold fill
      split <;> simp
    rw [h,at_val g,fill_load g]
    exact f.exc i j
  simpa only [at_other _ a,zero_row _ a,sub_zero] using u.hit j

theorem embed_psd (g : Function.Injective e) (h : PSD w Y) :
    PSD (fill e w) (embed e Y) := by
  intro z
  have a : lin (fill e w) z = lin w (z ∘ e) := by
    symm
    exact Fintype.sum_of_injective e g _ _ (fun i m => by simp [at_other _ m])
      (fun i => by simp [at_val g])
  rw [a]
  refine (h (z ∘ e)).trans_eq ?_
  apply Fintype.sum_of_injective e g
  · intro i h
    simp [zero_row _ h]
  intro i
  change z (e i) * _ = _
  congr 1
  apply Fintype.sum_of_injective e g
  · intro j k
    simp [at_row g,at_other _ k]
  intro j
  simp [at_row g,at_val g]

end
end EpsNets3D.Transversals.Moment
