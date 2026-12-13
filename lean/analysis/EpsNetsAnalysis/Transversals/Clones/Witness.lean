module

public import EpsNetsAnalysis.Transversals.Clones.Table

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

def wt (p q : ℝ) (u : V I) := if u.1 then q else p

def pair (p q a b : ℝ) (u v : V I) :=
  if u.1=v.1 then if u.2=v.2 then wt p q u else a else b

theorem wt_x (p q : ℝ) : X (I:=I) (wt p q) = Fintype.card I*p := by
  simp [X,wt]

theorem wt_z (p q : ℝ) : Z (I:=I) (wt p q) = Fintype.card I*q := by
  simp [Z,wt]

theorem row (a b : ℝ) (i : I) :
    (∑ j : I, if i=j then a else b) = a + ((Fintype.card I:ℝ)-1)*b := by
  have e (j : I) : (if i=j then a else b) = (if i=j then a-b else 0) + b := by
    split <;> ring
  simp_rw [e]
  rw [sum_add_distrib,sum_const,card_univ,nsmul_eq_mul,sum_ite_eq,ite_eq_left (mem_univ _)]
  ring

theorem ff (p q a b : ℝ) (i : I) :
    X (pair p q a b (false,i)) = p+((Fintype.card I:ℝ)-1)*a := by
  simpa only [X,pair,wt,Bool.false_eq_true,↓reduceIte] using row p a i

theorem tt (p q a b : ℝ) (i : I) :
    Z (pair p q a b (true,i)) = q+((Fintype.card I:ℝ)-1)*a := by
  simpa only [Z,pair,wt,↓reduceIte] using row q a i

theorem ft (p q a b : ℝ) (i : I) :
    Z (pair p q a b (false,i)) = Fintype.card I*b := by simp [Z,pair]

theorem tf (p q a b : ℝ) (i : I) :
    X (pair p q a b (true,i)) = Fintype.card I*b := by simp [X,pair]

theorem comp_x (w v : V I → ℝ) : X (fun i => w i-v i) = X w - X v := by simp only [X,sum_sub_distrib]
theorem comp_z (w v : V I → ℝ) : Z (fun i => w i-v i) = Z w - Z v := by simp only [Z,sum_sub_distrib]

structure Spec (m p q a b : ℝ) : Prop where
  bound_p : 0 ≤ p ∧ p ≤ 1
  bound_q : 0 ≤ q ∧ q ≤ 1
  bound_a : 0 ≤ a ∧ a ≤ p ∧ a ≤ q ∧ p+p ≤ 1+a ∧ q+q ≤ 1+a
  bound_b : 0 ≤ b ∧ b ≤ p ∧ b ≤ q ∧ p+q ≤ 1+b
  base : 1 ≤ m*p
  top : 1 ≤ m*p+m*q-p
  arms : 0 ≤ (m-1)*a
  base_u : 1-p ≤ m*p-(p+(m-1)*a)
  base_t : 1-q ≤ m*p-m*b
  raised : q ≤ m*b
  miss : p ≤ (m-1)*a + m*b
  adj : 1-p ≤ (m-2)*(p-a) + m*(q-b)
  clone : 1-q ≤ (m-1)*(p-b) + (m-1)*(q-a)

end
end EpsNets3D.Transversals.Clone
