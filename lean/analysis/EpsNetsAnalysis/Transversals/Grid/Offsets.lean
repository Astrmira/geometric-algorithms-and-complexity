module

public import EpsNetsAnalysis.Transversals.Grid.Digits

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


variable {B d i s x : ℕ}

theorem starts (B d i x : ℕ) (m : i ≤ d) :
    bits B d (x*2^i) = B^i*bits B (d-i) x := by
  conv_lhs => arg 2; rw [←Nat.add_sub_of_le m]
  rw [append_bits,trail_zero,Nat.mul_div_cancel _ (by positivity),Nat.add_zero]

theorem within (b : 2 ≤ B) (m : i ≤ d) (h : s / 2^i = x) :
    0 ≤ (bits B d s:ℝ) - bits B d (x*2^i) ∧
      (bits B d s:ℝ) - bits B d (x*2^i) < (B:ℝ)^i/(B-1) := by
  have a : bits B d s = bits B d (x*2^i) + bits B i s := by
    rw [starts _ _ _ _ m,←h]
    exact (show bits B d s = _ by simpa only [Nat.add_sub_of_le m] using append_bits B i (d-i) s)
  rw [a,Nat.cast_add,add_sub_cancel_left]
  exact ⟨Nat.cast_nonneg _,bits_tail b _ _⟩

theorem across (b : 2 ≤ B) (m : i ≤ d) (p : s < 2^d) (t : x*2^i < 2^d)
    (h : s / 2^i ≠ x) :
    (B:ℝ)^i*(1-1/(B-1)) < |(bits B d s:ℝ) - bits B d (x*2^i)| := by
  have u : s/2^i < 2^(d-i) := (Nat.div_lt_iff_lt_mul (by positivity)).mpr
    (by rwa [←pow_add,Nat.sub_add_cancel m])
  have v : x < 2^(d-i) := lt_of_mul_lt_mul_right
    (by rwa [←pow_add,Nat.sub_add_cancel m] : x*2^i < 2^(d-i)*2^i) (Nat.zero_le _)
  have w := mt (bits_injective b u v) h
  have e : bits B d s = B^i * bits B (d-i) (s/2^i) + bits B i s := by
    simpa only [Nat.add_sub_of_le m] using append_bits B i (d-i) s
  have r := bits_tail b i s
  have a (X Y : ℕ) (l : X < Y) : (B:ℝ)^i * X + B^i ≤ (B:ℝ)^i*Y := by
    exact_mod_cast (show B^i * X + B^i ≤ B^i * Y by rw [←Nat.mul_succ];exact Nat.mul_le_mul_left _ l)
  rw [e,starts _ _ _ _ m,Nat.cast_add,Nat.cast_mul,Nat.cast_mul,mul_sub,mul_one,
    ←mul_div_assoc,mul_one]
  simp only [Nat.cast_pow]
  rcases Ne.lt_or_gt w with k|k
  · apply lt_of_lt_of_le _ (neg_le_abs _)
    linarith [a _ _ k]
  apply lt_of_lt_of_le _ (le_abs_self _)
  linarith [a _ _ k,Nat.cast_nonneg (α := ℝ) (bits B i s)]

end
end EpsNets3D.Transversals.Grid
