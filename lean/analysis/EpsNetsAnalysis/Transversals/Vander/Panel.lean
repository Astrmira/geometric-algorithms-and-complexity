module

public import EpsNetsAnalysis.Transversals.Vander.Increment
public import EpsNetsAnalysis.Transversals.PowerSlice.Collate

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

open PowerSlice CurveOrder
variable {I J : Type} {U S A : Finset I} {p q : I} {V Y : I → ℝ}
  {l r c o : ℝ} {D : ℕ}


/-- 反射两轴使两个加项同时递增。左下角对应整个乘积区间的最小值。 -/
structure Panel (b : ℕ) where
  P : ℝ[X]
  Q : ℝ[X]
  L : ℝ
  R : ℝ
  C : ℝ
  D : ℝ
  dp : P.natDegree ≤ b
  dq : Q.natDegree ≤ b
  first : StrictMonoOn (fun v => P.eval v) (Set.Icc L R)
  second : StrictMonoOn (fun y => Q.eval y) (Set.Icc C D)

namespace Panel
variable {F : Panel b}

def valid (F : Panel b) (v y : ℝ) :=
  v ∈ Set.Icc F.L F.R ∧ y ∈ Set.Icc F.C F.D ∧ F.P.eval v+F.Q.eval y < 0

def covers (F : Panel b) (U S : Finset I) (V Y : I → ℝ) :=
  ∀ x ∈ U,F.valid (V x) (Y x) → x ∈ S

def turn (F : Panel b) : Panel b :=
  ⟨F.Q,F.P,F.C,F.D,F.L,F.R,F.dq,F.dp,F.second,F.first⟩

theorem turns (F : Panel b) : F.turn.valid y v ↔ F.valid v y := by
  simp only [valid,turn,add_comm (F.Q.eval y)]
  tauto

theorem covers.turn (h : F.covers U S V Y) : F.turn.covers U S Y V :=
  fun _ p r => h _ p (F.turns.mp r)

theorem covers.sub (h : F.covers U S V Y) (v : A ⊆ U) : F.covers A S V Y :=
  fun _ p => h _ (v p)

def branch (F : Panel b) (e : b ≤ n) : Branch n :=
  ⟨F.P,F.Q,F.dp.trans e,F.dq.trans e,Set.Icc F.L F.R,Set.Icc F.C F.D,
    inferInstance,inferInstance,F.first.monotoneOn,F.second⟩

theorem agrees (F : Panel b) (e : b ≤ n) : (F.branch e).accepts v y ↔ F.valid v y :=
  Iff.rfl

theorem support (e : b ≤ n) (h : F.covers U S V Y)
    (r : ∀ x ∈ U,F.L ≤ V x) : SupportsRight U S Y V (F.turn.branch e) := by
  intro x l
  exact ⟨fun t => h _ l (F.turns.mp t),fun _ y z => ⟨r _ l,z.trans y.2⟩⟩

theorem below (e : b ≤ n) (h : F.covers U S V Y)
    (r : F.C ≤ s) : Rim.Bottom U S V Y (F.branch e) s := by
  intro x l t
  exact ⟨h _ l,fun _ y z => ⟨r.trans t.le,z.trans y.2⟩⟩

end Panel

end
end EpsNets3D.Transversals.Vander
