module

public import EpsNetsAnalysis.Transversals.Cluster.Lift

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}

variable {P : Particle m → Site} {V : Disk m → Circle}

structure BaseWidths (s : ℝ) : Prop where
  pos : 0 < s
  large : ∀ r,(2*s*(form r).A)^2 < ‖raw s (form r)‖^2
  opp : ∀ r t,side r ≠ side t → inner ℝ (raw s (form r)) (raw s (form t)) < 0

theorem widths : ∃ s,BaseWidths s := by
  have a : ∀ᶠ s : ℝ in 𝓝 0,∀ r,(2*s*(form r).A)^2 < ‖raw s (form r)‖^2 := by
    apply eventually_all.mpr
    intro r
    simp_rw [←real_inner_self_eq_norm_sq,raw_eq]
    apply ContinuousAt.eventually_lt (by fun_prop) (by fun_prop)
    simpa using mul_self_pos.mpr (nonzero r)
  have b : ∀ᶠ s : ℝ in 𝓝 0,∀ r t,side r ≠ side t →
      inner ℝ (raw s (form r)) (raw s (form t)) < 0 := by
    apply eventually_all.mpr
    intro r
    apply eventually_all.mpr
    intro t
    by_cases l : side r=side t
    · simp [l]
    have h (r : Row) : if side r then 0 < (form r).B else (form r).B < 0 := by
      by_cases g : 0 < (data r).b
      · simp [side,g,form]
      have z := lt_of_le_of_ne (le_of_not_gt g) (circles r).2
      simp [side,g,form,z]
    have u : (form r).B*(form t).B < 0 := by
      have d := h r
      have f := h t
      cases x : side r <;> cases y : side t <;> simp [x,y] at l d f
      · exact mul_neg_of_neg_of_pos d f
      exact mul_neg_of_pos_of_neg d f
    simp only [ne_eq,l,not_false_eq_true,forall_const,raw_eq]
    apply ContinuousAt.eventually_lt (by fun_prop) continuousAt_const
    simpa using u
  obtain ⟨q,t,e,g⟩ := Hyp.positive_rational (a.and b)
  exact ⟨q,t,e,g⟩

structure Good (s δ : ℝ) : Prop where
  width : 0 < s
  pos : 0 < δ
  den : ∀ r,0 < (form r).A - δ*(form r).E
  group : ∀ i j,0 < diff (pole (primal s δ (seed i))) (pole (primal s δ (seed j)))
  back : ∀ r i,diff (image s δ (form r)) (pole (primal s δ (seed i))) < 0
  opp : ∀ r t,side r ≠ side t → diff (image s δ (form r)) (image s δ (form t)) < 0

theorem constants : ∃ s δ, Good s δ := by
  obtain ⟨s,u⟩ := widths
  have l (r) := image_cont u.pos (positive r)
  have a : ∀ᶠ δ : ℝ in 𝓝 0,∀ i j,0 < diff (pole (primal s δ (seed i))) (pole (primal s δ (seed j))) := by
    refine eventually_all.mpr fun i => eventually_all.mpr fun j =>
      continuousAt_const.eventually_lt (diff_cont (pole_cont _ _) (pole_cont _ _)) ?_
    rw [primal_zero,primal_zero]
    exact self_limit
  have b : ∀ᶠ δ : ℝ in 𝓝 0,∀ r,0 < (form r).A-δ*(form r).E := by
    apply eventually_all.mpr
    intro r
    apply continuousAt_const.eventually_lt (by fun_prop)
    simpa using positive r
  have c : ∀ᶠ δ : ℝ in 𝓝 0, ∀ r i, diff (image s δ (form r)) (pole (primal s δ (seed i))) < 0 := by
    refine eventually_all.mpr fun r => eventually_all.mpr fun i =>
      (diff_cont (l r) (pole_cont _ _)).eventually_lt continuousAt_const ?_
    rw [primal_zero]
    exact back u.pos (positive _) (u.large r)
  have d : ∀ᶠ δ : ℝ in 𝓝 0,∀ r t,side r ≠ side t →
      diff (image s δ (form r)) (image s δ (form t)) < 0 := by
    apply eventually_all.mpr
    intro r
    apply eventually_all.mpr
    intro t
    by_cases k : side r=side t
    · simp [k]
    have z := opposite u.pos (positive _) (positive _) (u.opp r t k)
    exact ((diff_cont (l r) (l t)).eventually_lt continuousAt_const z).mono fun _ j _ => j
  obtain ⟨r,y,g,t,v,w⟩ := Hyp.positive_rational (a.and (b.and (c.and d)))
  exact ⟨s,r,u.pos,y,t,g,v,w⟩

end
end EpsNets3D.Transversals.Cluster
