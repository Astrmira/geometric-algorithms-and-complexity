module

public import EpsNetsAnalysis.Transversals.Oct16.Sites
public import EpsNetsAnalysis.Transversals.Oct16.Gain

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

theorem labels_close (h : 1 ≤ b) (p : 1 ≤ k) (i j : Row b k) :
    |dot (label i) (label j)-1| ≤ 1/16 := by
  have g := close_dot (big_enough h p) (short_dim h p) (near_label h p i) pole_size
    (near_label h p j) pole_size
  rwa [pole_dot] at g

theorem columns_close (h : 1 ≤ b) (p : 1 ≤ k) (a c : Data b k) :
    |dot (ask a) (ask c)-alignment (word a) (word c)| ≤ 1/16 := by
  have g := close_dot (big_enough h p) (short_dim h p) (near_ask h p a) (direct_size _)
    (near_ask h p c) (direct_size _)
  rwa [direct_dot] at g

theorem columns_self (h : 1 ≤ b) (p : 1 ≤ k) (a : Data b k) :
    |dot (ask a) (ask a)-(b:ℝ)| ≤ 1/16 := by
  have g := close_dot (big_enough h p) (short_dim h p) (near_ask h p a) (direct_size _)
    (near_ask h p a) (direct_size _)
  rwa [direct_self] at g

theorem between (h : 1 ≤ b) (p : 1 ≤ k) (i : Row b k) (a : Data b k) :
    |dot (ask a) (label i)| ≤ 1/16 := by
  have g := close_dot (big_enough h p) (short_dim h p) (near_ask h p a) (direct_size _)
    (near_label h p i) pole_size
  simpa only [direct,pole,dot_pair,zero_left,zero_right,add_zero,sub_zero] using g

theorem first_neg (h : 1 ≤ b) (p : 1 ≤ k) (i : Row b k) :
    label i (.inl 0) < 0 := by
  have v := near_label h p i (Sum.inl 0)
  have q := big_enough h p
  have g : 1/(big b k)^4 < 1 := by
    rw [div_lt_iff₀ (by positivity)]
    nlinarith [pow_le_pow_left₀ (by norm_num) q 4]
  change |label i (.inl 0)-(-1)| ≤ _ at v
  linarith [(abs_le.mp v).2]

theorem bent_ne (e : Dir) (x : ℝ) : bent e x ≠ 0 := by
  intro h
  have v := square e x x
  rw [h,zero_left] at v
  nlinarith [sq_nonneg (x^2)]

theorem identify (h : 1 ≤ b) (p : 1 ≤ k) :
    Function.Injective (ask (b:=b) (k:=k)) := by
  intro a c e
  have v := tiny_pos (big_enough h p)
  have q (a : Data b k) : 2*(a.1:ℕ)<2^k := (mem_cells.mp (cellOf p a ⟨0,h⟩).property).1
  apply Prod.ext
  · have m : tiny (big b k)*dx a = tiny (big b k)*dx c := congrFun e (.inl 1)
    exact Fin.ext (Nat.eq_of_mul_eq_mul_left (by decide) (digit_unique (q a) (q c)
      (mul_left_cancel₀ v.ne' m)))
  funext i
  have m : bent (word a i) (tiny (big b k)*dy a i) = bent (word c i) (tiny (big b k)*dy c i) :=
    funext fun j => congrFun e (.inr (i,j))
  obtain ⟨u,w⟩ := recover (big_enough h p) (x:=dy a i) (y:=dy c i)
    (digit_abs h _ _) (digit_abs h _ _) m
  exact Prod.ext u (Fin.ext (digit_unique (a.2 i).2.isLt (c.2 i).2.isLt w))

end
end EpsNets3D.Transversals.Oct16
