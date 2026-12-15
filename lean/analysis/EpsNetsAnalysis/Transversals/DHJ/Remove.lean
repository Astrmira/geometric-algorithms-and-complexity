module

public import EpsNetsAnalysis.Transversals.DHJ.Carve

@[expose] public section

namespace EpsNets3D.Transversals.DHJ
noncomputable section
open scoped Classical
open Finset

variable {A B I J K L M P T X Y : Type}

open Prob
variable {δ ε θ u v : ℝ}


variable {F : Pool (Option A)} {a : A} {γ : ℝ}
  {S : (I → Option A) → Prop} {f : (I → Option A) → ℝ}


variable [Fintype A] [Fintype X] [Fintype I] {D : (X ⊕ Y → Option A) → Prop}
  {E : Chart A I X} {g : (X ⊕ Y → Option A) → ℝ}

omit [Fintype X] in
theorem restrict_score (q : Closed F) (p : F (X ⊕ Y) g)
    (e : Ceiling F I (γ/2)) (E : Chart A I X) (y : Y → Option A) :
    av (fun x => g (join (E.lift x) y)) ≤ γ/2 := by
  have t := e _ (q p ((Chart.left y).comp (E.rename some)))
  have r : ((Chart.left y).comp (E.rename some)).read =
      fun x => join (E.lift x) y := by
    funext x
    rw [Chart.read_comp,Chart.rename_read,Chart.read,Chart.left_run]
    rfl
  rw [r] at t
  exact t

theorem score_bound (u : 0 < γ) (q : Closed F) (p : F (X ⊕ Y) g)
    (e : Ceiling F I (γ/2)) (E : Chart A I X) (y : Y → Option A) :
    γ/2/size (X → Option A) * flag (region E D y) ≤
      av (fun x => gate (carve E D x) (picked g γ x) y-
        gate D (fun z => g z-γ) (join x y)) := by
  by_cases h : region E D y
  · simp only [improvement,yes h,ite_eq_left h,mul_one]
    rw [av_eq]
    have l := sum_range E.lift (E.injective some) (fun x => γ-g (join x y))
    refine le_trans (b:=(∑ x : I → Option A,(γ-g (join (E.lift x) y)))/size (X → Option A))
      ?_ (le_of_eq (congrArg (fun v : ℝ => v/size (X → Option A)) ?_))
    swap
    · rw [←l]
      exact sum_congr rfl fun x _ => by split_ifs <;> rfl
    apply div_le_div_of_nonneg_right _ (size_pos _).le
    have t := restrict_score q p e E y
    rw [av_eq,div_le_iff₀ (size_pos _)] at t
    rw [sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul]
    have n : 1 ≤ size (I → Option A) := by
      unfold size;exact_mod_cast (Fintype.card_pos (α:=I → Option A))
    unfold size at *
    linarith only [t,mul_le_mul_of_nonneg_right n u.le]
  simp only [improvement,ite_eq_right h,no h,mul_zero,av,Law.avg_const,le_refl]

variable [Fintype Y]
theorem removed (u : 0 < γ) (q : Closed F) (p : F (X ⊕ Y) g)
    (e : Ceiling F I (γ/2)) (h : Merged a D) (E : Chart A I X)
    (v : Ceiling (Cut a γ F) Y δ) :
    av (gate D (fun z => g z-γ)) + γ/2/size (X → Option A) * den (region E D) ≤ δ := by
  let f := gate D (fun z => g z-γ)
  let t (x : X → Option A) := gate (carve E D x) (picked g γ x)
  have w : ∀ x,av (t x) ≤ δ := fun x => v _
    ⟨fun y => g (join x y),_,by
      have r := q p (Chart.right x)
      simpa only [Function.comp_def,Chart.read,Chart.right_run,id] using r,
      h.carve E x,rfl⟩
  have j := av_le (fun y => score_bound (D:=D) u q p e E y)
  change av (fun y => _ * flag _) ≤ av (fun y => av (fun x => t x y - f (join x y))) at j
  rw [swap (fun y x => t x y - f (join x y)),show av (fun y => γ/2/size (X → Option A) * flag (region E D y)) =
    γ/2/size (X → Option A)*den (region E D) from Law.avg_mul _ _ _] at j
  have b : av (fun x => av (fun y => t x y - f (join x y))) ≤ δ-av f := by
    rw [split_av]
    simp only [av,Law.avg_sub]
    exact sub_le_sub (av_upper w) le_rfl
  exact le_sub_iff_add_le'.mp (j.trans b)

end
end EpsNets3D.Transversals.DHJ
