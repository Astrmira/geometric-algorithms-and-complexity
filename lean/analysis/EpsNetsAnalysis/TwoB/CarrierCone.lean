module

public import EpsNetsAnalysis.TwoB.CarrierEllipse

@[expose] public section

namespace EpsNets3D.TwoB.Carrier
noncomputable section
open scoped Classical
open Finset


open Upper
open scoped ContDiff

variable {x y : ℝ → ℝ} {a b l h : ℝ}

def allowed (l h : ℝ) (E : Ell) := l*E.b ≤ E.a ∧ E.a ≤ h*E.b

def cone (l h : ℝ) (w : Wt) :=
  0 ≤ w 0 ∧ 0 ≤ w 1 ∧ l^2*w 0 ≤ w 1 ∧ w 1 ≤ h^2*w 0

def sectionK (l h : ℝ) := Metric.sphere (0 : Wt) 1 ∩ {w | cone l h w}

theorem compact_section (l h : ℝ) : IsCompact (sectionK l h) := by
  apply (isCompact_sphere _ _).inter_right
  change IsClosed ({w : Wt | 0 ≤ w 0} ∩ ({w : Wt | 0 ≤ w 1} ∩
    ({w : Wt | l^2*w 0 ≤ w 1} ∩ {w : Wt | w 1 ≤ h^2*w 0})))
  refine IsClosed.inter ?_ (IsClosed.inter ?_ (IsClosed.inter ?_ ?_)) <;>
    exact isClosed_le (by fun_prop) (by fun_prop)

theorem cone.mul {w : Wt} (a : cone l h w) {r : ℝ} (p : 0 < r) : cone l h (r • w) := by
  obtain ⟨x,y,b,c⟩ := a
  simp only [cone,Pi.smul_apply,smul_eq_mul]
  exact ⟨mul_nonneg p.le x,mul_nonneg p.le y,
    by linarith only [mul_le_mul_of_nonneg_left b p.le],
    by linarith only [mul_le_mul_of_nonneg_left c p.le]⟩

theorem weights_cone (pl : 0 < l) (E : Ell) (j : allowed l h E) : cone l h (weights E) := by
  have pa := E.a_pos
  have pb := E.b_pos
  obtain ⟨s,d⟩ := j
  simp [cone,weights]
  have f := pow_le_pow_left₀ (mul_pos pl pb).le s 2
  have g := pow_le_pow_left₀ pa.le d 2
  simp only [mul_pow] at f g
  refine ⟨sq_nonneg _,sq_nonneg _,?_,?_⟩
  · field_simp
    linarith only [f]
  · field_simp
    linarith only [g]

theorem weights_nonzero (E : Ell) : weights E ≠ 0 := by
  intro m
  have t := congrFun m 0
  have := E.a_pos
  simp [weights,this.ne'] at t

theorem linear_of_jet (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y) (p : 0 < l)
    (d : ∀ w ∈ sectionK l h, ∀ t ∈ Set.Icc a b,
      ∃ k, iteratedDeriv k (form (basis x y) w) t ≠ 0) :
    linear x y (Set.Icc a b) (allowed l h) := by
  have q := jets_of_smooth (basis_smooth m n) (Set.Icc a b)
  obtain ⟨D,z⟩ := compact_bound (compact_section l h) isCompact_Icc
    (by infer_instance) (q.continuous _) d
  refine cuts_linear (D := D) (by infer_instance) m.continuous.continuousOn
    n.continuous.continuousOn ?_ ?_
  · intro E v _
    have k := weights_nonzero E
    have e : ‖weights E‖⁻¹ • weights E ∈ sectionK l h :=
      ⟨normalized _ k,(weights_cone p E v).mul (inv_pos.mpr (norm_pos_iff.mpr k))⟩
    refine few_of_scaled (z _ e) (fun s _ z0 => ?_)
    rw [form_mul,weights_level,z0,mul_zero]
  intro E v t pt
  obtain ⟨c,s⟩ := v
  simp only [allowed,dilate]
  exact ⟨by linarith only [mul_le_mul_of_nonneg_left c pt.le],
    by linarith only [mul_le_mul_of_nonneg_left s pt.le]⟩

def flatAt (f : ℝ → ℝ) (t : ℝ) := ∀ k : ℕ, iteratedDeriv k f t = 0

theorem cone_obstruction (m : ContDiff ℝ ∞ x) (n : ContDiff ℝ ∞ y) (p : 0 < l)
    (z : ¬linear x y (Set.Icc a b) (allowed l h)) :
    ∃ w ∈ sectionK l h, ∃ t ∈ Set.Icc a b, flatAt (form (basis x y) w) t := by
  by_contra! e
  refine z (linear_of_jet m n p (fun w u t v => ?_))
  simpa only [flatAt,not_forall] using e w u t v

end
end EpsNets3D.TwoB.Carrier
