module

public import EpsNetsAnalysis.Transversals.Lines.Tilt

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

def absent (P : A → Bool) (U : Finset A) := ∀ i ∈ U,P i=false

def vacant (P : A → Bool) (U : Finset A) : ℝ := if absent P U then 1 else 0

omit [DecidableEq A] [Fintype A] in
theorem vacant_product (P : A → Bool) (U : Finset A) :
    vacant P U = ∏ i ∈ U, (1-obs (P i)) := by
  by_cases h : absent P U
  · rw [vacant,ite_eq_left h]
    exact (prod_eq_one fun i hi => by rw [h i hi];simp [obs]).symm
  rw [vacant,ite_eq_right h]
  unfold absent at h
  push Not at h
  obtain ⟨i,h,g⟩ := h
  exact (prod_eq_zero h (by simp [obs,show P i=true by cases x : P i <;> simp_all])).symm

theorem vacant_avg (U : Finset A) :
    (toss A).avg (fun P => vacant P U) = (1/2:ℝ)^U.card := by
  simp_rw [vacant_product]
  unfold toss
  rw [product_part _ U (fun _ b => 1-obs b)]
  have e : coin.avg (fun b => 1-obs b)=1/2 := by rw [coin,bern_avg];norm_num [obs]
  simp only [e,prod_const]

omit [Fintype A] in
theorem vacant_union (U V : Finset A) (P : A → Bool) :
    vacant P U * vacant P V = vacant P (U ∪ V) := by
  have e : absent P (U ∪ V) ↔ absent P U ∧ absent P V := by
    simp only [absent,mem_union,or_imp,forall_and]
  simp only [vacant,e]
  split_ifs <;> simp_all

theorem vacant_pair {U V : Finset A} (p : U.card=k) (q : V.card=k)
    (t : (U ∩ V).card ≤ 1) :
    (toss A).avg (fun P => vacant P U*vacant P V) ≤ 2*((1/2:ℝ)^k)^2 := by
  simp_rw [vacant_union,vacant_avg]
  have a : 2*k ≤ (U ∪ V).card+1 := by have := card_union_add_card_inter U V;omega
  have b := pow_le_pow_of_le_one (by norm_num : (0:ℝ) ≤ 1/2) (by norm_num) a
  rw [pow_succ,Nat.mul_comm 2,pow_mul] at b
  linarith

variable (F : E → Finset A)

def incident (i : A) := univ.filter fun j => i ∈ F j

def degree (P : A → Bool) (i : A) := ∑ j ∈ incident F i, vacant P (F j)

structure Regular (F : E → Finset A) (k D : ℕ) : Prop where
  size : ∀ j,(F j).card=k
  pair : ∀ j l,j ≠ l → (F j ∩ F l).card ≤ 1
  cap : ∀ i,(incident F i).card ≤ D
  mass : Fintype.card A * D ≤ 2*Fintype.card E*k
  rich : 2^k ≤ D

variable {F} {D : ℕ}

omit [DecidableEq E] in
theorem Regular.first (w : Regular F k D) (i : A) :
    (toss A).avg (fun P => degree F P i) = (incident F i).card * (1/2:ℝ)^k := by
  unfold degree
  rw [Law.avg_sum]
  simp only [vacant_avg,w.size,sum_const,nsmul_eq_mul]

theorem Regular.second (w : Regular F k D) (i : A) :
    (toss A).avg (fun P => degree F P i ^ 2) ≤ 3*(D*(1/2:ℝ)^k)^2 := by
  let T := incident F i
  let z := (1/2:ℝ)^k
  have zp : 0 < z := by unfold z;positivity
  have hz : 1 ≤ D*z := by
    have e : (2:ℝ)^k ≤ D := by exact_mod_cast w.rich
    unfold z
    rw [div_pow,one_pow,←mul_div_assoc,mul_one,le_div_iff₀ (by positivity),one_mul]
    exact e
  have a : (T.card:ℝ) ≤ D := Nat.cast_le.mpr (w.cap i)
  have r (j l : E) :
      (toss A).avg (fun P => vacant P (F j)*vacant P (F l)) ≤
        (if j=l then z else 0) + 2*z^2 := by
    by_cases e : j=l
    · subst l
      simp only [vacant_union,union_idempotent,vacant_avg,w.size,↓reduceIte]
      exact le_add_of_nonneg_right (by positivity)
    rw [ite_eq_right e,zero_add]
    exact vacant_pair (w.size _) (w.size _) (w.pair _ _ e)
  have t (j : E) (u : j ∈ T) : (∑ l ∈ T, (toss A).avg
      (fun P => vacant P (F j)*vacant P (F l))) ≤ z+D*(2*z^2) := by
    apply (sum_le_sum fun l _ => r j l).trans
    rw [sum_add_distrib,sum_ite_eq,ite_eq_left u,sum_const,nsmul_eq_mul]
    exact add_le_add le_rfl (mul_le_mul_of_nonneg_right a (by positivity))
  unfold degree
  simp_rw [pow_two,sum_mul,mul_sum,Law.avg_sum]
  apply (sum_le_sum (s:=T) t).trans
  rw [sum_const,nsmul_eq_mul]
  apply le_trans (mul_le_mul_of_nonneg_right a (by positivity))
  change (D:ℝ)*(z+D*(2*z^2)) ≤ 3*(D*z*(D*z))
  nlinarith [mul_le_mul_of_nonneg_left hz (by positivity : 0 ≤ D*z)]

end
end EpsNets3D.Transversals.Lines
