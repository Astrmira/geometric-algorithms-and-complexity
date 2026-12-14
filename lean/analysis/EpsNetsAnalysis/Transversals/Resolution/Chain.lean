module

public import EpsNetsAnalysis.Transversals.Resolution.Core

@[expose] public section
namespace EpsNets3D.Transversals.Resolution
-- 条件在整项内固定，便于内核直接规约封闭的自然数表达式。
structure Chain (h : Assignment → Prop) where
  val : Nat
  valid : ∀ a, h a → Holds a val

variable {h : Assignment → Prop}

def Chain.step (i : Nat) (l r : Chain h) : Chain h :=
  ⟨join i l.val r.val, fun a p => Holds.step i (l.valid a p) (r.valid a p)⟩

theorem Chain.result (t : Chain h) (c : Nat) (e : t.val = c) (a : Assignment)
    (p : h a) : Holds a c := e ▸ t.valid a p

end EpsNets3D.Transversals.Resolution
