module

public import EpsNetsAnalysis.Transversals.Navigation.Dense

@[expose] public section

namespace EpsNets3D.Transversals.Round
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d m : ℕ} {B N x y : ℝ} {u v : Space d}

def integer (N : ℝ) (u : Space d) (i : Fin d) := ⌊N*u i⌋
def rounded (N : ℝ) (u : Space d) : Space d :=
  WithLp.toLp 2 fun i => (integer N u i : ℝ)
def snap (N : ℝ) (u : Space d) := N⁻¹ • rounded N u

def margin (u v : Space d) := 2*inner ℝ u v-‖u‖^2

theorem coord_le (u : Space d) (i : Fin d) : |u i| ≤ ‖u‖ := by
  simpa [Real.norm_eq_abs] using PiLp.norm_apply_le u i

theorem error_at (u : Space d) (i : Fin d) (h : 0 < N) :
    |snap N u i-u i| ≤ N⁻¹ := by
  have l := Int.floor_le (N*u i)
  have g := Int.lt_floor_add_one (N*u i)
  change |N⁻¹ * (⌊N*u i⌋:ℝ) - u i| ≤ _
  apply abs_le.mpr
  constructor <;> field_simp <;> linarith

theorem integer_size (b : ‖u‖ ≤ B) (h : 0 ≤ N) (i : Fin d) :
    |(integer N u i:ℝ)| ≤ N*B+1 := by
  obtain ⟨l,g⟩ := abs_le.mp ((coord_le u i).trans b)
  unfold integer
  exact abs_le.mpr ⟨by linarith [mul_le_mul_of_nonneg_left l h,Int.lt_floor_add_one (N*u i)],
    by linarith [mul_le_mul_of_nonneg_left g h,Int.floor_le (N*u i)]⟩

theorem snap_bound (b : ‖u‖ ≤ B) (h : 1 ≤ N) (i : Fin d) :
    |snap N u i| ≤ B+1 := by
  have g := error_at u i (show 0 < N by linarith)
  have k := (coord_le u i).trans b
  calc
    _ = |snap N u i-u i+u i| := by rw [sub_add_cancel]
    _ ≤ |snap N u i-u i|+|u i| := abs_add_le ..
    _ ≤ _ := by linarith [inv_le_one_of_one_le₀ h]

theorem term_error (b : ‖u‖ ≤ B) (c : ‖v‖ ≤ B) (h : 1 ≤ N) (i : Fin d) :
    |snap N u i * snap N v i - u i*v i| ≤ N⁻¹*(2*B+1) := by
  have t : 0 < N := by linarith
  rw [show snap N u i*snap N v i-u i*v i =
    (snap N u i-u i)*snap N v i+u i*(snap N v i-v i) by ring]
  apply (abs_add_le ..).trans
  rw [abs_mul,abs_mul]
  have p := mul_le_mul (error_at u i t) (snap_bound c h i) (abs_nonneg _) (by positivity)
  have q := mul_le_mul (error_at v i t) ((coord_le u i).trans b) (abs_nonneg _) (by positivity)
  linarith

theorem inner_error (b : ‖u‖ ≤ B) (c : ‖v‖ ≤ B) (h : 1 ≤ N) :
    |inner ℝ (snap N u) (snap N v)-inner ℝ u v| ≤ d*(N⁻¹*(2*B+1)) := by
  rw [inner_sum,inner_sum,←sum_sub_distrib]
  apply (abs_sum_le_sum_abs ..).trans
  exact (sum_le_sum fun i _ => term_error b c h i).trans_eq
    (by rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul])

theorem margin_error (b : ‖u‖ ≤ B) (c : ‖v‖ ≤ B) (h : 1 ≤ N) :
    |margin (snap N u) (snap N v)-margin u v| ≤ 3*d*(N⁻¹*(2*B+1)) := by
  obtain ⟨l,r⟩ := abs_le.mp (inner_error b c h)
  obtain ⟨a,k⟩ := abs_le.mp (inner_error b b h)
  rw [real_inner_self_eq_norm_sq,real_inner_self_eq_norm_sq] at a k
  unfold margin
  rw [abs_le]
  constructor <;> linarith

end
end EpsNets3D.Transversals.Round
