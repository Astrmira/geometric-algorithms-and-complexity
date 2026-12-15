module

public import EpsNetsAnalysis.Transversals.Strip.Integer
public import Mathlib.Tactic.NormNum

@[expose] public section

namespace EpsNets3D.Transversals.Strip
noncomputable section
open scoped Classical
open Finset

def Q (u : ℝ) (i : Fin 9) (j : Fin 6) : ℝ := (raw i j : ℝ) - u

theorem strip_formula (u : ℝ) (i : Fin 9) (j : Fin 6) :
    Q u i j = ((Y j : ℝ)-(slope i : ℝ)*X j-offset i)^2-u := by
  unfold Q raw
  push_cast
  rfl

def A (u : ℝ) (j : Fin 6) (i : Fin 9) : ℝ :=
  (1-u)*(M₀ j i : ℝ)+u*(M₁ j i : ℝ)

theorem inverse (u : ℝ) (j k : Fin 6) :
    ∑ i, A u j i * Q u i k = if j=k then 8 else 0 := by
  obtain ⟨f,g,h⟩ := inverse_check j k
  have a : (∑ i, (M₀ j i : ℝ) * raw i k) = if j=k then 8 else 0 := by exact_mod_cast f
  have b : (∑ i, (M₁ j i : ℝ) * ((raw i k : ℝ)-1)) = if j=k then 8 else 0 := by
    exact_mod_cast g
  have c : ∑ i, (M₀ j i : ℝ) = ∑ i, (M₁ j i : ℝ) := by exact_mod_cast h
  calc
    _ = ∑ i, ((1-u)*((M₀ j i : ℝ)*raw i k) +
        u*((M₁ j i : ℝ)*((raw i k : ℝ)-1)) +
        u*(1-u)*((M₁ j i : ℝ)-(M₀ j i : ℝ))) := by
          apply sum_congr rfl
          intro i _
          unfold A Q
          ring
    _ = _ := by
      rw [sum_add_distrib,sum_add_distrib,← mul_sum,← mul_sum,← mul_sum,
        sum_sub_distrib,a,b,c]
      ring

def times (M : Fin 9 → Fin 6 → ℝ) (w : Fin 6 → ℝ) (i : Fin 9) : ℝ :=
  ∑ j, M i j * w j

theorem recover (u : ℝ) (w : Fin 6 → ℝ) (j : Fin 6) :
    ∑ i, A u j i * times (Q u) w i = 8*w j := by
  simp only [times,mul_sum,← mul_assoc]
  rw [sum_comm]
  simp only [← sum_mul,inverse,ite_mul,zero_mul]
  simp

def signed (M : Fin 6 → Fin 9 → ℤ) (s : Fin 6 → Bool) (i : Fin 9) : ℝ :=
  ∑ j, (signI (s j) : ℝ) * M j i

theorem transfer_check (M : Fin 6 → Fin 9 → ℤ) (s : Fin 6 → Bool)
    (h : total M s ≤ 32) : ∑ i, |signed M s i| ≤ 32 := by
  unfold signed
  unfold total at h
  exact_mod_cast h

def blend (u : ℝ) (s : Fin 6 → Bool) (i : Fin 9) : ℝ :=
  ∑ j, (signI (s j) : ℝ) * A u j i

theorem bounded {u : ℝ} (a : 0 ≤ u) (b : u ≤ 1) (s : Fin 6 → Bool) :
    ∑ i, |blend u s i| ≤ 32 := by
  have v := sub_nonneg.mpr b
  obtain ⟨p,q⟩ := cube s
  have z := transfer_check M₀ s p
  have w := transfer_check M₁ s q
  calc
    _ ≤ ∑ i, ((1-u)*|signed M₀ s i|+u*|signed M₁ s i|) := by
      apply sum_le_sum
      intro i _
      have e : blend u s i = (1-u)*signed M₀ s i+u*signed M₁ s i := by
        unfold blend signed A
        rw [mul_sum,mul_sum,← sum_add_distrib]
        apply sum_congr rfl
        intro j _
        ring
      rw [e]
      apply (abs_add_le ..).trans
      rw [abs_mul,abs_mul,abs_of_nonneg v,abs_of_nonneg a]
    _ ≤ 32 := by
      rw [sum_add_distrib,← mul_sum,← mul_sum]
      linarith [mul_le_mul_of_nonneg_left z v,mul_le_mul_of_nonneg_left w a]

end
end EpsNets3D.Transversals.Strip
