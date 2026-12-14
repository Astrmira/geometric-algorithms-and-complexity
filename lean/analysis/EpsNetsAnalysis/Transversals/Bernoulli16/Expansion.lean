module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Coins

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

def center (S : Finset I) : Act I :=
  fun T => ∏ i ∈ S,(bit i T-C.p i)

def basis (c : Finset I → ℝ) (A : Finset (Finset I)) : Act I :=
  ∑ S ∈ A,c S • center C S

def levels (I : Type) [Fintype I] (d : ℕ) :=
  univ.filter (fun S : Finset I => S.card ≤ d)

omit [Fintype I] in
theorem bit_product (S T : Finset I) : X S T = ∏ i ∈ S,bit i T := by
  by_cases e : S ⊆ T
  · rw [X,ite_eq_left e]
    exact (prod_eq_one fun i v => by simp [e v]).symm
  obtain ⟨i,v,n⟩ := not_subset.mp e
  rw [X,ite_eq_right e]
  exact (prod_eq_zero v (by simp [n])).symm

theorem centered_monomial (S : Finset I) (h : S.card ≤ d) :
    ∃ c,X S = basis C c (levels I d) := by
  let c := fun V => if V ⊆ S then ∏ i ∈ S \ V,C.p i else 0
  refine ⟨c,?_⟩
  ext T
  rw [bit_product]
  have a := Finset.prod_add (fun i => bit i T-C.p i) C.p S
  simp only [sub_add_cancel] at a
  rw [a,basis]
  erw [Finset.sum_apply]
  have q : S.powerset ⊆ levels I d := fun V p => mem_filter.mpr
    ⟨mem_univ _,(card_le_card (mem_powerset.mp p)).trans h⟩
  refine (sum_congr rfl (g:=fun V => (c V • center C V) T) ?_).trans (sum_subset q ?_)
  · intro V v
    simp [c,mem_powerset.mp v,center,mul_comm]
  intro V _ v
  simp [c,show ¬V ⊆ S from mt mem_powerset.mpr v]

theorem expand (a : Low d f) : ∃ c,f = basis C c (levels I d) := by
  induction a with
  | monoX S h => exact centered_monomial C S h
  | add _ _ x y =>
    obtain ⟨p,rfl⟩ := x
    obtain ⟨q,rfl⟩ := y
    exact ⟨p+q,by simp [basis,add_smul,sum_add_distrib]⟩
  | smul r _ y =>
    obtain ⟨p,rfl⟩ := y
    exact ⟨r • p,by simp [basis,Finset.smul_sum,mul_smul]⟩

def factor (S : Finset I) (i : I) (x : Bool) :=
  if i ∈ S then Prob.obs x-C.p i else 1

theorem factors (S : Finset I) (ω : I → Bool) :
    center C S (selected ω) = ∏ i,factor C S i (ω i) := by
  simp only [center,bit_selected,factor]
  rw [←prod_filter]
  simp

def cross (S T : Finset I) (i : I) (x : Bool) := factor C S i x * factor C T i x

theorem inner (S T : Finset I) : expectation C (center C S * center C T) =
    ∏ i,(trial C i).avg (cross C S T i) := by
  apply product
  intro ω
  simp only [Pi.mul_apply,factors,cross,prod_mul_distrib]

theorem orthogonal (n : S ≠ T) : expectation C (center C S * center C T) = 0 := by
  rw [inner]
  obtain ⟨i,m⟩ : ∃ i,¬(i∈S ↔ i∈T) := by
    by_contra! h
    exact n (Finset.ext h)
  apply prod_eq_zero (mem_univ i)
  by_cases a : i∈S
  · have b : i∉T := fun v => m (iff_of_true a v)
    simp [cross,factor,a,b,trial,Prob.bern_avg,Prob.obs]
    ring
  have b : i∈T := of_not_not (fun v => m (iff_of_false a v))
  simp [cross,factor,a,b,trial,Prob.bern_avg,Prob.obs]
  ring

end
end EpsNets3D.Transversals.Bernoulli16
