module

public import EpsNetsAnalysis.Transversals.Remaining.LinkDegree

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

variable [Fintype T] (x : V → Bool) (u : E → Fin (2*g) → Bool) (z : T → CellV g → Bool)

def assign : Column V E T g → Bool :=
  Sum.elim x (Sum.elim (fun b => u b.1 b.2) (fun p => z p.1 p.2))

def carried (e : E) (i : Socket g) := z (D (e,i)).1 (port g (D (e,i)).2)

omit [Fintype V] [Fintype E] [Fintype T] in
theorem assign_all (y : Column V E T g → Bool) :
    assign (fun v => y (source v)) (fun e i => y (lane e i)) (fun t v => y (group t v)) = y := by
  funext l
  rcases l with v|⟨e,i⟩|⟨t,r⟩ <;> rfl

theorem assign_size :
    size (assign x u z) = size x + ((∑ e, size (u e)) + (∑ t, size (z t))) := by
  simp only [size,Fintype.sum_sum_type,Fintype.sum_prod_type]
  rfl

theorem carried_size :
    ∑ e, size (carried D z e) = ∑ t, ∑ i, (z t (port g i)).toNat :=
  count_ports D (fun t v => (z t v).toNat)

omit [Fintype T] in
theorem line_actual (e : E) (l : Panel g) :
    fault (stripe G D e l) (assign x u z) =
      lineLoss (x (G.left e)) (x (G.right e)) (u e) (carried D z e) l := by
  rcases l with j|i
  · change parity (assign x u z (front (source (G.left e)) (lane e) j))
      (assign x u z (back (source (G.right e)) (lane e) j)) _ = _
    rw [front_map (assign x u z),back_map (assign x u z)]
    rfl
  rfl

theorem assign_cost :
    errors (matrix G D) (assign x u z) =
    (∑ e, ∑ l, lineLoss (x (G.left e)) (x (G.right e)) (u e) (carried D z e) l) +
    ∑ t, errors (cell g) (z t) := by
  unfold errors
  rw [Fintype.sum_sum_type,Fintype.sum_prod_type,Fintype.sum_prod_type]
  simp only [matrix,line_actual]
  rfl

end
end EpsNets3D.Transversals.LongGap
