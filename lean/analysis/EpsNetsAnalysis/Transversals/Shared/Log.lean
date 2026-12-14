module

public import EpsNetsAnalysis.Transversals.Shared.Cost
public import EpsNetsAnalysis.Transversals.Navigation.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def leftOver (R : I → J → Prop) (U : Finset I) :=
  univ.filter fun j => ¬ ∃ i ∈ U,R i j

omit [Fintype I] in
theorem pay_each (h : Solvable R) (U : Finset I) :
    (opt R:ℝ) ≤ U.card + ((leftOver R U).card:ℝ) := by
  choose f e using h
  have c : Cover R (U ∪ (leftOver R U).image f) := by
    intro j
    by_cases a : ∃ i ∈ U,R i j
    · obtain ⟨i,p,q⟩ := a
      exact ⟨i,mem_union_left _ p,q⟩
    exact ⟨_,mem_union_right _ (mem_image_of_mem f (mem_filter.mpr ⟨mem_univ _,a⟩)),e j⟩
  exact_mod_cast c.opt_le.trans ((card_union_le ..).trans (Nat.add_le_add_left card_image_le _))

def trial (a : Feasible R w) (T : 1 ≤ t) (i : I) : Law Bool :=
  bern (1-exp (-(log t)*w i))
    ⟨sub_nonneg.mpr (exp_le_one_iff.mpr
      (mul_nonpos_of_nonpos_of_nonneg (neg_nonpos.mpr (log_nonneg T)) (a.lo i))),
      sub_le_self _ (exp_pos _).le⟩

variable [DecidableEq J]

omit [DecidableEq I] in
theorem fail_product (y : I → Bool) (j : J) :
    bit (leftOver R (chosen y)) j =
    ∏ i ∈ univ.filter (fun i => R i j), (1-obs (y i)) := by
  by_cases h : ∃ i ∈ chosen y,R i j
  · obtain ⟨i,p,q⟩ := h
    have l : j ∉ leftOver R (chosen y) := fun b => (mem_filter.mp b).2 ⟨i,p,q⟩
    rw [bit,ite_eq_right l,prod_eq_zero (mem_filter.mpr ⟨mem_univ i,q⟩)
      (by simp [obs,chosen_mem.mp p])]
  have l : j ∈ leftOver R (chosen y) := mem_filter.mpr ⟨mem_univ _,h⟩
  rw [bit,ite_eq_left l]
  symm
  apply prod_eq_one
  intro i m
  have e : y i ≠ true := fun n => h ⟨i,chosen_mem.mpr n,(mem_filter.mp m).2⟩
  simp [obs,e]

theorem fail_le (a : Feasible R w) (T : 1 ≤ t) (j : J) :
    (product (trial a T)).avg (fun y => bit (leftOver R (chosen y)) j) ≤ 1/t := by
  have e (i) : (trial a T i).avg (fun z => 1-obs z) = exp (-(log t)*w i) := by
    simp [trial,bern_avg,obs]
  simp_rw [fail_product]
  rw [product_part (trial a T) _ (fun _ z => 1-obs z)]
  simp_rw [e]
  rw [← Real.exp_sum,← mul_sum,show 1/t = exp (-log t) from
    by rw [exp_neg,exp_log (zero_lt_one.trans_le T),one_div],exp_le_exp]
  simpa only [mul_one] using! mul_le_mul_of_nonpos_left (a.hit j) (neg_nonpos.mpr (log_nonneg T))

omit [Fintype J] [DecidableEq J] in
theorem purchases (a : Feasible R w) (T : 1 ≤ t) :
    (product (trial a T)).avg (fun y => ((chosen y).card:ℝ)) ≤ log t * ∑ i,w i := by
  let P := product (trial a T)
  have e (i) : P.avg (fun y => obs (y i)) = 1-exp (-(log t)*w i) := by
    simpa [P,trial,bern_avg,obs] using product_part (trial a T) {i} (fun _ => obs)
  have b (y : I → Bool) : ((chosen y).card:ℝ) = ∑ i,obs (y i) := by
    simp [chosen,obs]
  simp_rw [b]
  rw [Law.avg_sum P univ (fun i y => obs (y i)),mul_sum]
  apply sum_le_sum
  intro i _
  rw [e]
  linarith only [add_one_le_exp (-log t*w i)]

theorem logarithmic (h : Solvable R) (n : ℕ) (b : 1 ≤ n)
    (q : ∀ i,(univ.filter (R i)).card ≤ n) :
    (opt R:ℝ) ≤ (log n + 1) * lp R := by
  have T : 1 ≤ (n:ℝ) := by exact_mod_cast b
  have z := zero_lt_one.trans_le T
  obtain ⟨w,a,e⟩ := h.optimal
  let P := product (trial a T)
  have u (y : I → Bool) :
      ((leftOver R (chosen y)).card:ℝ) = ∑ j,bit (leftOver R (chosen y)) j := by simp [bit]
  have l : P.avg (fun y => ((leftOver R (chosen y)).card:ℝ)) ≤ ∑ i,w i := by
    simp_rw [u]
    rw [Law.avg_sum P univ (fun j y => bit (leftOver R (chosen y)) j)]
    apply (sum_le_sum (s:=univ) fun j _ => fail_le a T j).trans
    rw [sum_const,card_univ,nsmul_eq_mul,mul_one_div,div_le_iff₀ z]
    exact degree_bound a n q
  have v := P.avg_le fun y => pay_each h (chosen y)
  rw [Law.avg_const,Law.avg_add] at v
  rw [←e,add_mul,one_mul]
  exact v.trans (add_le_add (purchases a T) l)

end
end EpsNets3D.Transversals.Shared
