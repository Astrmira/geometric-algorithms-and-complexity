module

public import EpsNetsAnalysis.Transversals.Precision.Mesh

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


def stride (m j : ℕ) : ℝ := j*2^(m+4)
def jitter (m L i : ℕ) : ℝ := i*(1/2^(8*m+16+L))
def move (m L j i : ℕ) := stride m j+jitter m L i

theorem natural_bits (a : n ≤ 2^L) : Bits L (n:ℝ) :=
  ⟨⟨(n:ℤ)*2^L,by push_cast; rfl⟩,by rw [abs_of_nonneg (Nat.cast_nonneg _)];exact_mod_cast a⟩

theorem stride_bits (a : n ≤ 2^L) : Bits (L+(m+4)) (stride m n) :=
  (natural_bits a).mul (Bits.pos _)

theorem move_bits {i j : ℕ} (a : i ≤ 2^L) (b : j ≤ 2^L) :
    Bits (9*m+3*L+21) (move m L j i) :=
  ((stride_bits b).add ((natural_bits a).mul (Bits.neg _))).mono (by omega)

theorem jitter_le (a : n ≤ 2^L) : jitter m L n ≤ mesh m := by
  rw [jitter,mesh,mul_one_div,div_le_div_iff₀ (by positivity) (by positivity),one_mul,pow_add _ (8*m+16) L]
  have h : (n:ℝ) ≤ 2^L := by exact_mod_cast a
  rw [mul_comm]
  exact mul_le_mul_of_nonneg_left h (by positivity)

theorem stride_unit (a : Bits m x) (j : ℕ) : ∃ z : ℤ,(x+stride m j)*2^m=z := by
  obtain ⟨i,h⟩ := a.1
  exact ⟨i+j*2^(m+4)*2^m,by rw [add_mul,h,stride];push_cast;rfl⟩

theorem move_inj {i j l r : ℕ} (p : Bits m x) (q : Bits m y)
    (a : i ≤ 2^L) (b : j ≤ 2^L) (e : x+move m L l i=y+move m L r j) : i=j := by
  have h : jitter m L i = jitter m L j := separated (stride_unit p l) (stride_unit q r)
    (by unfold jitter;positivity) (jitter_le a) (by unfold jitter;positivity) (jitter_le b)
    (by simpa only [move,add_assoc] using e)
  unfold jitter at h
  exact Nat.cast_injective (R:=ℝ) (mul_right_cancel₀ (by positivity) h)

theorem stride_gap {i j : ℕ} (a : i < j) :
    stride m i+16*2^m ≤ stride m j := by
  have h : (i:ℝ)+1 ≤ j := by exact_mod_cast a
  unfold stride
  rw [pow_add]
  linarith only [mul_le_mul_of_nonneg_right h (by positivity : (0:ℝ) ≤ 2^m)]

theorem apart {i j : ℕ} (h : i ≠ j) (p : Bits m x) (q : Bits m y)
    (f : Bits m t) (a : 0 ≤ s) (b : s ≤ mesh m) :
    t ≤ (x+(stride m i+s)-(y+stride m j))^2 := by
  have v := b.trans (tiny_mesh m).le
  have l : (1:ℝ) ≤ 2^m := one_le_pow₀ (by norm_num)
  have r := (le_abs_self t).trans f.2
  have w := abs_le.mp p.2
  have e := abs_le.mp q.2
  refine r.trans ((le_self_pow₀ l (by decide : 2 ≠ 0)).trans ?_)
  rw [sq_le_sq]
  rw [abs_of_nonneg (show (0:ℝ) ≤ 2^m by positivity)]
  rcases lt_or_gt_of_ne h with z|z
  · exact le_trans (by linarith only [stride_gap (m:=m) z,l,v,w,e]) (neg_le_abs _)
  exact le_trans (by linarith only [stride_gap (m:=m) z,l,a,w,e]) (le_abs_self _)

end
end EpsNets3D.Transversals.Precision
