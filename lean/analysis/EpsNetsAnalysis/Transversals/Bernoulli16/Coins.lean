module

public import EpsNetsAnalysis.Transversals.Rank.Law
public import EpsNetsAnalysis.Transversals.Probability.Product
public import EpsNetsAnalysis.Transversals.Moments.Model

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

/-- 每个选择变量有自己的成功概率，允许零和一。 -/
structure Coins (I : Type) where
  p : I → ℝ
  lo : ∀ i,0 ≤ p i
  hi : ∀ i,p i ≤ 1

def trial (C : Coins I) (i : I) := Prob.bern (C.p i) ⟨C.lo i,C.hi i⟩

variable [Fintype I] (C : Coins I)

def selected (ω : I → Bool) := univ.filter (fun i => ω i = true)

def expectation : Exp I where
  toFun f := (Prob.product (trial C)).avg (fun ω => f (selected ω))
  map_add' _ _ := Prob.Law.avg_add ..
  map_smul' _ _ := Prob.Law.avg_mul ..

theorem law : Law (expectation C) := by
  constructor
  · exact (Prob.product (trial C)).avg_const 1
  intro f v
  exact sum_nonneg fun _ _ => mul_nonneg ((Prob.product (trial C)).nonneg _) (v _)

theorem product (F : I → Bool → ℝ) (a : ∀ ω,f (selected ω) = ∏ i,F i (ω i)) :
    expectation C f = ∏ i,(trial C i).avg (F i) := by
  change (Prob.product (trial C)).avg (fun ω => f (selected ω)) = _
  simp_rw [a]
  exact Prob.product_avg ..

theorem bit_selected (i : I) (ω : I → Bool) : bit i (selected ω) = Prob.obs (ω i) := by
  simp [selected,Prob.obs]

omit [Fintype I] in
theorem obs (i : I) : (trial C i).avg Prob.obs = C.p i := by
  simp [trial,Prob.bern_avg,Prob.obs]

theorem moment (S : Finset I) : expectation C (X S) = ∏ i ∈ S,C.p i := by
  have a (ω : I → Bool) : X S (selected ω) = ∏ i ∈ S,Prob.obs (ω i) := by
    by_cases h : S ⊆ selected ω
    · rw [X,ite_eq_left h]
      exact (prod_eq_one (fun i hi => by simp [Prob.obs,(mem_filter.mp (h hi)).2])).symm
    rw [X,ite_eq_right h]
    obtain ⟨i,u,v⟩ := not_subset.mp h
    have n : ω i ≠ true := fun e => v (mem_filter.mpr ⟨mem_univ _,e⟩)
    exact (prod_eq_zero u (by simp [Prob.obs,n])).symm
  change (Prob.product (trial C)).avg (fun ω => X S (selected ω)) = _
  simp_rw [a]
  rw [Prob.product_part (trial C) S (fun _ => Prob.obs)]
  simp only [obs]

theorem first (i : I) : expectation C (bit i) = C.p i := by simp [bit,moment]

theorem total : expectation C cost = ∑ i,C.p i := by rw [cost_sum,map_sum];simp only [first]

theorem linear (S : Finset I) (f : Act I) :
    expectation C (line S*f) = ∑ i ∈ S,expectation C (bit i*f) := by
  rw [line,sum_mul,map_sum]

theorem sure (e : C.p i=1) (f : Act I) :
    expectation C (bit i * f) = expectation C f := by
  have v (ω : I → Bool) :
      (Prob.product (trial C)).mass ω * (bit i * f) (selected ω) =
      (Prob.product (trial C)).mass ω * f (selected ω) := by
    rw [Pi.mul_apply,bit_selected]
    by_cases h : ω i=true
    · simp [h,Prob.obs]
    have n : (Prob.product (trial C)).mass ω=0 :=
      prod_eq_zero (mem_univ i) (by simp [trial,Prob.bern,Prob.chance,h,e])
    rw [n,zero_mul,zero_mul]
  exact sum_congr rfl (fun ω _ => v ω)

end
end EpsNets3D.Transversals.Bernoulli16
