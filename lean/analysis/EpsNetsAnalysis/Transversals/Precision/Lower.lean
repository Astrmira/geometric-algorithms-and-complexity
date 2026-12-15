module

public import EpsNetsAnalysis.Transversals.Precision.Caps
public import EpsNetsAnalysis.Transversals.Precision.Depth
public import EpsNetsAnalysis.Transversals.Precision.Oval
public import EpsNetsAnalysis.Transversals.Precision.Ball

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


variable {R : ρ → α → Prop} {D : ℕ → α → Prop} {Q : ℕ → ρ → Prop}

theorem lower_bit (G : ∀ d,Table R D Q d (length d))
    (p : 0 < N) (h : logarithmic N b) (a : 1 ≤ t) :
    HardAt (Fit R (Q b)) (D b) N t (scale N b t/1024) := by
  let s := min t N
  have v : 1 ≤ b := by unfold logarithmic at h;omega
  have u : 1 ≤ s := le_min a (by exact_mod_cast p)
  have l : 0 < t := zero_lt_one.trans_le a
  have n : N ≤ 2^(Nat.log 2 N+1) := (Nat.lt_pow_succ_log_self (by decide) N).le
  by_cases g : 2 ≤ s
  · obtain ⟨d,e,w,j,m⟩ := depth g v
    obtain ⟨q,f,z,r,y⟩ := groups e w (show s ≤ N from min_le_right ..)
    obtain ⟨P,c,o,i⟩ := encode_cost (G d) n (z.trans n) f e (bits_room h j) t
    refine ⟨P,c,o,fun S v' => ?_⟩
    have x := full_cost (N:=N) e l (y.trans (min_le_left _ _))
    have w := cap_cost (M:=q*(labels d).card) p (Nat.cast_nonneg (α:=ℝ) S.card)
      (by linarith only [i S v',x])
    rw [cap_scale a p v]
    linarith only [scale_cost (N:=N) e (zero_le_one.trans u) m r,w]
  obtain ⟨P,c,o,i⟩ := encode_cost (G 1) n ((show 1 ≤ N from p).trans n) (by decide)
    le_rfl (bits_room h (d:=1) (by norm_num)) t
  refine ⟨P,c,o,fun S z => ?_⟩
  have x := i S z
  have sm : 1 ≤ S.card := by
    by_contra! e
    rw [show S.card = 0 by omega] at x
    norm_num at x
    have r := mul_le_of_le_one_left (Nat.cast_nonneg (α:=ℝ) N)
      (div_le_one_of_le₀ a l.le)
    rw [one_div] at r
    exact x.not_ge r
  have z' := log_le_sub_one_of_pos (show 0 < min s b from lt_min (by linarith) (by positivity))
  have b' : 1+log (min s b) ≤ 2 := by linarith only [z',min_le_left s (b:ℝ),lt_of_not_ge g]
  have w : scale N b s ≤ 4 := (min_le_right ..).trans
    ((mul_le_mul_of_nonneg_left b' (zero_le_one.trans u)).trans (by linarith only [lt_of_not_ge g]))
  rw [cap_scale a p v]
  linarith only [w,show 1 ≤ (S.card:ℝ) by exact_mod_cast sm]

/-- 数据坐标与测试参数同时限定位数，半轴本身和球的平方半径直接计费。 -/
theorem lower_both (p : 0 < N) (h : logarithmic N b) (a : 1 ≤ t) :
    HardAt (Fit Oval.test (ovalBits b)) (ShortPair b) N t (scale N b t/1024) ∧
    HardAt (Fit ContinuousBall3.contains (ballBits b)) (onParabola b) N t (scale N b t/1024) :=
  ⟨lower_bit ovalTable p h a,lower_bit ballTable p h a⟩

end
end EpsNets3D.Transversals.Precision
