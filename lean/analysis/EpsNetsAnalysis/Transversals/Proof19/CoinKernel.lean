module

public import EpsNetsAnalysis.Transversals.Proof19.CoinDraw

@[expose] public section
namespace EpsNets3D.Transversals.Hard.ProductLaw
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] {S T : Finset I}
  {R : I → J → Prop} {k : ℕ} {p : ℝ} {f g : Act I}

def span (p : ℝ) (S : Finset I) (f : Act I) := coin p (demand S * f)

theorem atom (b : S.card*p=2) (T : Finset I) :
    span p S (X T) = p^T.card * (1+(1-p)*(∑ i ∈ S, if i∈T then (1:ℝ) else 0)) := by
  have e (i : I) : coin p (bit i * X T) =
      p^T.card * (p+(1-p)*(if i∈T then 1 else 0)) := by
    rw [mul_comm (bit i),X_bit,on_monomial]
    by_cases h : i ∈ T
    · rw [insert_eq_of_mem h,ite_eq_left h];ring
    rw [card_insert_of_notMem h,ite_eq_right h,pow_succ];ring
  rw [span,demand,line,sub_mul,one_mul,map_sub,sum_mul,map_sum,on_monomial]
  simp_rw [e]
  rw [← mul_sum,sum_add_distrib,←mul_sum,sum_const,nsmul_eq_mul,b]
  ring

def flag (S : Finset I) (i : I) : ℝ := if i ∈ S then 1 else 0

theorem unit (b : S.card*p=2) : span p S 1 = 1 := by
  rw [←X_empty,atom b]
  simp

theorem single (b : S.card*p=2) (i : I) :
    span p S (bit i) = p + p*(1-p)*flag S i := by
  rw [bit,atom b]
  simp only [mem_singleton,card_singleton,pow_one,sum_ite_eq',flag]
  ring

theorem pair (b : S.card*p=2) {i j : I} (n : i ≠ j) :
    span p S (bit i * bit j) = p^2 * (1+(1-p)*(flag S i+flag S j)) := by
  rw [bit,bit,X_mul,singleton_union,atom b,card_insert_of_notMem (by simp [n]),card_singleton]
  have eq (x : I) : (if x ∈ ({i,j} : Finset I) then (1:ℝ) else 0) =
      (if x=i then 1 else 0) + (if x=j then 1 else 0) := by
    by_cases t : x=i
    · subst i; simp [n]
    simp [t]
  simp only [eq,sum_add_distrib,sum_ite_eq',flag]

end
end EpsNets3D.Transversals.Hard.ProductLaw
