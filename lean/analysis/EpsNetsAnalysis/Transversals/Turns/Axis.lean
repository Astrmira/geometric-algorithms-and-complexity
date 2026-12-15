module

public import EpsNetsAnalysis.Transversals.Turns.Roots

@[expose] public section

namespace EpsNets3D.Transversals.Turns
noncomputable section
open scoped Classical
open Finset

open Polynomial Real
variable {P Q : ℝ[X]} {x y z a d : ℝ} {b n : ℕ}
  {I J : Type} {U A S : Finset I} {V Y : I → ℝ}


def high (P : ℝ[X]) (a d : ℝ) :=
  StrictMonoOn (fun x => P.eval x) (Set.Icc a d)

def low (P : ℝ[X]) (a d : ℝ) :=
  StrictAntiOn (fun x => P.eval x) (Set.Icc a d)

def interval (A : Finset I) (X₀ : I → ℝ) (a d : ℝ) :=
  ∀ i ∈ A,X₀ i ∈ Set.Icc a d

def Rising (A : Finset I) (V : I → ℝ) (P : ℝ[X]) :=
  ∃ a d,interval A V a d ∧ high P a d

def reflect (P : ℝ[X]) := P.comp (-X)

theorem deg (P : ℝ[X]) : (reflect P).natDegree=P.natDegree := by
  simp [reflect,natDegree_comp]

theorem value (P : ℝ[X]) (x : ℝ) : (reflect P).eval (-x)=P.eval x := by
  simp [reflect,eval_comp]

theorem turns (l : low P a d) (h : interval A V a d) :
    Rising A (fun p => -V p) (reflect P) := by
  refine ⟨-d,-a,fun p r => ⟨neg_le_neg (h _ r).2,neg_le_neg (h _ r).1⟩,?_⟩
  intro x r y t v
  simp only [reflect,eval_comp,eval_neg,eval_X]
  exact l (show -y ∈ Set.Icc a d by constructor <;> linarith [t.1,t.2])
    (show -x ∈ Set.Icc a d by constructor <;> linarith [r.1,r.2]) (by linarith)

def constant (P : ℝ[X]) := ∀ x y : ℝ,P.eval x=P.eval y

def Increasing (A : Finset I) (V : I → ℝ) (P : ℝ[X]) :=
  Rising A V P ∨ constant P

theorem choose (h : A.Nonempty) (z : ∀ i ∈ A,∀ j ∈ A,tick P (V i)=tick P (V j)) :
    Increasing A V P ∨ Increasing A (fun p => -V p) (reflect P) := by
  by_cases e : derivative P=0
  · left;right
    intro x y
    have u (x : ℝ) : P.eval x=P.coeff 0 := by
      calc
        _ = (C (P.coeff 0)).eval x := congrArg (fun Q : ℝ[X] => Q.eval x) (eq_C_of_derivative_eq_zero e)
        _ = _ := by simp
    exact (u x).trans (u y).symm
  obtain ⟨p,x,l⟩ := exists_min_image A V h
  obtain ⟨q,y,u⟩ := exists_max_image A V h
  have r : interval A V (V p) (V q) := fun i a => ⟨l i a,u i a⟩
  rcases direction e (z _ x _ y) with g|g
  · exact .inl (.inl ⟨_,_,r,g⟩)
  exact .inr (.inl (turns g r))

end
end EpsNets3D.Transversals.Turns
