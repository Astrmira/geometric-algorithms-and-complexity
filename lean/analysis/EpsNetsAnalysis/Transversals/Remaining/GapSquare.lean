module

public import EpsNetsAnalysis.Transversals.Remaining.Addresses

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d : ℕ} {x y c : Point d}

def along (s : Bool) (u : ℝ) := if s then u else -u

theorem longitudinal {d : ℕ} {x y c M : ℝ} {s : Bool}
    (large : 1 ≤ M) (eq : along s (c-x) = M)
    (step : 4*(d:ℝ) ≤ along s (y-x)) (near : |y-x| ≤ M) :
    (y-c)^2-(x-c)^2 ≤ -4*(d:ℝ)*M := by
  have u : along s (y-x) ≤ M := by
    cases s <;> simp [along] <;> linarith [abs_le.mp near]
  have a : (y-c)^2-(x-c)^2 = (along s (y-x))^2-2*along s (y-x)*M := by
    rw [← eq]; cases s <;> simp [along] <;> ring
  rw [a]
  have l : 0 ≤ along s (y-x) := le_trans (by positivity) step
  linarith only [mul_le_mul_of_nonneg_left u l,mul_le_mul_of_nonneg_right step
    (zero_le_one.trans large)]

theorem transverse {x y c M : ℝ}
    (large : 1 ≤ M) (u : |c-x| ≤ M) (e : |y-x| ≤ 1) :
    (y-c)^2-(x-c)^2 ≤ 3*M := by
  have f := (abs_le.mp e)
  have z := (abs_le.mp u)
  have p : (y-x)^2 ≤ 1 := by nlinarith
  have q : (y-x)*(c-x) ≥ -M := by
    rcases le_total 0 (y-x) with h|h
    · linarith only [mul_le_mul_of_nonneg_left z.1 h,
        mul_le_mul_of_nonneg_right f.2 (zero_le_one.trans large)]
    · linarith only [mul_le_mul_of_nonpos_left z.2 h,
        mul_le_mul_of_nonneg_right f.1 (zero_le_one.trans large)]
  linarith only [q,p,large]

-- 用同列较远格的已选代表直接比较平方距离，球面无需作可微近似。
theorem column_drop {k : Fin d} {s : Bool} {M : ℝ}
    (large : 1 ≤ M) (axis : along s (c k-x k) = M)
    (maxi : ∀ i, |c i-x i| ≤ M)
    (step : 4*(d:ℝ) ≤ along s (y k-x k)) (near : |y k-x k| ≤ M)
    (other : ∀ i, i ≠ k → |y i-x i| ≤ 1) :
    sqdist y c < sqdist x c := by
  let f := fun i => (y i-c i)^2-(x i-c i)^2
  have a : f k ≤ -4*(d:ℝ)*M := longitudinal large axis step near
  have v : ∑ i ∈ univ.erase k, f i ≤ (univ.erase k).card*(3*M) := by
    rw [← nsmul_eq_mul,← sum_const]
    exact sum_le_sum fun i u => transverse large (maxi i) (other i (mem_erase.mp u).1)
  have j := card_le_univ (univ.erase k)
  rw [Fintype.card_fin] at j
  have q := v.trans (mul_le_mul_of_nonneg_right (Nat.cast_le.mpr j) (by positivity))
  have p : 0 < (d:ℝ) := by exact_mod_cast (Nat.zero_le k.val).trans_lt k.isLt
  rw [← sub_neg,sqdist,sqdist,← sum_sub_distrib]
  change ∑ i,f i < 0
  rw [← add_sum_erase _ _ (mem_univ k)]
  linarith only [a,q,mul_pos p (zero_lt_one.trans_le large)]

theorem low_radius {L : ℝ} (l : 1 ≤ L) (close : ∀ i, |x i-y i| ≤ 1)
    (u : ∀ i, |c i-x i| ≤ L) :
    sqdist y c ≤ 4*(d:ℝ)*L^2 := by
  have p : sqdist y c ≤ ∑ _i : Fin d, (2*L)^2 := by
    apply sum_le_sum
    intro i _
    have q : |y i-c i| ≤ 2*L := by
      rw [abs_le]; constructor <;> linarith [abs_le.mp (u i),abs_le.mp (close i)]
    rw [← sq_abs]
    exact pow_le_pow_left₀ (abs_nonneg _) q _
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul] at p
  linarith only [p]

end
end EpsNets3D.Transversals.GridEntropy
