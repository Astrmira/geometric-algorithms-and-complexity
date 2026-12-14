module

public import EpsNetsAnalysis.Transversals.Remaining.RecordDigits
public import EpsNetsAnalysis.Transversals.Remaining.RecordSignal

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

def Signal.pass (B d : ℕ) (s : Signal) :=
  (s.d == d) && decide (s.r < B) && digits B d s.p s.n

def rawCoef (d m : ℕ) (a b : Coef) (i : ℕ) : ℝ :=
  ((a i:ℝ)-b i)/(m * (d.choose i:ℝ))

theorem raw_values (d m : ℕ) (k : 0 < m) (a b : Coef) (v x : ℝ) :
    m * value d (fun i => v+rawCoef d m a b i) x =
      m*v+(hom d a x (1-x)-hom d b x (1-x)) := by
  have hm : 0 < (m:ℝ) := by exact_mod_cast k
  unfold value hom
  simp only [mul_add,sum_add_distrib]
  rw [← sum_mul,IntervalCheck.norm,one_mul,Finset.mul_sum,← sum_sub_distrib]
  congr 1
  apply sum_congr rfl
  intro i hi
  have hk : (0:ℝ) < d.choose i := by
    exact_mod_cast Nat.choose_pos (Nat.le_of_lt_succ (mem_range.mp hi))
  unfold basis rawCoef
  field_simp

theorem Signal.Good.read {B d : ℕ} {s : Signal} {f : ℝ → ℝ}
    (g : Good B s f) (h : s.pass B d = true) (v : ℝ) :
    ∃ c : ℕ → ℝ, (∀ i ≤ d, c i ≤ v) ∧ ∀ x, f x + v = value d c x := by
  simp only [pass,Bool.and_eq_true,beq_iff_eq,decide_eq_true_eq] at h
  obtain ⟨⟨rfl,e⟩,o⟩ := h
  obtain ⟨m,a,b,p,n,r,l⟩ := g
  rw [← p,← n] at o
  rw [← r] at e
  have u := digits_ok (lt_of_le_of_lt (Nat.le_add_right _ _) e)
    (lt_of_le_of_lt (Nat.le_add_left _ _) e) o
  refine ⟨fun i => v+rawCoef s.d s.m a b i,fun i hi => ?_,fun x => ?_⟩
  · exact add_le_of_nonpos_right (div_nonpos_of_nonpos_of_nonneg
      (sub_nonpos.mpr (by exact_mod_cast u i hi)) (by positivity))
  · apply mul_left_cancel₀ (show (s.m:ℝ) ≠ 0 by positivity)
    rw [raw_values _ _ m,l,mul_add,add_comm]

end
end EpsNets3D.Transversals.Records
