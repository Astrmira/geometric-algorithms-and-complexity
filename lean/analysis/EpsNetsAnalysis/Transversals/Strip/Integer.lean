module

public import Mathlib.LinearAlgebra.Matrix.Notation
public import Mathlib.Algebra.BigOperators.Fin
public import Mathlib.Tactic.FinCases
public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Strip
noncomputable section
open scoped Classical
open Finset

-- 列从原点开始，正负两条坐标轴之后是对角点。行按斜率、截距排序。
def X : Fin 6 → ℤ := ![0,1,-1,0,0,1]
def Y : Fin 6 → ℤ := ![0,0,0,1,-1,1]
def slope : Fin 9 → ℤ := ![-1,-1,-1,0,0,0,1,1,1]
def offset : Fin 9 → ℤ := ![-1,0,1,-1,0,1,-1,0,1]

def raw (i : Fin 9) (j : Fin 6) : ℤ := (Y j - slope i * X j - offset i)^2
def M₀ : Fin 6 → Fin 9 → ℤ :=
  ![![1,-4,1,2,-4,2,1,-8,1],
    ![0,1,-1,0,-4,0,0,3,1],
    ![0,1,1,-1,-2,-1,1,1,0],
    ![-1,0,-1,2,2,0,0,2,0],
    ![0,0,0,-1,4,1,0,0,0],
    ![0,2,0,0,0,0,0,-2,0]]
def M₁ : Fin 6 → Fin 9 → ℤ :=
  ![![0,-2,0,1,-2,1,-1,-4,-1],
    ![0,0,0,0,-2,-2,0,2,2],
    ![0,1,1,-1,-2,-1,1,1,0],
    ![0,-1,-1,2,0,2,1,1,0],
    ![0,-1,1,1,2,1,0,-1,1],
    ![0,1,1,1,0,-1,-1,-1,0]]

def signI (b : Bool) : ℤ := if b then 1 else -1
def total (M : Fin 6 → Fin 9 → ℤ) (s : Fin 6 → Bool) : ℤ :=
  ∑ i, |∑ j, signI (s j) * M j i|

set_option maxHeartbeats 4000000 in
theorem inverse_check : ∀ j k : Fin 6,
    (∑ i, M₀ j i * raw i k) = (if j=k then 8 else 0) ∧
    (∑ i, M₁ j i * (raw i k - 1)) = (if j=k then 8 else 0) ∧
    ∑ i, M₀ j i = ∑ i, M₁ j i := by decide +kernel

set_option maxRecDepth 8000 in
set_option maxHeartbeats 6000000 in
theorem cube_check : ∀ a b c d e f : Bool,
    total M₀ ![a,b,c,d,e,f] ≤ 32 ∧ total M₁ ![a,b,c,d,e,f] ≤ 32 := by
  decide +kernel

theorem cube (s : Fin 6 → Bool) : total M₀ s ≤ 32 ∧ total M₁ s ≤ 32 := by
  have e : s = ![s 0,s 1,s 2,s 3,s 4,s 5] := by
    funext i
    fin_cases i <;> rfl
  rw [e]
  exact cube_check ..

end
end EpsNets3D.Transversals.Strip
