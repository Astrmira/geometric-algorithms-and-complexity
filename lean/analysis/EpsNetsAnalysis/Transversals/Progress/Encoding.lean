module

public import EpsNetsAnalysis.Transversals.Progress.Table

@[expose] public section
namespace EpsNets3D.Transversals.PrefixEncoding
open PrefixBall
noncomputable section

def Scaled (M : ℕ) (x : ℝ) := ∃ z : ℤ, (z:ℝ) = M*x
def Fits (H : ℕ) (x : ℝ) := ∃ z : ℤ, |z| ≤ 2*(H:ℤ) ∧ (z:ℝ) = H*x
def PointFits (H : ℕ) (p : ℝ × ℝ × ℝ) := Fits H p.1 ∧ Fits H p.2.1 ∧ Fits H p.2.2
def BallFits (H : ℕ) (s : ContinuousBall3 ℝ) :=
  PointFits H (s.cx,s.cy,s.cz) ∧ Fits H s.rSq

private theorem fit {H : ℕ} {x : ℝ} (low : |x| ≤ 2) (hz : Scaled H x) : Fits H x := by
  obtain ⟨z,e⟩ := hz
  refine ⟨z,?_,e⟩
  have a : |(z:ℝ)| ≤ 2*H := by
    rw [e,abs_mul,abs_of_nonneg (Nat.cast_nonneg H),mul_comm (2:ℝ)]
    exact mul_le_mul_of_nonneg_left low (Nat.cast_nonneg _)
  exact_mod_cast a

variable {t G K d u v : ℝ} {M : ℕ}

-- 七个条目统一乘 64 M⁴，原坐标的四次项只出现在查询的半径平方中。
theorem numerators (ht : |t| ≤ 1) (hg : |G| ≤ 1) (hk : |K| ≤ 1)
    (hd : |d| ≤ 1) (hu : |u| ≤ 1) (hv : |v| ≤ 1)
    (st : Scaled M t) (sg : Scaled M G) (sk : Scaled M K)
    (sd : Scaled M d) (su : Scaled M u) (sv : Scaled M v) :
    PointFits (64*M^4) (site (t/8) G K d) ∧ BallFits (64*M^4) (ball u v) := by
  obtain ⟨a,ea⟩ := st
  obtain ⟨b,eb⟩ := sg
  obtain ⟨c,ec⟩ := sk
  obtain ⟨s,es⟩ := sd
  obtain ⟨f,ef⟩ := su
  obtain ⟨g,eg⟩ := sv
  have sq {r : ℝ} (le : |r| ≤ 1) : r^2 ≤ 1 := by
    simpa using (pow_le_pow_left₀ (abs_nonneg _) le 2)
  have z : |height u v| ≤ 1 := by
    unfold height
    exact abs_le.mpr (by constructor <;> linarith [sq hu,sq hv,sq_nonneg u,sq_nonneg v])
  have o : |offset G K d| ≤ 1 := by
    unfold offset
    exact abs_le.mpr (by constructor <;> linarith [sq hg,sq hk,sq hd,sq_nonneg G,sq_nonneg K,sq_nonneg d])
  have p : |G + t/8*(1+offset G K d)| ≤ 2 := by
    refine (abs_add_le _ _).trans ?_
    rw [abs_mul,abs_div,abs_of_pos (by norm_num : (0:ℝ)<8)]
    have y := abs_add_le (1:ℝ) (offset G K d)
    rw [abs_one] at y
    have r := mul_le_mul (by linarith : |t|/8 ≤ 1/8)
      (by linarith : |1 + offset G K d| ≤ 2) (abs_nonneg _) (by norm_num)
    linarith
  have t2 : |(t/8)^2| ≤ 1 := by
    rw [abs_of_nonneg (sq_nonneg _)]
    nlinarith [sq ht]
  have tk : |(t/8)^2*K| ≤ 2 := by
    rw [abs_mul]
    linarith [mul_le_mul t2 hk (abs_nonneg _) (by norm_num)]
  have r : |radius u v| ≤ 2 := by
    unfold radius
    rw [abs_of_nonneg (by positivity : 0 ≤ v^2 + height u v ^ 2)]
    linarith [sq hv,sq z]
  refine ⟨⟨fit p ?_,fit tk ?_,fit (t2.trans (by norm_num)) ?_⟩,
    ⟨⟨fit (hu.trans (by norm_num)) ?_,fit (hv.trans (by norm_num)) ?_,
      fit (z.trans (by norm_num)) ?_⟩,fit r ?_⟩⟩
  all_goals dsimp only [site,ball]
  · refine ⟨64*(M:ℤ)^3*b + 8*(M:ℤ)^3*a + M*a*(4*b^2+4*c^2-s^2),?_⟩
    push_cast
    rw [ea,eb,ec,es]
    unfold offset
    ring
  · refine ⟨(M:ℤ)*a^2*c,?_⟩
    push_cast
    rw [ea,ec]
    ring
  · refine ⟨(M:ℤ)^2*a^2,?_⟩
    push_cast
    rw [ea]
    ring
  · refine ⟨64*(M:ℤ)^3*f,?_⟩
    push_cast
    rw [ef]
    ring
  · refine ⟨64*(M:ℤ)^3*g,?_⟩
    push_cast
    rw [eg]
    ring
  · refine ⟨32*(M:ℤ)^2*((M:ℤ)^2+f^2-g^2),?_⟩
    push_cast
    rw [ef,eg]
    unfold height
    ring
  · refine ⟨64*(M:ℤ)^2*g^2 + 16*((M:ℤ)^2+f^2-g^2)^2,?_⟩
    push_cast
    rw [ef,eg]
    unfold radius height
    ring

end
end EpsNets3D.Transversals.PrefixEncoding
