module

public import EpsNetsAnalysis.Transversals.GridLift.Compress
public import EpsNetsAnalysis.Transversals.GridLift.Budget
public import Mathlib.Algebra.Polynomial.Eval.Defs

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


open Polynomial

/-- 同一个多项式对原格点的绝对坐标没有依赖。 -/
def sizePolynomial : Polynomial ℤ :=
  let w := (C 2*X+1)*X^2+X
  let a := C 16*(C 2*X+1)*(w+1)^2
  let h := C 6*a^2+C 2
  C 2*(h^2+C 2)

theorem size_eval (n : ℕ) : sizePolynomial.eval (n:ℤ) = maxCode n (2*n) := by
  simp only [sizePolynomial,eval_mul,eval_pow,eval_add,eval_C,eval_X,eval_one,maxCode,height,
    scale,cap,Nat.cast_mul,Nat.cast_ofNat]

def output (P : Fin n → ℤ × ℤ) := code (compressed P) (2*n)

def shift (g : Function.Injective P) := offset (reduced g)

/-- 同一组无平局的三维双曲有理点，适用于两个预算的多对一归约。
原始有向预算只要不超过 n，新的总预算便不超过 8n。 -/
theorem uniform (g : Function.Injective P) (k : ℕ) :
    let Z := output P
    (∀ u, (Z u).Correct ∧ Hyp.Surface (Z u).vec ∧ Hyp.RationalForm (Z u).vec ∧
      (Z u).Size (sizePolynomial.eval (n:ℤ))) ∧
    Function.Injective (fun u => (Z u).vec) ∧
    (∀ u v w z, u≠v → w≠z → Code.distance Z u v = Code.distance Z w z →
      (u=w ∧ v=z) ∨ (u=z ∧ v=w)) ∧
    (Domination P k ↔ SingleYes (Code.distance Z) none k) ∧
    (Domination P k ↔ DirectedYes (Code.distance Z) (k+shift g)) ∧
    (Domination P k ↔ ∃ b, verifyOne (Code.tests Z) none k b) ∧
    (Domination P k ↔ ∃ b, verifyDir (Code.tests Z) (k+shift g) b) ∧
    (k ≤ n → k+shift g ≤ 8*n) ∧
    (subsets (Site n) 7).card ≤ (n+2)^7 := by
  obtain ⟨a,b,c,d,e,f,r,s,_⟩ := reduction (reduced g) k
  rw [size_eval]
  refine ⟨a,b,c,(dom_compressed P k).trans d,(dom_compressed P k).trans e,
    (dom_compressed P k).trans f,(dom_compressed P k).trans r,?_,?_⟩
  · unfold shift;omega
  simpa [Site] using subsets_le (Site n) 7

end
end EpsNets3D.Transversals.GridLift
