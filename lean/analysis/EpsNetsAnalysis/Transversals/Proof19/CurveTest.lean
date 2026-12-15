module

public import EpsNetsAnalysis.Transversals.Proof19.CurveSize

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Curve
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Polynomial
variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {k t : ℕ}

def lift (k : ℕ) (i : I) : Space (2*k) :=
  WithLp.toLp 2 fun r => (label i : ℝ)^(r.val+1)

def coeffs (k : ℕ) (S : Finset I) : Space (2*k) :=
  WithLp.toLp 2 fun r => -((roots S).coeff (r.val+1):ℝ) / ((roots S).coeff 0:ℝ)

def radius (I : Type) [Fintype I] (k : ℕ) := (Fintype.card I+(1:ℝ))^(2*k)

def cut (I : Type) [Fintype I] (k : ℕ) := 1-1/(2*radius I k)

theorem radius_ge : 1 ≤ radius I k :=
  one_le_pow₀ (by simp)

theorem cut_pos : 0 < cut I k := by
  have r := radius_ge (I:=I) (k:=k)
  unfold cut
  rw [sub_pos,div_lt_one (by linarith)]
  linarith

theorem test_eq {S : Finset I} (h : S.card ≤ k) (i : I) :
    inner ℝ (lift k i) (coeffs k S) = 1 -
      (((roots S).eval (label i) : ℤ):ℝ) / ((roots S).coeff 0:ℝ) := by
  have p : 0 < ((roots S).coeff 0:ℝ) := by
    exact_mod_cast (lt_of_lt_of_le (by decide) (constant S))
  rw [Nav.inner_sum,eval_split h]
  push_cast
  simp only [lift,coeffs,WithLp.ofLp_toLp,mul_div_assoc',mul_neg,← sum_div,sum_neg_distrib]
  rw [sum_congr rfl (fun i _ => mul_comm _ (((roots S).coeff (i.val+1)):ℝ))]
  field_simp
  ring

end
end EpsNets3D.Transversals.Hard.Curve
