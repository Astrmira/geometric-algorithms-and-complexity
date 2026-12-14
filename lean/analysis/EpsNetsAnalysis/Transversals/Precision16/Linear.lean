module

public import EpsNetsAnalysis.Transversals.Precision16.Assemble

@[expose] public section

namespace EpsNets3D.Transversals.Precision16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16 Fusion16 Polar16 Packet Window16 Tower
variable {d D N k h j r C u : ℕ} {w a x y z ξ δ T : ℝ} {R : Rates ξ}

open Filter Topology

/-- 总点数不限时，以固定相对误差保留首项只需每坐标线性位数。
    允许分数预算和维数以任意不同的速度增长。 -/
theorem linear (e : 0 < δ) :
    ∃ (B : ℕ) (T : ℝ), 8 ≤ T ∧ ∀ {d : ℕ} {w : ℝ}, T ≤ d → T ≤ w →
      Core d (cap d) w ((1-δ)*leading d (min (kappa d) w)) (2^(B*d)) := by
  let ξ := min (δ/12) (1/100)
  have x : 0 < ξ := lt_min (by positivity) (by norm_num)
  have y : ξ ≤ 1/100 := min_le_right ..
  obtain ⟨r,g⟩ := setup x y
  obtain ⟨R,m⟩ := short_tables x (by linarith)
  obtain ⟨k₀,t⟩ := eventually_atTop.mp m
  obtain ⟨A,p⟩ := eventually_atTop.mp ((eventually_ge_atTop (1:ℝ)).and (words R g k₀))
  obtain ⟨D₀,z⟩ := eventually_atTop.mp (g.ready.and
    ((tendsto_natCast_atTop_atTop (R:=ℝ)).eventually (eventually_ge_atTop (4*log R.b))))
  obtain ⟨T,c,h⟩ := threshold D₀ (zero_lt_one.trans_le (p A le_rfl).1)
  obtain ⟨C,c₀⟩ := exists_nat_gt (max 300 (8*log R.b))
  have c₁ : 300 ≤ C := by exact_mod_cast (le_max_left ..).trans c₀.le
  have c₂ : 8*log R.b ≤ C := (le_max_right ..).trans c₀.le
  refine ⟨284*C,max T (1/R.μ),c.trans (le_max_left ..),?_⟩
  intro d w u f
  have b := u.trans (Nat.cast_le.mpr (above d))
  have o : 6 ≤ cap d := by
    have n := c.trans ((le_max_left ..).trans b)
    exact_mod_cast (show 6 ≤ (cap d:ℝ) by linarith)
  have i : 0 < w := lt_of_lt_of_le (by norm_num : (0:ℝ)<8)
    (c.trans ((le_max_left ..).trans f))
  obtain ⟨D,a,l,v,q,j,r₀⟩ := h (N:=cap d) ((le_max_left ..).trans u)
    ((le_max_left ..).trans b) ((le_max_left ..).trans f)
  obtain ⟨k,ι,mk⟩ := (p a q).2
  obtain ⟨X,L,x₁,x₂,x₃,x₄,x₅,⟨M⟩⟩ := t k ι
  have run : Run R r D (cap d) k a w := ⟨(z D l).1,j,mk,(z D l).2,(le_max_right ..).trans b,o,i⟩
  have p₀ : 0 < d := Nat.cast_pos (α:=ℝ) |>.mp
    (by linarith [c.trans ((le_max_left ..).trans u)])
  have p₁ : 1 ≤ w := by linarith [c.trans ((le_max_left ..).trans f)]
  have j₀ := build run v c₁ c₂ ((le_max_right ..).trans u) M
  have c₃ : (radix C d:ℝ)^284 = 2^(284*C*d) := by
    rw [radix,Nat.cast_pow,Nat.cast_ofNat,←pow_mul,mul_comm (C*d),mul_assoc]
  rw [c₃] at j₀
  refine j₀.mono le_rfl ?_
  have s : ξ ≤ δ/12 := min_le_left ..
  rw [←at_cap p₀ p₁,r₀]
  exact mul_le_mul_of_nonneg_right (by linarith) (mul_nonneg (by positivity) run.apos.le)

/-- 把整数坐标的实数上界换为绝对值的位数，零坐标和负坐标均允许。 -/
theorem bits {V : Type} {P : V → Space d} (p : 0 < d)
    (q : short P (2^(C*d))) :
    ∀ v i,∃ z : ℤ, P v i=z ∧ z.natAbs < 2^((C+1)*d) := by
  intro v i
  obtain ⟨z,e,h⟩ := q v i
  rw [e] at h
  have t : z.natAbs ≤ 2^(C*d) := by
    apply Nat.cast_le (α:=ℝ) |>.mp
    rw [Nat.cast_pow,Nat.cast_ofNat,←Int.cast_natCast,Int.natCast_natAbs,Int.cast_abs]
    exact h
  exact ⟨z,e,t.trans_lt (pow_lt_pow_right₀ (by decide) (Nat.mul_lt_mul_of_pos_right
    (Nat.lt_succ_self C) p))⟩

end
end EpsNets3D.Transversals.Precision16
