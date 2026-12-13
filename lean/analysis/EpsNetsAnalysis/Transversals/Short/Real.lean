module

public import EpsNetsAnalysis.Transversals.Short.Bounds

@[expose] public section

namespace EpsNets3D.Transversals.Short
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Grid
variable {d i s t x : ℕ} {r : Label} {z : Cell}

open UnitBall (Point sqDist scale dist_scale Integral IntegerPoint box)

def bitsNeeded (d : ℕ) := 13+8*d+2*((12+4*d)*d)
def capacity (d : ℕ) := (2:ℝ)^(64*(d+1)^2 : ℕ)

theorem limit_pow (d : ℕ) : limit d = (2:ℝ)^bitsNeeded d := by
  have e : (E d:ℝ) = (2:ℝ)^(2*d) := by
    rw [E,Nat.cast_pow,Nat.cast_ofNat,pow_mul]
    norm_num
  have b : (B d:ℝ) = (2:ℝ)^(12+4*d) := by
    change ((4096*(E d)^2:ℕ):ℝ) = _
    rw [Nat.cast_mul,Nat.cast_pow,Nat.cast_ofNat,e,←pow_mul,pow_add,show 2*d*2=4*d by ring]
    norm_num
  rw [limit,U,Nat.cast_pow,b,e,bitsNeeded,pow_add (2:ℝ) (13+8*d),pow_add (2:ℝ) 13,show 8*d=2*d*4 by ring,
    show 2*((12+4*d)*d)=(12+4*d)*d*2 by ring,pow_mul _ ((12+4*d)*d) 2,pow_mul _ (12+4*d) d,pow_mul _ (2*d) 4]
  norm_num

theorem limits (d : ℕ) : 1 ≤ limit d ∧ 3*limit d ≤ capacity d ∧
    2*(limit d)^2 ≤ capacity d := by
  rw [limit_pow]
  have a := one_le_pow₀ (by norm_num : (1:ℝ) ≤ 2) (n:=bitsNeeded d)
  have f : 4*((2:ℝ)^bitsNeeded d)^2 ≤ capacity d := by
    rw [capacity,show (4:ℝ)=2^2 by norm_num,←pow_mul,←pow_add]
    exact pow_le_pow_right₀ (by norm_num) (by unfold bitsNeeded; nlinarith)
  exact ⟨a,by nlinarith,by linarith [sq_nonneg ((2:ℝ)^bitsNeeded d)]⟩

theorem signed_test (g : r ∈ labels d) (e : z ∈ cells d) :
    let F := radius2 (query d z) - sqDist (site d r) (query d z)
    let c := ((factor d:ℝ)*θ d r.1)^2 / 16
    (hit d z r → c < F) ∧ (¬hit d z r → F < -c) := by
  dsimp only
  rw [strength]
  have p := pow_pos (mul_pos (factor_pos d) (θ_pos d r.1)) 2
  exact ⟨fun h => by linarith only [mul_lt_mul_of_pos_left ((sign g e).1 h) p],
    fun h => by linarith only [mul_lt_mul_of_pos_left ((sign g e).2 h) p]⟩

def ball (d : ℕ) (z : Cell) : ContinuousBall3 ℝ :=
  ⟨(query d z).1,(query d z).2.1,(query d z).2.2,radius2 (query d z),rad_pos d z⟩

theorem test (g : r ∈ labels d) (e : z ∈ cells d) :
    sqDist (site d r) (query d z) < radius2 (query d z) ↔ hit d z r := by
  obtain ⟨p,q⟩ := signed_test g e
  have y := sq_nonneg ((factor d:ℝ)*θ d r.1)
  exact ⟨fun h => by by_contra t; linarith [q t],fun h => by linarith [p h]⟩

theorem rep (d : ℕ) : Represents (ContinuousBall3.contains (F:=ℝ)) d (site d) := by
  intro z e
  refine ⟨ball d z,fun r g => ?_⟩
  simpa only [ContinuousBall3.contains,ball,sqDist,sq] using test g e

theorem box_mono {p : Point} {s t : ℝ} (h : box s p) (l : s ≤ t) : box t p :=
  ⟨h.1.trans l,h.2.1.trans l,h.2.2.trans l⟩

/-- 第三章的整数球实现。平方半径、球心和样本坐标共用一个二次位数界。 -/
theorem integer_grid (d : ℕ) :
    Represents (ContinuousBall3.contains (F:=ℝ)) d (site d) ∧ Set.InjOn (site d) ↑(labels d) ∧
    (∀ z ∈ cells d, IntegerPoint (query d z) ∧ box (capacity d) (query d z) ∧
      0 < radius2 (query d z) ∧ radius2 (query d z) ≤ capacity d ∧
      ∃ n : ℕ, radius2 (query d z) = n) ∧
    (∀ r ∈ labels d, IntegerPoint (site d r) ∧ box (capacity d) (site d r)) ∧
    ∀ z ∈ cells d, ∀ r ∈ labels d,
      let F := radius2 (query d z) - sqDist (site d r) (query d z)
      let c := ((factor d:ℝ)*θ d r.1)^2 / 16
      (hit d z r → c < F) ∧ (¬hit d z r → F < -c) := by
  obtain ⟨l,p,h⟩ := limits d
  refine ⟨rep d,(rep d).inj,fun z _ => ?_,fun r g => ?_,fun _ e _ g => signed_test g e⟩
  · have t := center_limit d z
    refine ⟨center_integer ..,box_mono t (by linarith),rad_pos ..,le_trans ?_ h,rad_nat ..⟩
    unfold radius2
    linarith only [pow_le_pow_left₀ (abs_nonneg _) t.2.1 2,pow_le_pow_left₀ (abs_nonneg _) t.2.2 2,
      sq_abs (query d z).2.1,sq_abs (query d z).2.2]
  exact ⟨point_integer ..,box_mono (outside_box (one_pos.trans_le l) (center_limit d (corner d r))
    ((test g (corner_mem g)).mpr (corner_hit ..)).le) p⟩

end
end EpsNets3D.Transversals.Short
