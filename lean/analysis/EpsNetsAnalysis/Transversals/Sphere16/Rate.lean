module

public import EpsNetsAnalysis.Transversals.Sphere16.Volume
public import EpsNetsAnalysis.Transversals.Result16.Corollaries

@[expose] public section

namespace EpsNets3D.Transversals.Sphere16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Polar16
open MeasureTheory Metric
open scoped ENNReal
variable {d : ℕ} {A : Finset (Space d)} {x y u : Space d}

open Navigation16 Filter
variable {δ r : ℝ}

def rate (d : ℕ) := log (kappa d)/(2*d)

theorem rate_eq (p : 0 < d) : rate d = leading d (kappa d)/(d:ℝ)^2 := by
  unfold rate leading
  field_simp

theorem rate_upper (p : 0 < d) : rate d ≤ 1 := by
  have u := (exponential_cap p).trans (mul_le_mul_of_nonneg_left
    (log_le_sub_one_of_pos (by norm_num : (0:ℝ)<3)) (Nat.cast_nonneg _))
  rw [rate,div_le_iff₀ (by positivity)]
  linarith

theorem rate_lower (p : 0 < d) : log (4/3) / 4 ≤ rate d := by
  rw [rate,le_div_iff₀ (by positivity)]
  linarith only [kissing_lower p]

theorem near (e : 0 < δ) :
    ∀ᶠ d : ℕ in atTop, rate d - δ ≤ normalized d ∧ normalized d ≤ rate d + δ := by
  obtain ⟨T,c,h⟩ := unrestricted e
  filter_upwards [tendsto_natCast_atTop_atTop.eventually (eventually_ge_atTop T)] with d p
  have z : 0 < d := Nat.cast_pos (α:=ℝ) |>.mp (by linarith)
  have u := mul_le_mul_of_nonneg_left (rate_upper z) e.le
  obtain ⟨a,b⟩ := (h p).2.1
  rw [rate_eq z] at u ⊢
  have l := div_le_div_of_nonneg_right a (sq_nonneg (d:ℝ))
  have m := div_le_div_of_nonneg_right b (sq_nonneg (d:ℝ))
  rw [mul_div_assoc] at l m
  unfold Navigation16.normalized Navigation16.worst
  constructor <;> linarith only [l,m,u]

/-- 下界仅使用欧氏球体积和共同首项，不需要任何外部吻数指数估计。 -/
theorem lower : log (4/3)/4 ≤ liminf normalized atTop := by
  have v := isCoboundedUnder_ge_of_eventually_le atTop
    ((relative (by norm_num : (0:ℝ)<1) le_rfl).mono (fun _ h => h.2))
  apply le_of_forall_pos_le_add
  intro ε h
  apply sub_le_iff_le_add.mp
  apply le_liminf_of_le v
  filter_upwards [near h,eventually_ge_atTop (1:ℕ)] with d p q
  linarith only [rate_lower (show 0 < d from q),p.1]

/-- 外部球面码上界仅作为显式前提使用。 -/
theorem upper (h : ∀ ε : ℝ,0 < ε → ∀ᶠ d : ℕ in atTop, log (kappa d) ≤ (r+ε)*d) :
    limsup normalized atTop ≤ r/2 := by
  have v := isCoboundedUnder_le_of_eventually_le atTop
    ((relative (by norm_num : (0:ℝ)<1) le_rfl).mono (fun _ h => h.1))
  apply le_of_forall_pos_le_add
  intro ε e
  apply limsup_le_of_le v
  filter_upwards [near (half_pos e),h ε e,eventually_ge_atTop (1:ℕ)] with d p q z
  have b : 0 < d := z
  have u : rate d ≤ (r+ε)/2 := by
    rw [rate,div_le_iff₀ (by positivity)]
    linarith only [q]
  linarith only [u,p.2]

def kl := let x := 1/√3-1/2; (1+x)*log (1+x)-x*log x

theorem comparison (h : ∀ ε : ℝ,0 < ε → ∀ᶠ d : ℕ in atTop, log (kappa d) ≤ (kl+ε)*d) :
    log (4/3)/4 ≤ liminf normalized atTop ∧ limsup normalized atTop ≤ kl/2 :=
  ⟨lower,upper h⟩

end
end EpsNets3D.Transversals.Sphere16
