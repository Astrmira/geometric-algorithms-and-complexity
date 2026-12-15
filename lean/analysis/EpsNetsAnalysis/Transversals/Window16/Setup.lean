module

public import EpsNetsAnalysis.Transversals.Window16.Blocks
public import EpsNetsAnalysis.Transversals.Polar16.Growth

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}


open Polar16

def cutoff (r : ℕ) := growth/(32*r)

theorem cutoff_pos (p : 0 < r) : 0 < cutoff r :=
  div_pos growth_pos (by positivity)

theorem cutoff_small (p : 2 ≤ r) : cutoff r ≤ growth/6 ∧ cutoff r ≤ 1 := by
  have c : (2:ℝ) ≤ r := by exact_mod_cast p
  have t : growth ≤ 1 := by
    unfold growth
    linarith [log_le_sub_one_of_pos (show 0 < (32/25:ℝ) by norm_num)]
  have g := div_le_div_of_nonneg_left growth_pos.le (by norm_num : (0:ℝ) < 6)
    (by linarith : (6:ℝ) ≤ 32*r)
  exact ⟨g,g.trans (by linarith)⟩

theorem log_sublinear (c : ℝ) (u : 0 < x) :
    ∀ᶠ n : ℕ in atTop,c*log n ≤ x*n := by
  have k : Tendsto (fun t : ℝ => log t/t) atTop (𝓝 0) :=
    isLittleO_log_id_atTop.tendsto_div_nhds_zero
  have h := (k.comp (tendsto_natCast_atTop_atTop (R:=ℝ))).const_mul c
  rw [mul_zero] at h
  filter_upwards [h.eventually (gt_mem_nhds u),eventually_gt_atTop 0] with n b t
  exact (div_le_iff₀ (show 0 < (n:ℝ) by positivity)).mp (by rw [mul_div_assoc];exact b.le)

structure Setup (ξ : ℝ) (r : ℕ) : Prop where
  pos : 0 < ξ
  tiny : ξ ≤ 1/100
  two : 2 ≤ r
  wide : 1 ≤ ξ*r
  loss : log (1+8*(r:ℝ)) ≤ ξ*(growth/12)*r

theorem setup (u : 0 < ξ) (v : ξ ≤ 1/100) : ∃ r,Setup ξ r := by
  have a := (tendsto_natCast_atTop_atTop (R:=ℝ)).const_mul_atTop u
  obtain ⟨r,t,p,b⟩ := ((eventually_ge_atTop (3:ℕ)).and ((a.eventually (eventually_ge_atTop 1)).and
    (log_sublinear 4 (mul_pos u (div_pos growth_pos (by norm_num : (0:ℝ)<12)))))).exists
  refine ⟨r,u,v,by omega,p,?_⟩
  have e : (3:ℝ) ≤ r := by exact_mod_cast t
  have f : (1:ℝ)+8*r ≤ (r:ℝ)^4 := by
    have d := pow_le_pow_right₀ (by linarith : (1:ℝ) ≤ r) (by decide : 3 ≤ 4)
    have y := pow_le_pow_left₀ (by norm_num) e 2
    nlinarith only [d,mul_le_mul_of_nonneg_right y (Nat.cast_nonneg (α:=ℝ) r),e]
  have z := log_le_log (by positivity) f
  rw [log_pow] at z
  norm_num at z
  exact z.trans b

structure ReadyDim (ξ : ℝ) (r D : ℕ) : Prop extends Setup ξ r where
  tall : 64*r^3 ≤ D
  poly : (2000*r+10:ℝ)*log D ≤ ξ*(cutoff r*D)

theorem Setup.ready (a : Setup ξ r) : ∀ᶠ D : ℕ in atTop,ReadyDim ξ r D := by
  filter_upwards [eventually_ge_atTop (64*r^3),
    log_sublinear (2000*r+10) (mul_pos a.pos (cutoff_pos (by linarith [a.two] : 0 < r)))]
    with D c b
  exact ⟨a,c,by rwa [←mul_assoc]⟩

end
end EpsNets3D.Transversals.Window16
