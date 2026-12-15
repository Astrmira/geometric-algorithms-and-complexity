module

public import EpsNetsAnalysis.Transversals.Proof19.PrimeGaps

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

def stretch (δ : ℝ) := ⌊100/δ⌋₊+1

theorem stretch_bounds {δ : ℝ} (u : 0 < δ) (v : δ ≤ 1/2) :
    100 < (stretch δ:ℝ)*δ ∧ (100+stretch δ:ℝ)*δ ≤ 151 := by
  have l := (div_lt_iff₀ u).mp (Nat.lt_floor_add_one (100/δ))
  have g := (le_div_iff₀ u).mp (Nat.floor_le (show 0 ≤ 100/δ by positivity))
  unfold stretch;push_cast
  constructor <;> linarith

theorem size_power (p : 0 < k) (m : ℕ) :
    total k (2^(m*k)) ≤ 2^((100+m)*k) := by
  rw [add_mul,pow_add]
  exact total_upper p (by positivity)

theorem degree_bound {δ : ℝ} (u : 0 < δ) (v : δ ≤ 1/2)
    (a : N ≤ 2^((100+stretch δ)*k)) :
    (N:ℝ)^(1-δ) ≤ ((2^(stretch δ*k):ℕ):ℝ) := by
  have z : (N:ℝ) ≤ (2:ℝ)^((100+stretch δ)*k) := by exact_mod_cast a
  refine (Real.rpow_le_rpow (by positivity) z (by linarith)).trans ?_
  rw [← Real.rpow_natCast_mul (by norm_num),Nat.cast_pow,Nat.cast_ofNat,← Real.rpow_natCast]
  apply Real.rpow_le_rpow_of_exponent_le (by norm_num)
  push_cast
  have b := (stretch_bounds u v).1
  have y := Nat.cast_nonneg (α:=ℝ) k
  nlinarith [mul_le_mul_of_nonneg_right b.le y]

theorem log_bound {δ : ℝ} (u : 0 < δ) (v : δ ≤ 1/2) (p : 2 ≤ q)
    (a : N ≤ 2^((100+stretch δ)*(q+1))) :
    δ*bits N / 1000 ≤ 5*(q:ℝ)/12 := by
  have r := Nat.log_mono_right (b:=2) a
  rw [Nat.log_pow (by decide)] at r
  have e : (bits N:ℝ) ≤ (100+stretch δ : ℝ)*((q:ℝ)+1)+1 := by
    exact_mod_cast Nat.add_le_add_right r 1
  have y := (stretch_bounds u v).2
  have t : (2:ℝ) ≤ q := by exact_mod_cast p
  linarith [mul_le_mul_of_nonneg_left e u.le,
    mul_le_mul_of_nonneg_right y (by positivity : 0 ≤ (q:ℝ)+1)]

end
end EpsNets3D.Transversals.Hard.Rate
