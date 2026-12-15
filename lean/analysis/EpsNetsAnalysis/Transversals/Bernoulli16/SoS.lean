module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Energy

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

theorem energy_total (z : Low d f) (S : Finset I) :
    (∑ i ∈ S,C.p i)*expectation C (f^2) ≤
      2*expectation C (line S*f^2)+2*d*expectation C (f^2) := by
  obtain ⟨w,rfl⟩ := expand C z
  have a := sum_le_sum (s:=S) (fun i _ => variable_bound C w (levels I d) i)
  rw [←sum_mul,sum_add_distrib,←mul_sum,←mul_sum] at a
  rw [linear]
  linarith only [a,bounded_total C w S d]

def safe (C : Coins I) (S : Finset I) (x : ℝ) :=
  (∃ i ∈ S,C.p i=1) ∨ x ≤ ∑ i ∈ S,C.p i

theorem satisfied (a : ∀ T,0 ≤ f T) (h : ∃ i ∈ S,C.p i=1) :
    expectation C f ≤ expectation C (line S * f) := by
  obtain ⟨i,e,g⟩ := h
  rw [linear]
  apply (sure C g f).symm.le.trans
  refine single_le_sum (f:=fun j => expectation C (bit j * f)) (fun j _ => ?_) e
  apply (law C).pos
  intro T
  rw [Pi.mul_apply]
  apply mul_nonneg _ (a _)
  simp only [bit_apply]
  split <;> norm_num

theorem localizing (q : safe C S (2*t)) :
    Local (expectation C) t (demand S) := by
  intro f d u m
  rw [demand,sub_mul,one_mul,map_sub,sub_nonneg]
  rcases q with e|h
  · exact satisfied C (fun _ => sq_nonneg _) e
  have a : (d:ℝ)+1 ≤ t := by exact_mod_cast m
  have b : 2*(d:ℝ)+2 ≤ ∑ i ∈ S,C.p i := by linarith only [h,a]
  have p : 0 ≤ expectation C (f^2) := (law C).pos fun _ => sq_nonneg _
  linarith only [energy_total C u S,mul_le_mul_of_nonneg_right b p]

theorem real_state (a : ∀ j,safe C (req R j) (2*t)) :
    Relax R t false (expectation C) :=
  ⟨(law C).basic,fun j => localizing C (a j),(law C).box,by simp⟩

variable {v : I → ℝ} {K : ℝ}

def raise (h : Feasible R v) (p : 0 ≤ K) : Coins I where
  p i := min 1 (K*v i)
  lo i := le_min zero_le_one (mul_nonneg p (h.lo i))
  hi _ := min_le_left ..

theorem raised (h : Feasible R v) (p : 0 ≤ K) (j : J) : safe (raise h p) (req R j) K := by
  by_cases e : ∃ i ∈ req R j,1 ≤ K*v i
  · obtain ⟨i,q,t⟩ := e
    exact Or.inl ⟨i,q,min_eq_left t⟩
  right
  have q : K ≤ K*load R v j := le_mul_of_one_le_right p (h.hit j)
  unfold load at q
  rw [mul_sum] at q
  apply q.trans_eq
  refine sum_congr rfl fun i g => ?_
  exact (min_eq_right (le_of_not_ge (fun m => e ⟨i,g,m⟩))).symm

theorem raised_cost (h : Feasible R v) (p : 0 ≤ K) :
    expectation (raise h p) cost ≤ K*∑ i,v i := by
  rw [total,mul_sum]
  exact sum_le_sum fun _ _ => min_le_right ..

/-- 布尔等式、区间与逐条覆盖不等式，无附加子句或预算。 -/
theorem sos (g : Solvable R) (t : ℕ) :
    ∃ L : Exp I,Law L ∧ Relax R t false L ∧ L cost ≤ 2*t*lp R := by
  obtain ⟨w,h,u⟩ := g.optimal
  let p : 0 ≤ 2*(t:ℝ) := by positivity
  exact ⟨_,law (raise h p),real_state _ (raised h p),by rw [←u];exact raised_cost h p⟩

end
end EpsNets3D.Transversals.Bernoulli16
