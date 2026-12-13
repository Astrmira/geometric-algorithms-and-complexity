/-
  A short integer construction exceeding three in the finite window.
  Each pair of clusters realizes all simultaneous single omissions.
  The full real-ball conclusion is in 'above_three'. See note 54.
-/
module

public import EpsNetsAnalysis.FiniteBallTables
public import Mathlib.Tactic.Linarith

@[expose] public section

namespace EpsNets3D.MomentClusters
open Finset EpsNets3D.FiniteBallTables

def L : ℤ := 2^20
def K : ℤ := 176
def columns := List.range 6
def rows := List.range 11

def site (i a : ℕ) : IntPt3 :=
  let v : ℤ := i
  let u : ℤ := a
  (v*L^2+u*L, v^2*L^2+2*v*u*L, v^3*L^2+3*v^2*u*L+K*u^2)

def block (i : ℕ) := columns.map (site i)
def full := rows.flatMap block
def omitOne (i a : ℕ) := (columns.erase a).map (site i)

def curveBall (i₀ j₀ a₀ b₀ : ℕ) : ScaledBall3 :=
  let i : ℤ := i₀
  let j : ℤ := j₀
  let a : ℤ := a₀
  let b : ℤ := b₀
  let s := i+j
  let p := i*j
  let g := j-i
  let c := 1+3*s*s-2*p
  let q₀ := p*p*c
  let q₁ := -2*s*p*c+2*s*p*p
  let q₂ := (s*s+2*p)*c-4*s*s*p+p*p
  let q₃ := -2*s*c+2*s*(s*s+2*p)-2*s*p
  let alpha := fun v : ℤ => -K*(q₃+2*v^3)-(1+4*v^2+9*v^4)
  let A := alpha i
  let B := alpha j
  let D := 2*g*g
  let h := 4*(A*a+B*b)
  let z := -4*(A*a*j+B*b*i)
  let u := A*(1-2*a*a)
  let v := B*(1-2*b*b)
  let x₁ := -(D*L^2*q₁+L*(p*h-s*z)+g*(v-u))
  let x₂ := -(D*L^2*(q₂-1)+L*(z-s*h))
  let x₃ := -(D*L^2*q₃+L*h)
  let d := D*L^4*q₀+L^3*(p*z)+L^2*g*(j*u-i*v)
  (2*D, x₁, x₂, x₃, x₁^2+x₂^2+x₃^2-4*D*d)

def checkBall (i j a b : ℕ) : Bool :=
  let ball := curveBall i j a b
  decide (valid full ball 10) &&
  (full.filter (inside ball) == omitOne i a ++ omitOne j b)

def checkRow (i : ℕ) : Bool :=
  rows.all (fun j => decide (j ≤ i) ||
    columns.all (fun a => columns.all (fun b => checkBall i j a b)))

theorem sample_ok : full.Nodup ∧ full.length = 66 := by
  decide +kernel

private theorem row0 : checkRow 0 = true := by
  decide +kernel

private theorem row1 : checkRow 1 = true := by
  decide +kernel

private theorem row2 : checkRow 2 = true := by
  decide +kernel

private theorem row3 : checkRow 3 = true := by
  decide +kernel

private theorem row4 : checkRow 4 = true := by
  decide +kernel

private theorem row5 : checkRow 5 = true := by
  decide +kernel

private theorem row6 : checkRow 6 = true := by
  decide +kernel

private theorem row7 : checkRow 7 = true := by
  decide +kernel

private theorem row8 : checkRow 8 = true := by
  decide +kernel

private theorem row9 : checkRow 9 = true := by
  decide +kernel

private theorem row10 : checkRow 10 = true := by
  decide +kernel

theorem checks {i j a b : ℕ}
    (hi : i ∈ rows) (hj : j ∈ rows) (hij : i < j)
    (ha : a ∈ columns) (hb : b ∈ columns) :
    valid full (curveBall i j a b) 10 ∧
    full.filter (inside (curveBall i j a b)) = omitOne i a ++ omitOne j b := by
  have h : checkRow i = true := by
    have hlist : i ∈ [0,1,2,3,4,5,6,7,8,9,10] := hi
    simp only [List.mem_cons, List.not_mem_nil, or_false] at hlist
    rcases hlist with rfl | rfl | rfl | rfl | rfl | rfl | rfl | rfl | rfl | rfl | rfl
    · exact row0
    · exact row1
    · exact row2
    · exact row3
    · exact row4
    · exact row5
    · exact row6
    · exact row7
    · exact row8
    · exact row9
    · exact row10
  have hpair := List.all_eq_true.mp h j hj
  simp only [decide_eq_false (Nat.not_le_of_lt hij), Bool.false_or] at hpair
  have hcell := List.all_eq_true.mp (List.all_eq_true.mp hpair a ha) b hb
  simpa only [checkBall, Bool.and_eq_true, decide_eq_true_eq, beq_iff_eq] using hcell

end EpsNets3D.MomentClusters
