module

public import EpsNetsAnalysis.Transversals.Ladder.Mesh
public import EpsNetsAnalysis.Transversals.ShortWindows.Late

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}


def height (b : ℕ) (x : ℝ) := ⌊128*b*x⌋

def width (b i : ℕ) := (b:ℤ)*2^i

def Wide (t : ℝ) (i : ℕ) (x : ℝ) :=
  7/8*2^i ≤ x-t ∧ x-t ≤ 17/8*2^i

theorem wide (u : ShortWindows.time t x i) : Wide t i x := by
  constructor <;> linarith only [u.1,u.2,show (0:ℝ) ≤ 2^i by positivity,
    pow_succ (2:ℝ) i]

theorem across (u : ShortWindows.time t x i)
    (v : label τ ((i:ℤ)-3) x=label τ ((i:ℤ)-3) y) : Wide t i y := by
  have q : step ((i:ℤ)-3) = (2:ℝ)^i/8 := by
    rw [step,zpow_sub₀ (by norm_num),zpow_natCast]
    norm_num
  have l := distance v
  rw [q,abs_lt] at l
  constructor <;> linarith only [u.1,u.2,pow_succ (2:ℝ) i,l]

theorem below (u : Wide t i x) : t < x := by
  linarith only [u.1,show (0:ℝ) < 2^i by positivity]

theorem base (b : ℕ) : Monotone (height b) := fun _ _ e =>
  Int.floor_mono (mul_le_mul_of_nonneg_left e (by positivity))

theorem large (b : ℕ) (i : ℕ) : (b:ℤ) ≤ width b i := by
  unfold width
  simpa using (le_mul_of_one_le_right (Int.natCast_nonneg b)
    (one_le_pow₀ (by norm_num : (1:ℤ) ≤ 2) (n:=i)))

theorem bounds (e : 0 < b) (v : Wide t i x) :
    100*width b i ≤ height b x-height b t ∧ height b x-height b t ≤ 300*width b i := by
  have w : (1:ℝ) ≤ b*(2:ℝ)^i := by
    exact one_le_mul_of_one_le_of_one_le (by exact_mod_cast e) (one_le_pow₀ (by norm_num))
  have a := mul_le_mul_of_nonneg_left v.1 (Nat.cast_nonneg b)
  have c := mul_le_mul_of_nonneg_left v.2 (Nat.cast_nonneg b)
  have p (z : ℝ) : (height b z:ℝ) ≤ 128*b*z := Int.floor_le _
  have q (z : ℝ) : 128*b*z < (height b z:ℝ)+1 := Int.lt_floor_add_one _
  unfold width
  constructor
  · exact_mod_cast (show (100:ℝ)*(b*2^i) ≤ (height b x:ℝ)-height b t by
      linarith only [w,a,p t,q x])
  exact_mod_cast (show (height b x:ℝ)-height b t ≤ (300:ℝ)*(b*2^i) by
    linarith only [w,c,p x,q t])

end
end EpsNets3D.Transversals.Shell
