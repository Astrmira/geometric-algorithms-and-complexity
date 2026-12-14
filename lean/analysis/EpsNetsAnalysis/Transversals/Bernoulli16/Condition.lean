module

public import EpsNetsAnalysis.Transversals.Bernoulli16.SoS

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

/-- 正、负文字允许来自同一变量，此时事件为空。 -/
def cylinder (S T : Finset I) := X S * miss T

omit [Fintype I] in
theorem cyl_nn (S T U : Finset I) : 0 ≤ cylinder S T U := by
  simp only [cylinder,Pi.mul_apply,X,miss_apply]
  split_ifs <;> norm_num

def trace (S T : Finset I) (i : I) (x : Bool) :=
  (if i ∈ S then Prob.obs x else 1)*(if i ∈ T then (1-Prob.obs x) else 1)

theorem sample_cyl (S T : Finset I) (ω : I → Bool) :
    cylinder S T (selected ω) = ∏ i,trace S T i (ω i) := by
  have a : miss T (selected ω) = ∏ i ∈ T,lit i (selected ω) := map_prod
    (Pi.evalRingHom (fun _ : Finset I => ℝ) (selected ω)) lit T
  simp only [cylinder,Pi.mul_apply,bit_product,a,lit,Pi.sub_apply,Pi.one_apply,bit_selected,
    trace,prod_mul_distrib]
  rw [←prod_filter,←prod_filter]
  simp

theorem independent (q : i ∉ S ∪ T) :
    expectation C (bit i*cylinder S T) = C.p i * expectation C (cylinder S T) := by
  let F (j : I) (x : Bool) := (if j=i then Prob.obs x else 1)*trace S T j x
  have u (ω : I → Bool) : (bit i*cylinder S T) (selected ω)=∏ j,F j (ω j) := by
    simp only [Pi.mul_apply,bit_selected,sample_cyl,F,prod_mul_distrib]
    have a : (∏ j,if j=i then Prob.obs (ω j) else 1) = Prob.obs (ω i) := by
      rw [prod_eq_single_of_mem i (mem_univ _)]
      · simp
      exact fun _ _ n => ite_eq_right n
    rw [a]
  rw [product C F u,product C _ (sample_cyl S T),←prod_erase_mul _ _ (mem_univ i),
    ←prod_erase_mul _ (fun j => (trial C j).avg (trace S T j)) (mem_univ i)]
  have y : (∏ j ∈ univ.erase i,(trial C j).avg (F j)) =
      ∏ j ∈ univ.erase i,(trial C j).avg (trace S T j) := by
    apply prod_congr rfl
    intro j h
    have e : F j=trace S T j := by ext; simp [F,(mem_erase.mp h).1]
    rw [e]
  have s : i∉S := fun h => q (mem_union_left _ h)
  have t : i∉T := fun h => q (mem_union_right _ h)
  have a : trace S T i = fun _ => 1 := by ext;simp [trace,s,t]
  have l : F i = Prob.obs := by ext;simp [F,a]
  rw [y,l,a,obs,Prob.Law.avg_const,mul_one,mul_comm]

def conditional (R : I → J → Prop) (k : ℕ) (E : Exp I) :=
  ∀ j (S T : Finset I), (S ∪ T).card < k → E (cylinder S T) ≤ E (line (req R j) * cylinder S T)

theorem free_mass (S T V : Finset I) :
    (∑ i ∈ V \ (S ∪ T),C.p i) * expectation C (cylinder S T) ≤
      expectation C (line V * cylinder S T) := by
  rw [linear,sum_mul]
  have n : ∀ i,0 ≤ expectation C (bit i*cylinder S T) := by
    intro i
    apply (law C).pos
    intro U
    rw [Pi.mul_apply]
    exact mul_nonneg (by simp only [bit_apply];split <;> norm_num) (cyl_nn ..)
  refine le_trans ?_ (sum_le_sum_of_subset_of_nonneg (sdiff_subset : V \ (S ∪ T) ⊆ V) (fun i _ _ => n i))
  exact le_of_eq (sum_congr rfl (fun _ h => (independent C (mem_sdiff.mp h).2).symm))

theorem conditioning (h : ∀ j (V : Finset I),V.card < k →
    (∃ i ∈ req R j,C.p i=1) ∨ 1 ≤ ∑ i ∈ req R j \ V,C.p i) :
    conditional R k (expectation C) := by
  intro j S T m
  rcases h j (S ∪ T) m with a|b
  · exact satisfied C (cyl_nn S T) a
  have q := (law C).pos (cyl_nn S T)
  exact (le_mul_of_one_le_left q b).trans (free_mass C S T _)

theorem safe_sa (h : ∀ j,safe C (req R j) k) :
    conditional R k (expectation C) := by
  apply conditioning
  intro j V e
  rcases h j with a|a
  · exact Or.inl a
  right
  have m := sum_sdiff (inter_subset_left (s₁:=req R j) (s₂:=V)) (f:=C.p)
  rw [sdiff_inter_self_left] at m
  have f : ∑ i ∈ req R j ∩ V,C.p i ≤ (V.card:ℝ) := by
    refine le_trans (sum_le_sum (fun i (_ : i ∈ req R j ∩ V) => C.hi i)) ?_
    simp only [sum_const,nsmul_eq_mul,mul_one]
    exact Nat.cast_le.mpr (card_le_card inter_subset_right)
  have z : (V.card:ℝ)+1 ≤ k := by exact_mod_cast e
  linarith only [m,a,f,z]

theorem sa (h : Solvable R) (k : ℕ) :
    ∃ E : Exp I,Law E ∧ conditional R k E ∧ E cost ≤ k*lp R := by
  obtain ⟨v,q,e⟩ := h.optimal
  have p : (0:ℝ) ≤ k := Nat.cast_nonneg _
  exact ⟨_,law (raise q p),safe_sa _ (raised q p),by rw [←e];exact raised_cost q p⟩

end
end EpsNets3D.Transversals.Bernoulli16
